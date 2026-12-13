/**
 * Fisher-Yates shuffle. Returns a new array and never mutates the input.
 */
export function shuffle(items) {
  const result = [...items]

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

/**
 * Builds a complete, randomized game session from the question bank.
 * Both the questions and each question's options are shuffled independently.
 * The correct answer index is recalculated after the answers move.
 */
export function createQuizSession(questionBank) {
  return shuffle(questionBank).map((question) => {
    const shuffledOptions = shuffle(
      question.options.map((text, index) => ({
        text,
        isCorrect: index === question.correctAnswer,
      })),
    )

    return {
      ...question,
      options: shuffledOptions.map((option) => option.text),
      correctAnswer: shuffledOptions.findIndex((option) => option.isCorrect),
    }
  })
}
