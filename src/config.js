/**
 * TechGeeks Speed Challenge — event configuration
 * ------------------------------------------------
 * Change the values below before the exhibition.
 * Without VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY, everything stays on
 * this laptop. With them, results are also written to the shared cloud board.
 */

const envDuration = Number(import.meta.env.VITE_GAME_DURATION_SECONDS)

export const GAME_CONFIG = {
  /** Game length in seconds. Must be a positive number. */
  durationSeconds:
    Number.isFinite(envDuration) && envDuration > 0 ? envDuration : 60,

  /** Hidden leaderboard-reset PIN. Press Ctrl + Shift + A to open the admin panel. */
  adminPin: import.meta.env.VITE_ADMIN_PIN || '2468',

  /** Points awarded for every correct answer. */
  pointsPerCorrect: 100,

  /** How long the answer explanation stays on screen (milliseconds). */
  feedbackDurationMs: 850,

  /** Show sound effects by default on a fresh browser. */
  soundEnabledByDefault: true,
}
