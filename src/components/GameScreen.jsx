import { useCallback, useEffect, useRef, useState } from 'react'
import { Award, Hash, UserRound, Zap } from 'lucide-react'
import { GAME_CONFIG } from '../config'
import { useGameTimer } from '../hooks/useGameTimer'
import { buildGameResult } from '../utils/scoring'
import { playSound } from '../utils/sound'
import Logo from './Logo'
import QuestionCard from './QuestionCard'
import Timer from './Timer'

const STATS_START = {
  correct: 0,
  incorrect: 0,
  attempted: 0,
  responseTimeMs: 0,
}

export default function GameScreen({ playerName, session, onFinish, soundEnabled }) {
  const { questions, durationMs } = session
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [stats, setStats] = useState(STATS_START)

  const statsRef = useRef(STATS_START)
  const lockedRef = useRef(false)
  const finishedRef = useRef(false)
  const questionStartedAtRef = useRef(performance.now())
  const feedbackTimeoutRef = useRef(null)

  const currentQuestion = questions[questionIndex]
  const score = stats.correct * GAME_CONFIG.pointsPerCorrect

  const finishGame = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    lockedRef.current = true

    if (feedbackTimeoutRef.current) {
      window.clearTimeout(feedbackTimeoutRef.current)
      feedbackTimeoutRef.current = null
    }

    const finalStats = statsRef.current
    const result = buildGameResult({
      playerName,
      correct: finalStats.correct,
      incorrect: finalStats.incorrect,
      totalAttempted: finalStats.attempted,
      responseTimeMs: finalStats.responseTimeMs,
      durationMs,
    })

    onFinish(result)
  }, [durationMs, onFinish, playerName])

  const timer = useGameTimer({
    durationMs,
    onExpire: finishGame,
  })

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        window.clearTimeout(feedbackTimeoutRef.current)
      }
    }
  }, [])

  const handleSelect = (index) => {
    if (lockedRef.current || finishedRef.current) return

    if (!timer.hasTimeLeft()) {
      finishGame()
      return
    }

    if (!currentQuestion) {
      finishGame()
      return
    }

    lockedRef.current = true
    setSelectedIndex(index)

    const isCorrect = index === currentQuestion.correctAnswer
    const responseTimeMs = Math.max(0, performance.now() - questionStartedAtRef.current)
    const nextStats = {
      correct: statsRef.current.correct + (isCorrect ? 1 : 0),
      incorrect: statsRef.current.incorrect + (isCorrect ? 0 : 1),
      attempted: statsRef.current.attempted + 1,
      responseTimeMs: statsRef.current.responseTimeMs + responseTimeMs,
    }

    statsRef.current = nextStats
    setStats(nextStats)

    if (soundEnabled) playSound(isCorrect ? 'correct' : 'incorrect')

    feedbackTimeoutRef.current = window.setTimeout(() => {
      if (finishedRef.current) return

      setSelectedIndex(null)
      lockedRef.current = false

      if (questionIndex + 1 >= questions.length) {
        finishGame()
        return
      }

      setQuestionIndex((current) => current + 1)
      questionStartedAtRef.current = performance.now()
    }, GAME_CONFIG.feedbackDurationMs)
  }

  const timeProgress = Math.max(0, Math.min(1, timer.remainingMs / durationMs))
  const critical = timer.isCritical
  const firstLetter = playerName.trim().charAt(0).toUpperCase()

  if (!currentQuestion) return null

  return (
    <div className="screen-enter relative z-10 flex min-h-screen w-full flex-col px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
      <header className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="hidden lg:block">
            <Logo compact />
          </div>
          <div className="flex min-w-0 items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-2.5 py-2 sm:px-3">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-neon/20 bg-neon/[0.08] font-display text-sm font-bold text-neon">
              {firstLetter || <UserRound className="h-4 w-4" />}
            </div>
            <div className="min-w-0">
              <div className="font-display text-[7px] font-bold uppercase tracking-[0.2em] text-white/28">
                Player
              </div>
              <div className="max-w-[74px] truncate font-display text-xs font-semibold text-white/80 sm:max-w-[150px] sm:text-sm">
                {playerName}
              </div>
            </div>
          </div>
        </div>

        <Timer remainingMs={timer.remainingMs} durationMs={durationMs} critical={critical} />

        <div className="flex items-center justify-end gap-2 sm:gap-3">
          <div className="rounded-xl border border-neon/20 bg-neon/[0.06] px-3 py-2 text-right shadow-neon-sm sm:px-4">
            <div className="flex items-center justify-end gap-1.5 font-display text-[7px] font-bold uppercase tracking-[0.2em] text-neon/55">
              <Zap className="h-2.5 w-2.5 fill-neon/70" />
              Score
            </div>
            <div className="mt-0.5 font-display text-xl font-bold leading-none tabular-nums text-neon sm:text-2xl">
              {score}
            </div>
          </div>

          <div className="hidden rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2 text-right sm:block">
            <div className="flex items-center justify-end gap-1.5 font-display text-[7px] font-bold uppercase tracking-[0.2em] text-white/28">
              <Hash className="h-2.5 w-2.5" />
              Answered
            </div>
            <div className="mt-0.5 font-display text-xl font-bold leading-none tabular-nums text-white/70">
              {stats.attempted}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-3 w-full max-w-5xl">
        <div className="flex items-center justify-between font-display text-[7px] font-semibold uppercase tracking-[0.2em] text-white/22">
          <span className="flex items-center gap-1.5">
            <Award className="h-3 w-3 text-neon/50" />
            Challenge progress
          </span>
          <span className="tabular-nums">{stats.correct} correct · {stats.attempted} answered</span>
        </div>
        <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.05]">
          <div
            className={`h-full rounded-full transition-[background-color] duration-300 ${
              critical ? 'bg-rose-400' : 'bg-gradient-to-r from-neon via-neon to-electric'
            }`}
            style={{
              width: `${timeProgress * 100}%`,
              boxShadow: critical
                ? '0 0 12px rgba(251,113,133,0.5)'
                : '0 0 12px rgba(66,255,154,0.4)',
            }}
          />
        </div>
      </div>

      <main className="flex flex-1 items-center justify-center py-4 sm:py-5">
        <QuestionCard
          question={currentQuestion}
          selectedIndex={selectedIndex}
          locked={lockedRef.current}
          onSelect={handleSelect}
          questionNumber={questionIndex + 1}
        />
      </main>

      <footer className="mx-auto flex w-full max-w-5xl items-center justify-between pb-1 text-[8px] font-medium uppercase tracking-[0.18em] text-white/16">
        <span>{critical ? 'Critical time remaining' : 'Stay fast · Stay sharp'}</span>
        <span className="flex items-center gap-1.5">
          <span className={`h-1 w-1 rounded-full ${critical ? 'animate-pulse bg-rose-400' : 'bg-neon/50'}`} />
          Session live
        </span>
      </footer>
    </div>
  )
}
