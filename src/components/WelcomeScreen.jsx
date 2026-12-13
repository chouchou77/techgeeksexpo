import { ArrowRight, Clock3, Cpu, Play, QrCode, ShieldCheck, Sparkles, Target, Trophy, Zap } from 'lucide-react'
import Logo from './Logo'
import LeaderboardPreview from './LeaderboardPreview'

const stats = [
  { icon: Clock3, value: '60', label: 'seconds', accent: 'text-neon' },
  { icon: Target, value: '100', label: 'pts / correct', accent: 'text-electric' },
  { icon: Cpu, value: '60', label: 'questions', accent: 'text-violet' },
]

export default function WelcomeScreen({
  entries,
  onStart,
  onLeaderboard,
  onInvite,
  durationSeconds,
  questionCount,
}) {
  return (
    <div className="screen-enter relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-10">
      <header className="flex items-center justify-between gap-4">
        <Logo />

        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-3 py-2 md:flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-neon" />
            </span>
            <span className="font-display text-[8px] font-semibold uppercase tracking-[0.2em] text-white/35">
              Exhibition mode
            </span>
          </div>

          <button
            type="button"
            onClick={onInvite}
            aria-label="Open challenge invitation"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 transition hover:border-electric/30 hover:bg-electric/[0.04] hover:text-white sm:px-4"
          >
            <QrCode className="h-3.5 w-3.5 text-electric/75" />
            <span className="hidden sm:inline">Invite</span>
          </button>

          <button
            type="button"
            onClick={onLeaderboard}
            aria-label="Open leaderboard"
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 transition hover:border-neon/30 hover:bg-neon/[0.04] hover:text-white sm:px-4"
          >
            <Trophy className="h-3.5 w-3.5 text-neon/70" />
            <span className="hidden sm:inline">Leaderboard</span>
            <ArrowRight className="hidden h-3 w-3 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-60 sm:block" />
          </button>
        </div>
      </header>

      <main className="grid flex-1 items-center gap-10 py-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:py-6">
        <section className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon/15 bg-neon/[0.045] py-1.5 pl-2.5 pr-3.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-neon/10">
              <Zap className="h-3 w-3 fill-neon text-neon" />
            </span>
            <span className="font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-neon/75">
              University tech club presents
            </span>
          </div>

          <h1 className="mt-6 font-display font-bold uppercase leading-[0.82] tracking-[-0.065em]">
            <span className="block text-[clamp(3.5rem,8.6vw,7.4rem)] text-white">
              TECH<span className="text-neon text-glow">GEEKS</span>
            </span>
            <span className="mt-3 block bg-gradient-to-r from-white via-electric to-violet bg-clip-text text-[clamp(1.9rem,4.5vw,3.9rem)] tracking-[-0.04em] text-transparent">
              Speed Challenge
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/48 sm:text-lg">
            How much do you <span className="font-semibold text-white/80">really</span> know about technology?
          </p>

          <div className="mt-7 flex flex-col items-start gap-4">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-neon/[0.09] blur-2xl" />
              <button
                type="button"
                onClick={onStart}
                className="btn-primary group relative flex min-w-[270px] items-center justify-center gap-4 px-8 py-5 text-sm sm:min-w-[300px] sm:px-10 sm:py-5"
              >
                <span className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-[#06110b]/15">
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                </span>
                <span className="relative z-10">START CHALLENGE</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            <p className="flex items-center gap-2 text-xs text-white/35">
              <Clock3 className="h-3.5 w-3.5 text-neon/55" />
              Answer as many questions as you can before time runs out!
            </p>
          </div>

          <div className="mt-8 grid max-w-md grid-cols-3 gap-2.5">
            {stats.map((stat) => {
              const Icon = stat.icon
              const value = stat.label === 'questions' ? questionCount : stat.value
              const info = stat.label === 'seconds' ? String(durationSeconds) : value

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.065] bg-white/[0.022] px-3 py-3 backdrop-blur-sm transition hover:border-white/12 hover:bg-white/[0.035]"
                >
                  <Icon className={`h-3.5 w-3.5 ${stat.accent}`} />
                  <div className="mt-2.5 font-display text-xl font-bold leading-none tracking-[-0.04em] text-white">
                    {info}
                  </div>
                  <div className="mt-1.5 text-[9px] uppercase tracking-[0.13em] text-white/28">
                    {stat.label === 'seconds'
                      ? 'seconds'
                      : stat.label === 'questions'
                        ? 'in the bank'
                        : 'per correct'}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <aside className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -left-3 top-10 z-20 hidden animate-float-slow items-center gap-2 rounded-lg border border-electric/20 bg-[#0a1220]/90 px-3 py-2 shadow-lg backdrop-blur-md sm:flex">
            <ShieldCheck className="h-3.5 w-3.5 text-electric" />
            <div>
              <div className="font-display text-[7px] font-bold uppercase tracking-[0.18em] text-electric/70">
                System
              </div>
              <div className="font-display text-[10px] font-semibold text-white/70">READY</div>
            </div>
          </div>

          <div className="absolute -right-2 bottom-24 z-20 hidden animate-float-slower items-center gap-2 rounded-lg border border-violet/20 bg-[#0d0d1d]/90 px-3 py-2 shadow-lg backdrop-blur-md sm:flex">
            <Sparkles className="h-3.5 w-3.5 text-violet" />
            <div>
              <div className="font-display text-[7px] font-bold uppercase tracking-[0.18em] text-violet/70">
                Randomizer
              </div>
              <div className="font-display text-[10px] font-semibold text-white/70">ACTIVE</div>
            </div>
          </div>

          <div className="relative z-10 pt-4">
            <LeaderboardPreview entries={entries} onOpen={onLeaderboard} />
          </div>

          <div className="relative z-10 mt-3 flex items-center justify-center gap-3 font-display text-[8px] font-semibold uppercase tracking-[0.18em] text-white/20">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-white/15" />
            No repeats · No mercy · Just glory
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-white/15" />
          </div>
        </aside>
      </main>

      <footer className="flex items-center justify-between gap-4 border-t border-white/[0.05] pt-4 text-[8px] font-medium uppercase tracking-[0.18em] text-white/20">
        <span>TechGeeks Science Club · 2026</span>
        <span className="flex items-center gap-4">
          <span className="hidden sm:inline">Knowledge protocol v2.6</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-neon/60" />
            Offline ready
          </span>
        </span>
      </footer>
    </div>
  )
}
