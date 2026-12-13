import { GAME_CONFIG } from '../config'
import { sortLeaderboard } from './scoring'

export const STORAGE_KEYS = {
  leaderboard: 'techgeeks.leaderboard.v1',
  sound: 'techgeeks.sound.v1',
}

function isBrowser() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function isValidEntry(entry) {
  return (
    entry &&
    typeof entry.id === 'string' &&
    typeof entry.name === 'string' &&
    Number.isFinite(entry.score) &&
    Number.isFinite(entry.correct) &&
    Number.isFinite(entry.incorrect) &&
    Number.isFinite(entry.totalAttempted) &&
    typeof entry.date === 'string'
  )
}

export function loadLeaderboard() {
  if (!isBrowser()) return []

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.leaderboard)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return sortLeaderboard(parsed.filter(isValidEntry))
  } catch {
    return []
  }
}

export function saveLeaderboard(entries) {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(
      STORAGE_KEYS.leaderboard,
      JSON.stringify(entries.filter(isValidEntry)),
    )
  } catch {
    // Storage can be unavailable in private browsing; gameplay continues.
  }
}

export function saveGameResult(result) {
  const entries = [...loadLeaderboard(), result]
  saveLeaderboard(entries)
  return sortLeaderboard(entries)
}

export function resetLeaderboard() {
  if (!isBrowser()) return
  try {
    window.localStorage.removeItem(STORAGE_KEYS.leaderboard)
  } catch {
    // Nothing else to do if storage is unavailable.
  }
}

export function loadSoundPreference() {
  if (!isBrowser()) return GAME_CONFIG.soundEnabledByDefault

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.sound)
    if (raw === null) return GAME_CONFIG.soundEnabledByDefault
    return raw === 'true'
  } catch {
    return GAME_CONFIG.soundEnabledByDefault
  }
}

export function saveSoundPreference(enabled) {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(STORAGE_KEYS.sound, String(enabled))
  } catch {
    // Preference persistence is optional.
  }
}
