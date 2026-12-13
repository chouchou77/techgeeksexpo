import { GAME_CONFIG } from '../config'

/**
 * Scoring and leaderboard ordering helpers.
 */

export function calculateScore(correctAnswers) {
  return correctAnswers * GAME_CONFIG.pointsPerCorrect
}

export function calculateAccuracy(correctAnswers, totalAttempted) {
  if (!totalAttempted) return 0
  return Math.round((correctAnswers / totalAttempted) * 100)
}

export function buildGameResult({
  playerName,
  correct,
  incorrect,
  totalAttempted,
  responseTimeMs,
  durationMs,
}) {
  const score = calculateScore(correct)

  return {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
    name: playerName.trim(),
    score,
    correct,
    incorrect,
    totalAttempted,
    accuracy: calculateAccuracy(correct, totalAttempted),
    avgResponseMs:
      totalAttempted > 0 ? Math.round(responseTimeMs / totalAttempted) : null,
    durationMs,
    date: new Date().toISOString(),
  }
}

/**
 * Highest score first, then most correct answers, then the quickest
 * average response time for the questions actually answered.
 */
export function compareLeaderboardEntries(a, b) {
  if (b.score !== a.score) return b.score - a.score
  if (b.correct !== a.correct) return b.correct - a.correct

  const aAvg = Number.isFinite(a.avgResponseMs) ? a.avgResponseMs : Infinity
  const bAvg = Number.isFinite(b.avgResponseMs) ? b.avgResponseMs : Infinity
  if (aAvg !== bAvg) return aAvg - bAvg

  return new Date(a.date).getTime() - new Date(b.date).getTime()
}

export function sortLeaderboard(entries) {
  return [...entries].sort(compareLeaderboardEntries)
}

export function getMotivationalMessage(correct) {
  if (correct >= 20) {
    return {
      title: 'ABSOLUTE TECH LEGEND',
      text: 'You did not just play the game — you broke it. The leaderboard is officially on notice.',
      arabic: 'أنت أسطورة التقنية بلا منازع!',
    }
  }
  if (correct >= 15) {
    return {
      title: 'CERTIFIED TECHGEEK',
      text: 'Elite speed and serious knowledge. That was a masterclass in quick thinking.',
      arabic: 'سرعة معرفة استثنائية!',
    }
  }
  if (correct >= 10) {
    return {
      title: 'DANGEROUSLY SHARP',
      text: 'You are faster and sharper than most. A little more speed and the podium is yours.',
      arabic: 'أداء مميز جدًا، اقتربت من القمة!',
    }
  }
  if (correct >= 6) {
    return {
      title: 'SOLID CIRCUITRY',
      text: 'Good instincts and good answers. The next run is where you level up.',
      arabic: 'بداية قوية، استمر!',
    }
  }
  if (correct >= 3) {
    return {
      title: 'WARMING UP',
      text: 'The gears are turning. Take a breath, trust your instincts, and go again.',
      arabic: 'المحرك بدأ يدور، حاول مرة أخرى!',
    }
  }
  if (correct >= 1) {
    return {
      title: 'FIRST CONNECTION',
      text: 'Every great player starts with one correct answer. You are officially in the game.',
      arabic: 'كل خبير بدأ من هنا!',
    }
  }
  return {
    title: 'SIGNAL LOST',
    text: 'That was a brutal random draw. Shake it off — champions always queue again.',
    arabic: 'لا تستسلم، الجولة القادمة لك!',
  }
}
