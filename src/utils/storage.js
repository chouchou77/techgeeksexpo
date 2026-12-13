import { GAME_CONFIG } from '../config'
import { sortLeaderboard } from './scoring'

export const STORAGE_KEYS = {
  leaderboard: 'techgeeks.leaderboard.v1',
  pending: 'techgeeks.pending.v1',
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

function readEntries(key) {
  if (!isBrowser()) return []

  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return sortLeaderboard(parsed.filter(isValidEntry))
  } catch {
    return []
  }
}

function writeEntries(key, entries) {
  if (!isBrowser()) return
  try {
    window.localStorage.setItem(
      key,
      JSON.stringify(entries.filter(isValidEntry)),
    )
  } catch {
    // Storage can be unavailable in private browsing; gameplay continues.
  }
}

export function loadLeaderboard() {
  return readEntries(STORAGE_KEYS.leaderboard)
}

export function loadPendingResults() {
  return readEntries(STORAGE_KEYS.pending)
}

export function addPendingResult(result) {
  const entries = [
    ...loadPendingResults().filter((entry) => entry.id !== result.id),
    result,
  ]
  writeEntries(STORAGE_KEYS.pending, entries)
  return sortLeaderboard(entries)
}

export function removePendingResult(id) {
  if (!isBrowser()) return
  const entries = loadPendingResults().filter((entry) => entry.id !== id)
  writeEntries(STORAGE_KEYS.pending, entries)
}

export function clearPendingResults() {
  if (!isBrowser()) return
  try {
    window.localStorage.removeItem(STORAGE_KEYS.pending)
  } catch {
    // Nothing else to do if storage is unavailable.
  }
}

export function mergeLeaderboardEntries(...lists) {
  const byId = new Map()
  for (const list of lists) {
    for (const entry of list) {
      if (isValidEntry(entry)) byId.set(entry.id, entry)
    }
  }
  return sortLeaderboard([...byId.values()])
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
    window.localStorage.removeItem(STORAGE_KEYS.pending)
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
