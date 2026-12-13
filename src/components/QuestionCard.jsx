import { Check, Lightbulb, X } from 'lucide-react'

const LETTERS = ['A', 'B', 'C', 'D']

const difficultyStyles = {
  easy: { label: 'EASY', dot: 'bg-neon', text: 'text-neon/60' },
  medium: { label: 'MEDIUM', dot: 'bg-electric', text: 'text-electric/65' },
  hard: { label: 'HARD', dot: 'bg-violet', text: 'text-violet/65' },
}

export default function QuestionCard({
  question,
  selectedIndex,
  locked,
  onSelect,
  questionNumber,
}) {
  const answered = selectedIndex !== null
  const isCorrect = answered && selectedIndex === question.correctAnswer
  const difficulty = difficultyStyles[question.difficulty] || difficultyStyles.medium

  return (
    <div key={question.id} className="question-enter mx-auto w-full max-w-5xl">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="truncate rounded-full border border-white/[0.075] bg-white/[0.025] px-3 py-1.5 font-arabic text-[11px] text-white/55" dir="rtl">
            {question.category}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-white/[0.05] bg-white/[0.015] px-2.5 py-1.5">
            <span className={`h-1.5 w-1.5 rounded-full ${difficulty.dot}`} />
            <span className={`font-display text-[8px] font-bold tracking-[0.18em] ${difficulty.text}`}>
              {difficulty.label}
            </span>
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="font-display text-[8px] font-semibold uppercase tracking-[0.2em] text-white/25">
            Question
          </span>
          <span className="font-display text-sm font-bold tabular-nums text-white/60">
            {String(questionNumber).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[linear-gradient(140deg,rgba(16,24,39,0.82),rgba(8,12,20,0.76))] p-5 shadow-[0_12px_45px_rgba(0,0,0,0.18)] backdrop-blur-sm sm:p-6">
        <div className="pointer-events-none absolute left-0 top-0 h-20 w-20 bg-[radial-gradient(circle_at_top_left,rgba(66,255,154,0.08),transparent_68%)]" />
        <div className="flex items-start gap-3 sm:gap-4" dir="rtl">
          <span className="mt-0.5 hidden h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-neon via-neon/50 to-transparent sm:block" />
          <h2 className="font-arabic text-lg font-bold leading-[1.65] text-white/95 sm:text-2xl">
            {question.question}
          </h2>
        </div>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {question.options.map((option, index) => {
          const isCorrectOption = index === question.correctAnswer
          const isSelectedOption = index === selectedIndex
          let visual = 'idle'

          if (answered) {
            if (isCorrectOption) visual = 'correct'
            else if (isSelectedOption) visual = 'wrong'
            else visual = 'dimmed'
          }

          const stateClasses = {
            idle:
              'border-white/[0.08] bg-[#0B111C]/85 text-white/82 hover:-translate-y-0.5 hover:border-neon/35 hover:bg-neon/[0.045] hover:shadow-neon-sm',
            correct:
              'border-neon/60 bg-neon/[0.105] text-white shadow-[0_0_32px_rgba(66,255,154,0.1)]',
            wrong:
              'border-rose-400/60 bg-rose-400/[0.1] text-white shadow-[0_0_32px_rgba(251,113,133,0.08)]',
            dimmed: 'border-white/[0.035] bg-white/[0.012] text-white/28',
          }

          const badgeClasses = {
            idle: 'border-white/[0.08] bg-white/[0.035] text-white/38',
            correct: 'border-neon/30 bg-neon/15 text-neon',
            wrong: 'border-rose-300/30 bg-rose-300/15 text-rose-200',
            dimmed: 'border-white/[0.04] bg-white/[0.015] text-white/15',
          }

          return (
            <button
              key={`${question.id}-${index}`}
              type="button"
              disabled={locked}
              onClick={() => onSelect(index)}
              dir="rtl"
              className={`group relative flex min-h-[72px] items-center gap-3 rounded-xl border px-3.5 py-3 text-right transition-all duration-200 sm:min-h-[80px] sm:px-4 ${stateClasses[visual]} ${
                locked ? 'cursor-default' : 'cursor-pointer'
              }`}
              aria-pressed={isSelectedOption}
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border font-display text-[11px] font-bold transition ${badgeClasses[visual]}`}
              >
                {LETTERS[index]}
              </span>
              <span className="flex-1 font-arabic text-[15px] font-semibold leading-snug sm:text-base">
                {option}
              </span>
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition ${
                  visual === 'correct'
                    ? 'bg-neon text-[#06110b]'
                    : visual === 'wrong'
                      ? 'bg-rose-400 text-[#1b080b]'
                      : 'bg-transparent text-transparent'
                }`}
              >
                {visual === 'correct' && <Check className="h-4 w-4" strokeWidth={3} />}
                {visual === 'wrong' && <X className="h-4 w-4" strokeWidth={3} />}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 min-h-[54px]">
        {answered ? (
          <div
            className={`feedback-enter flex items-start gap-3 rounded-xl border px-4 py-3 ${
              isCorrect
                ? 'border-neon/15 bg-neon/[0.045]'
                : 'border-rose-400/15 bg-rose-400/[0.04]'
            }`}
          >
            <div
              className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg ${
                isCorrect ? 'bg-neon/10 text-neon' : 'bg-rose-400/10 text-rose-300'
              }`}
            >
              <Lightbulb className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span
                  className={`font-display text-[8px] font-bold uppercase tracking-[0.2em] ${
                    isCorrect ? 'text-neon/70' : 'text-rose-300/70'
                  }`}
                >
                  {isCorrect ? 'Correct · +100 points' : 'Not quite · +0 points'}
                </span>
                <span className="text-[9px] text-white/25">Moving to the next question...</span>
              </div>
              <p className="mt-1 font-arabic text-[12px] leading-relaxed text-white/50 sm:text-[13px]" dir="rtl">
                {question.explanation}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-transparent text-[10px] uppercase tracking-[0.16em] text-white/18">
            <span className="h-1 w-1 animate-pulse rounded-full bg-neon/50" />
            Tap the answer you believe is correct
          </div>
        )}
      </div>
    </div>
  )
}
