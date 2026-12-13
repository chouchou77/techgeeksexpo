import { ArrowLeft, ArrowRight, BadgeCheck, CalendarDays, Check, Flame, QrCode, RotateCcw, Sparkles, Trophy, X, Zap } from 'lucide-react'
import Confetti from './Confetti'
import Logo from './Logo'
import { getMotivationalMessage } from '../utils/scoring'

function formatAttemptDate(isoDate) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoDate))
  } catch {
    return '—'
  }
}

function AccuracyRing({ accuracy }) {
  const radius = 43
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - accuracy / 100)

  return (
    <div className="relative grid h-32 w-32 shrink-0 place-items-center">
      <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="url(#accuracy-gradient)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ filter: 'drop-shadow(0 0 5px rgba(66,255,154,0.35))' }}
        />
        <defs>
          <linearGradient id="accuracy-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#42FF9A" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <div className="font-display text-3xl font-bold leading-none tracking-[-0.05em] text-white">
          {accuracy}%
        </div>
        <div className="mt-1 font-display text-[7px] font-bold uppercase tracking-[0.22em] text-white/28">
          Accuracy
        </div>
      </div>
    </div>
  )
}

export default function ResultsScreen({ result, onPlayAgain, onHome, onLeaderboard, onInvite }) {
  const message = getMotivationalMessage(result.correct)
  const avgPace =
    Number.isFinite(result.avgResponseMs) && result.avgResponseMs > 0
      ? `${(result.avgResponseMs / 1000).toFixed(1)}s`
      : '—'

  const stats = [
    {
      label: 'Correct',
      value: result.correct,
      icon: Check,
      color: 'text-neon',
      bg: 'bg-neon/[0.07] border-neon/15',
    },
    {
      label: 'Incorrect',
      value: result.incorrect,
      icon: X,
      color: 'text-rose-300',
      bg: 'bg-rose-400/[0.06] border-rose-400/15',
    },
    {
      label: 'Attempted',
      value: result.totalAttempted,
      icon: Zap,
      color: 'text-electric',
      bg: 'bg-electric/[0.06] border-electric/15',
    },
    {
      label: 'Avg pace',
      value: avgPace,
      icon: Flame,
      color: 'text-violet',
      bg: 'bg-violet/[0.06] border-violet/15',
    },
  ]

  return (
    <div className="results-enter relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-10">
      <Confetti />
      <header className="relative z-30 flex items-center justify-between gap-4">
        <Logo compact />
        <div className="flex items-center gap-2 rounded-full border border-neon/15 bg-neon/[0.045] px-3 py-2">
          <BadgeCheck className="h-3.5 w-3.5 text-neon" />
          <span className="font-display text-[8px] font-bold uppercase tracking-[0.18em] text-neon/70">
            Attempt saved
          </span>
        </div>
      </header>

      <main className="relative z-30 grid flex-1 items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <section className="relative">
          <div className="pointer-events-none absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-neon/[0.07] blur-[90px]" />

          <div className="relative">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-neon/10">
                <Sparkles className="h-3 w-3 text-neon" />
              </span>
              <span className="font-display text-[9px] font-bold uppercase tracking-[0.24em] text-neon/65">
                Run complete · signal archived
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(3.2rem,8vw,6.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.06em]">
              <span className="block text-white">TIME&apos;S</span>
              <span className="block bg-gradient-to-r from-neon via-[#8affc4] to-electric bg-clip-text text-transparent">
                UP!
              </span>
            </h1>

            <div className="mt-5 flex items-center gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.035] font-display text-lg font-bold text-neon">
                {result.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="font-display text-[8px] font-bold uppercase tracking-[0.2em] text-white/28">
                  Challenger
                </div>
                <div className="font-display text-lg font-semibold text-white">{result.name}</div>
              </div>
            </div>

            <div className="mt-7 flex items-end gap-3">
              <span className="font-display text-[clamp(4rem,10vw,7.5rem)] font-bold leading-[0.8] tracking-[-0.07em] text-white drop-shadow-[0_0_35px_rgba(66,255,154,0.1)]">
                {result.score}
              </span>
              <div className="mb-1.5 flex flex-col">
                <span className="font-display text-sm font-bold uppercase tracking-[0.2em] text-neon">
                  Points
                </span>
                <span className="mt-1 font-display text-[9px] uppercase tracking-[0.16em] text-white/25">
                  Final score
                </span>
              </div>
            </div>

            <div className="mt-6 max-w-md rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-[9px] font-bold uppercase tracking-[0.2em] text-neon/70">
                  {message.title}
                </span>
                <Trophy className="h-4 w-4 text-yellow-300/70" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-white/48">{message.text}</p>
              <p className="mt-1.5 font-arabic text-sm text-white/32" dir="rtl">
                {message.arabic}
              </p>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-neon/[0.06] via-transparent to-electric/[0.05] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[linear-gradient(150deg,rgba(17,25,40,0.9),rgba(8,12,20,0.94))] p-6 shadow-panel backdrop-blur-xl sm:p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-neon/[0.06] blur-3xl" />

            <div className="relative flex items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 font-display text-[8px] font-bold uppercase tracking-[0.22em] text-white/30">
                  <CalendarDays className="h-3 w-3" />
                  {formatAttemptDate(result.date)}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.03em] text-white">
                  Run analysis
                </h2>
                <p className="mt-1 font-arabic text-xs text-white/30" dir="rtl">
                  ملخص أدائك في هذه الجولة
                </p>
              </div>
              <AccuracyRing accuracy={result.accuracy} />
            </div>

            <div className="relative mt-5 grid grid-cols-2 gap-2.5">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className={`rounded-xl border p-3.5 ${stat.bg}`}>
                    <div className={`flex items-center gap-1.5 font-display text-[8px] font-bold uppercase tracking-[0.16em] ${stat.color} opacity-70`}>
                      <Icon className="h-3 w-3" />
                      {stat.label}
                    </div>
                    <div className="mt-2 font-display text-2xl font-bold leading-none tracking-[-0.04em] text-white">
                      {stat.value}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="relative mt-5 flex items-center justify-between rounded-xl border border-white/[0.05] bg-black/15 px-3.5 py-2.5 text-[9px] uppercase tracking-[0.15em] text-white/25">
              <span>Performance rank</span>
              <span className="font-display font-bold text-neon/70">
                {result.correct >= 10 ? 'Elite tier' : result.correct >= 5 ? 'Rising tier' : 'Initiate tier'}
              </span>
            </div>

            <div className="relative mt-5 space-y-2.5">
              <button
                type="button"
                onClick={onPlayAgain}
                className="btn-primary group flex w-full items-center justify-center gap-2.5 px-5 py-4 text-xs"
              >
                <RotateCcw className="relative z-10 h-4 w-4" />
                <span className="relative z-10">PLAY AGAIN</span>
                <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={onHome}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] px-2 py-3 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/50 transition hover:border-white/20 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Home
                </button>
                <button
                  type="button"
                  onClick={onLeaderboard}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] px-2 py-3 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/50 transition hover:border-neon/25 hover:text-white"
                >
                  <Trophy className="h-3.5 w-3.5 text-neon/60" />
                  Board
                </button>
                <button
                  type="button"
                  onClick={onInvite}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.025] px-2 py-3 text-[8px] font-semibold uppercase tracking-[0.12em] text-white/50 transition hover:border-electric/25 hover:text-white"
                >
                  <QrCode className="h-3.5 w-3.5 text-electric/60" />
                  Invite
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-30 flex items-center justify-between gap-3 text-[8px] font-medium uppercase tracking-[0.18em] text-white/18">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-neon/50" />
          Saved locally · offline ready
        </span>
        <span>TechGeeks Science Club</span>
      </footer>
    </div>
  )
}
