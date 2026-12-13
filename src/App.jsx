import { useCallback, useEffect, useRef, useState } from 'react'
import { GAME_CONFIG } from './config'
import { questions } from './data/questions'
import {
  addPendingResult,
  loadLeaderboard,
  loadPendingResults,
  loadSoundPreference,
  mergeLeaderboardEntries,
  removePendingResult,
  resetLeaderboard,
  saveGameResult,
  saveLeaderboard,
  saveSoundPreference,
} from './utils/storage'
import {
  SHARED_LEADERBOARD_ENABLED,
  fetchSharedLeaderboard,
  resetSharedLeaderboard,
  saveSharedResult,
} from './services/sharedLeaderboard'
import { createQuizSession } from './utils/shuffle'
import { playSound } from './utils/sound'
import Background from './components/Background'
import WelcomeScreen from './components/WelcomeScreen'
import RegistrationScreen from './components/RegistrationScreen'
import GameScreen from './components/GameScreen'
import ResultsScreen from './components/ResultsScreen'
import InviteScreen from './components/InviteScreen'
import Leaderboard from './components/Leaderboard'
import SoundToggle from './components/SoundToggle'
import AdminModal from './components/AdminModal'

function newSessionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [playerName, setPlayerName] = useState('')
  const [session, setSession] = useState(null)
  const [result, setResult] = useState(null)
  const [leaderboard, setLeaderboard] = useState(() =>
    SHARED_LEADERBOARD_ENABLED
      ? mergeLeaderboardEntries(loadLeaderboard(), loadPendingResults())
      : loadLeaderboard(),
  )
  const [leaderboardSource, setLeaderboardSource] = useState(
    SHARED_LEADERBOARD_ENABLED ? 'syncing' : 'local',
  )
  const [soundEnabled, setSoundEnabled] = useState(() => loadSoundPreference())
  const [adminOpen, setAdminOpen] = useState(false)
  const syncInFlight = useRef(false)

  const refreshSharedLeaderboard = useCallback(async () => {
    if (!SHARED_LEADERBOARD_ENABLED || syncInFlight.current) return
    syncInFlight.current = true

    try {
      const pending = loadPendingResults()
      for (const entry of pending) {
        try {
          await saveSharedResult(entry)
          removePendingResult(entry.id)
        } catch {
          break
        }
      }

      const remoteEntries = await fetchSharedLeaderboard()
      saveLeaderboard(remoteEntries)

      const remaining = loadPendingResults()
      setLeaderboard(mergeLeaderboardEntries(remoteEntries, remaining))
      setLeaderboardSource(remaining.length > 0 ? 'cache' : 'cloud')
    } finally {
      syncInFlight.current = false
    }
  }, [])

  useEffect(() => {
    if (!SHARED_LEADERBOARD_ENABLED) return undefined

    let cancelled = false

    const sync = async () => {
      try {
        await refreshSharedLeaderboard()
      } catch {
        if (cancelled) return
        setLeaderboardSource((current) =>
          current === 'syncing' || current === 'cloud' ? 'cache' : current,
        )
      }
    }

    sync()

    const interval = window.setInterval(sync, 20000)
    const handleOnline = () => sync()
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') sync()
    }

    window.addEventListener('online', handleOnline)
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      cancelled = true
      window.clearInterval(interval)
      window.removeEventListener('online', handleOnline)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [refreshSharedLeaderboard])

  useEffect(() => {
    const handleAdminShortcut = (event) => {
      if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'a') {
        event.preventDefault()
        setAdminOpen((open) => !open)
      }
    }

    window.addEventListener('keydown', handleAdminShortcut)
    return () => window.removeEventListener('keydown', handleAdminShortcut)
  }, [])

  const goTo = useCallback(
    (nextScreen) => {
      if (soundEnabled) playSound('click')
      setScreen(nextScreen)
    },
    [soundEnabled],
  )

  const handleToggleSound = () => {
    const nextValue = !soundEnabled
    setSoundEnabled(nextValue)
    saveSoundPreference(nextValue)
    if (nextValue) playSound('click')
  }

  const startSession = (name) => {
    setPlayerName(name)
    setSession({
      id: newSessionId(),
      questions: createQuizSession(questions),
      durationMs: GAME_CONFIG.durationSeconds * 1000,
    })
    setResult(null)
    setScreen('game')
  }

  const handlePlay = (name) => {
    if (soundEnabled) playSound('click')
    startSession(name)
  }

  const handleFinish = useCallback(
    (gameResult) => {
      if (soundEnabled) playSound('finish')
      const updated = saveGameResult(gameResult)
      setResult(gameResult)
      setLeaderboard(updated)
      setScreen('results')

      if (SHARED_LEADERBOARD_ENABLED) {
        addPendingResult(gameResult)
        setLeaderboardSource('cache')

        saveSharedResult(gameResult)
          .then(() => {
            removePendingResult(gameResult.id)
            return refreshSharedLeaderboard()
          })
          .catch(() => {
            setLeaderboardSource('cache')
          })
      }
    },
    [refreshSharedLeaderboard, soundEnabled],
  )

  const handlePlayAgain = () => {
    if (soundEnabled) playSound('click')
    startSession(playerName || 'Challenger')
  }

  const handleHome = () => {
    if (soundEnabled) playSound('click')
    setScreen('welcome')
    setSession(null)
    setResult(null)
    setPlayerName('')
  }

  const handleResetLeaderboard = useCallback(
    async (pin) => {
      if (SHARED_LEADERBOARD_ENABLED) {
        await resetSharedLeaderboard(pin)
      }
      resetLeaderboard()
      setLeaderboard([])
      setLeaderboardSource(
        SHARED_LEADERBOARD_ENABLED ? 'cloud' : 'local',
      )
    },
    [],
  )

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-ink text-white">
      <Background />

      {screen === 'welcome' && (
        <WelcomeScreen
          entries={leaderboard}
          durationSeconds={GAME_CONFIG.durationSeconds}
          questionCount={questions.length}
          onStart={() => goTo('registration')}
          onLeaderboard={() => goTo('leaderboard')}
          onInvite={() => goTo('invite')}
        />
      )}

      {screen === 'registration' && (
        <RegistrationScreen
          initialName={playerName}
          durationSeconds={GAME_CONFIG.durationSeconds}
          onPlay={handlePlay}
          onBack={handleHome}
        />
      )}

      {screen === 'game' && session && (
        <GameScreen
          key={session.id}
          playerName={playerName}
          session={session}
          onFinish={handleFinish}
          soundEnabled={soundEnabled}
        />
      )}

      {screen === 'results' && result && (
        <ResultsScreen
          result={result}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
          onLeaderboard={() => goTo('leaderboard')}
          onInvite={() => goTo('invite')}
        />
      )}

      {screen === 'invite' && (
        <InviteScreen
          durationSeconds={GAME_CONFIG.durationSeconds}
          onBack={handleHome}
          onStart={() => goTo('registration')}
          onLeaderboard={() => goTo('leaderboard')}
        />
      )}

      {screen === 'leaderboard' && (
        <Leaderboard
          entries={leaderboard}
          source={leaderboardSource}
          onBack={() => goTo('welcome')}
        />
      )}

      <SoundToggle enabled={soundEnabled} onToggle={handleToggleSound} />

      <AdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onReset={handleResetLeaderboard}
        entryCount={leaderboard.length}
        shared={SHARED_LEADERBOARD_ENABLED}
        source={leaderboardSource}
      />
    </div>
  )
}
