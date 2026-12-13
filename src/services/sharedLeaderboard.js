import { sortLeaderboard } from '../utils/scoring'

/**
 * Optional shared leaderboard backed by Supabase.
 *
 * The app stays fully playable without these values. When both are set at
 * build time, results are written to one shared table so every device sees
 * the same ranking. Local storage remains the offline cache/fallback.
 */
const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '')
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

const TABLE_PATH = '/rest/v1/leaderboard'
const REQUEST_TIMEOUT_MS = 8000

export const SHARED_LEADERBOARD_ENABLED = Boolean(
  SUPABASE_URL && SUPABASE_ANON_KEY,
)

function authHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  }
}

async function request(path, { allowConflict = false, ...options } = {}) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(`${SUPABASE_URL}${path}`, {
      ...options,
      cache: 'no-store',
      headers: authHeaders(options.headers),
      signal: controller.signal,
    })

    if (allowConflict && response.status === 409) return null

    if (!response.ok) {
      let detail = ''
      try {
        detail = await response.text()
      } catch {
        // Ignore body parsing errors; the status is enough.
      }
      const error = new Error(detail || `Shared leaderboard request failed (${response.status})`)
      error.status = response.status
      throw error
    }

    if (response.status === 204) return null

    const text = await response.text()
    if (!text) return null
    return JSON.parse(text)
  } finally {
    clearTimeout(timeout)
  }
}

function fromRow(row) {
  return {
    id: row.id,
    name: row.name,
    score: row.score,
    correct: row.correct,
    incorrect: row.incorrect,
    totalAttempted: row.total_attempted,
    accuracy: row.accuracy,
    avgResponseMs: row.avg_response_ms,
    durationMs: row.duration_ms,
    date: row.played_at,
  }
}

export async function fetchSharedLeaderboard() {
  if (!SHARED_LEADERBOARD_ENABLED) return []

  const rows = await request(
    `${TABLE_PATH}?select=id,name,score,correct,incorrect,total_attempted,accuracy,avg_response_ms,duration_ms,played_at&order=score.desc,correct.desc,played_at.asc&limit=200`,
  )

  return sortLeaderboard(Array.isArray(rows) ? rows.map(fromRow) : [])
}

export async function saveSharedResult(entry) {
  if (!SHARED_LEADERBOARD_ENABLED) return null

  return request(`${TABLE_PATH}?on_conflict=id`, {
    method: 'POST',
    allowConflict: true,
    headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({
      id: entry.id,
      name: entry.name,
      score: entry.score,
      correct: entry.correct,
      incorrect: entry.incorrect,
      total_attempted: entry.totalAttempted,
      accuracy: entry.accuracy,
      avg_response_ms: entry.avgResponseMs,
      duration_ms: entry.durationMs,
      played_at: entry.date,
    }),
  })
}

export async function resetSharedLeaderboard(pin) {
  if (!SHARED_LEADERBOARD_ENABLED) return null

  return request('/rest/v1/rpc/reset_shared_leaderboard', {
    method: 'POST',
    body: JSON.stringify({ p_pin: String(pin) }),
  })
}
