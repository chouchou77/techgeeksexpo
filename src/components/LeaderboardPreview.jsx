import { ArrowUpRight, ChevronRight, Crown, Medal, Sparkles, Trophy } from 'lucide-react'

const rankStyles = [
  {
    icon: Crown,
    ring: 'border-yellow-300/25 bg-yellow-300/[0.055]',
    iconColor: 'text-yellow-300',
    glow: 'shadow-[0_0_24px_rgba(253,224,71,0.08)]',
    label: 'text-yellow-200',
  },
  {
    icon: Medal,
    ring: 'border-slate-300/20 bg-slate-300/[0.04]',
    iconColor: 'text-slate-200',
    glow: '',
    label: 'text-slate-200',
  },
  {
    icon: Medal,
    ring: 'border-amber-600/25 bg-amber-600/[0.05]',
    iconColor: 'text-amber-500',
    glow: '',
    label: 'text-amber-300',
  },
]

function EmptyRow({ rank }) {
  const style = rankStyles[rank - 1]
  const Icon = style.icon

  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-dashed border-white/[0.07] bg-white/[0.015] px-3.5 py-3 ${style.ring}`}>
      <div className={`grid h-9 w-9 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.02] ${style.iconColor}`}>
        <Icon className="h-4 w-4 opacity-60" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="h-2 w-24 rounded-full bg-white/[0.06]" />
        <div className="mt-2 h-1.5 w-16 rounded-full bg-white/[0.035]" />
      </div>
      <span className="font-display text-sm font-bold text-white/15">---</span>
    </div>
  )
}

export default function LeaderboardPreview({ entries, onOpen }) {
  const topThree = entries.slice(0, 3)

  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-neon/[0.08] via-transparent to-electric/[0.08] blur-2xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[linear-gradient(145deg,rgba(18,27,43,0.82),rgba(8,12,20,0.9))] p-5 shadow-panel backdrop-blur-xl sm:p-6">
        <div className="pointer-events-none absolute right-0 top-0 h-32 w-32 bg-[radial-gradient(circle_at_top_right,rgba(66,255,154,0.12),transparent_65%)]" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg border border-neon/20 bg-neon/[0.07]">
              <Trophy className="h-4 w-4 text-neon" />
            </div>
            <div>
              <div className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
                Live Leaderboard
              </div>
              <div className="mt-0.5 text-[9px] uppercase tracking-[0.18em] text-white/28">
                Top operatives
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-neon/15 bg-neon/[0.05] px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon" />
            </span>
            <span className="font-display text-[8px] font-bold uppercase tracking-[0.2em] text-neon/80">
              Live
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-2.5">
          {topThree.length > 0
            ? topThree.map((entry, index) => {
                const style = rankStyles[index]
                const Icon = style.icon

                return (
                  <div
                    key={entry.id}
                    className={`group flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition hover:border-white/20 ${style.ring} ${style.glow}`}
                  >
                    <div className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.07] bg-black/20 ${style.iconColor}`}>
                      <Icon className="h-4 w-4" />
                      <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full border border-black/40 bg-[#111827] font-display text-[8px] font-bold text-white/60">
                        {index + 1}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-display text-sm font-semibold text-white/88">
                        {entry.name}
                      </div>
                      <div className="mt-0.5 text-[10px] text-white/30">
                        {entry.correct} correct · {entry.accuracy}% accuracy
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-display text-base font-bold leading-none ${style.label}`}>
                        {entry.score}
                      </div>
                      <div className="mt-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/25">
                        points
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/15 transition group-hover:text-white/40" />
                  </div>
                )
              })
            : [1, 2, 3].map((rank) => <EmptyRow key={rank} rank={rank} />)}
        </div>

        {topThree.length === 0 && (
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-neon/10 bg-neon/[0.035] px-3 py-2 text-[10px] text-neon/65">
            <Sparkles className="h-3.5 w-3.5" />
            The first name on this board could be yours.
          </div>
        )}

        <button
          type="button"
          onClick={onOpen}
          className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-left transition hover:border-neon/25 hover:bg-neon/[0.04]"
        >
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
            View full leaderboard
          </span>
          <ChevronRight className="h-4 w-4 text-neon/60" />
        </button>
      </div>
    </div>
  )
}
