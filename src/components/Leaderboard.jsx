import { ArrowLeft, CalendarDays, Crown, Medal, Trophy, Zap } from 'lucide-react'
import Logo from './Logo'

const podiumStyles = [
  {
    wrapper:
      'border-yellow-300/25 bg-[linear-gradient(160deg,rgba(253,224,71,0.11),rgba(112,84,10,0.03)_50%,rgba(8,12,20,0.4))]',
    accent: 'text-yellow-300',
    badge: 'bg-yellow-300 text-yellow-950',
    icon: Crown,
    title: 'CHAMPION',
  },
  {
    wrapper:
      'border-slate-300/20 bg-[linear-gradient(160deg,rgba(226,232,240,0.08),rgba(8,12,20,0.4))]',
    accent: 'text-slate-200',
    badge: 'bg-slate-200 text-slate-950',
    icon: Medal,
    title: 'RUNNER-UP',
  },
  {
    wrapper:
      'border-amber-600/25 bg-[linear-gradient(160deg,rgba(217,119,6,0.1),rgba(8,12,20,0.4))]',
    accent: 'text-amber-400',
    badge: 'bg-amber-500 text-amber-950',
    icon: Medal,
    title: 'THIRD PLACE',
  },
]

function formatDate(isoDate) {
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

function PodiumCard({ entry, rank }) {
  const style = podiumStyles[rank - 1]
  const Icon = style.icon

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-4 backdrop-blur-xl transition sm:p-5 ${
        style.wrapper
      } ${rank === 1 ? 'md:-translate-y-3 md:shadow-[0_18px_60px_rgba(253,224,71,0.06)]' : ''}`}
    >
      <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-white/[0.035] blur-2xl" />
      <div className="flex items-start justify-between">
        <div className={`grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-black/20 ${style.accent}`}>
          <Icon className="h-5 w-5" />
        </div>
        <span className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 font-display text-[10px] font-bold ${style.badge}`}>
          #{rank}
        </span>
      </div>

      <div className={`mt-4 font-display text-[9px] font-bold uppercase tracking-[0.22em] ${style.accent}`}>
        {style.title}
      </div>
      <div className="mt-1.5 truncate font-display text-xl font-bold tracking-[-0.03em] text-white">
        {entry.name}
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <div>
          <div className={`font-display text-3xl font-bold leading-none tracking-[-0.05em] ${style.accent}`}>
            {entry.score}
          </div>
          <div className="mt-1 font-display text-[8px] font-semibold uppercase tracking-[0.2em] text-white/28">
            points
          </div>
        </div>
        <div className="text-right">
          <div className="font-display text-sm font-bold text-white/80">{entry.correct}</div>
          <div className="text-[8px] uppercase tracking-[0.16em] text-white/28">correct</div>
          <div className="mt-1 font-display text-[10px] text-white/40">{entry.accuracy}%</div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.06] pt-3 text-[9px] text-white/28">
        <CalendarDays className="h-3 w-3" />
        {formatDate(entry.date)}
      </div>
    </div>
  )
}

function TableRow({ entry, rank }) {
  return (
    <div className="group grid grid-cols-[36px_1fr_auto] items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition hover:border-white/[0.06] hover:bg-white/[0.025] sm:grid-cols-[52px_1fr_84px_80px_130px] sm:px-4">
      <div className="font-display text-sm font-bold text-white/30 transition group-hover:text-neon/70">
        {String(rank).padStart(2, '0')}
      </div>
      <div className="min-w-0">
        <div className="truncate font-display text-sm font-semibold text-white/80">{entry.name}</div>
        <div className="mt-0.5 text-[9px] text-white/25 sm:hidden">{formatDate(entry.date)}</div>
      </div>
      <div className="text-right font-display text-sm font-bold text-neon sm:text-left">
        {entry.score}
        <span className="ml-1 text-[8px] font-medium uppercase tracking-wider text-white/20">pts</span>
      </div>
      <div className="hidden items-center gap-1.5 text-xs text-white/45 sm:flex">
        <Zap className="h-3 w-3 text-neon/40" />
        {entry.correct} correct
      </div>
      <div className="hidden text-right text-[10px] text-white/30 sm:block">{formatDate(entry.date)}</div>
    </div>
  )
}

const sourceLabels = {
  cloud: {
    count: 'across all devices',
    badge: 'Shared leaderboard · live',
  },
  cache: {
    count: 'from the shared board cache',
    badge: 'Shared board · reconnecting',
  },
  syncing: {
    count: 'loading the shared board',
    badge: 'Syncing shared leaderboard',
  },
  local: {
    count: 'on this device',
    badge: 'Stored locally · offline ready',
  },
}

export default function Leaderboard({ entries, source = 'local', onBack }) {
  const topThree = entries.slice(0, 3)
  const rest = entries.slice(3, 10)
  const sourceLabel = sourceLabels[source] || sourceLabels.local

  return (
    <div className="screen-enter relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10">
      <header className="flex items-center justify-between gap-4">
        <Logo compact />
        <button
          type="button"
          onClick={onBack}
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55 transition hover:border-neon/30 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
          Back to home
        </button>
      </header>

      <main className="flex flex-1 flex-col py-10 sm:py-12">
        <div className="text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-neon/15 bg-neon/[0.04] px-3 py-1.5">
            <Trophy className="h-3.5 w-3.5 text-neon" />
            <span className="font-display text-[9px] font-bold uppercase tracking-[0.24em] text-neon/80">
              The Hall of Fame
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.055em] text-white sm:text-6xl">
            LEADER<span className="text-neon">BOARD</span>
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/38">
            The sharpest minds in the room. Top 10 attempts, ranked by score, correct answers and response speed.
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="mx-auto mt-12 flex w-full max-w-lg flex-col items-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-8 py-16 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl border border-neon/15 bg-neon/[0.05]">
              <Trophy className="h-7 w-7 text-neon/70" />
            </div>
            <h2 className="mt-5 font-display text-2xl font-bold text-white">No challengers yet</h2>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/35">
              The leaderboard is waiting for its first legend. Step up and claim the top spot.
            </p>
            <button type="button" onClick={onBack} className="btn-primary mt-7 px-6 py-3 text-xs">
              <span className="relative z-10">START THE CHALLENGE</span>
            </button>
          </div>
        ) : (
          <>
            <div
              className={`mx-auto mt-10 grid w-full gap-3 ${
                topThree.length === 1
                  ? 'max-w-sm grid-cols-1'
                  : topThree.length === 2
                    ? 'max-w-2xl sm:grid-cols-2'
                    : 'md:grid-cols-3'
              }`}
            >
              {topThree.map((entry, index) => (
                <PodiumCard key={entry.id} entry={entry} rank={index + 1} />
              ))}
            </div>

            {rest.length > 0 && (
              <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.018]">
                <div className="hidden grid-cols-[52px_1fr_84px_80px_130px] items-center gap-3 border-b border-white/[0.06] bg-white/[0.018] px-4 py-3 font-display text-[8px] font-bold uppercase tracking-[0.2em] text-white/25 sm:grid">
                  <span>Rank</span>
                  <span>Challenger</span>
                  <span>Score</span>
                  <span>Correct</span>
                  <span className="text-right">Date / time</span>
                </div>
                <div className="divide-y divide-white/[0.035] p-1.5">
                  {rest.map((entry, index) => (
                    <TableRow key={entry.id} entry={entry} rank={index + 4} />
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-[9px] uppercase tracking-[0.16em] text-white/22">
              <span>
                {entries.length} saved attempt{entries.length === 1 ? '' : 's'}{' '}
                {sourceLabel.count}
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    source === 'cloud'
                      ? 'bg-neon/70'
                      : source === 'cache' || source === 'syncing'
                        ? 'bg-amber-300/70'
                        : 'bg-neon/50'
                  }`}
                />
                {sourceLabel.badge}
              </span>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
