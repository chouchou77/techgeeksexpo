import { useState } from 'react'
import { ArrowLeft, ArrowRight, Clock3, Fingerprint, ShieldCheck, Sparkles, Target, UserRound, Zap } from 'lucide-react'
import Logo from './Logo'

export default function RegistrationScreen({ initialName, onPlay, onBack, durationSeconds }) {
  const [name, setName] = useState(initialName || '')
  const [error, setError] = useState('')
  const [shakeKey, setShakeKey] = useState(0)

  const handleSubmit = (event) => {
    event.preventDefault()
    const cleanName = name.trim()

    if (!cleanName) {
      setError('Please enter your challenger name to continue.')
      setShakeKey((key) => key + 1)
      return
    }

    onPlay(cleanName.slice(0, 20))
  }

  return (
    <div className="screen-enter relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-5 sm:px-8 sm:py-7 lg:px-10">
      <header className="flex items-center justify-between gap-4">
        <Logo compact />
        <button
          type="button"
          onClick={onBack}
          className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 transition hover:border-neon/30 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" />
          Back
        </button>
      </header>

      <main className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <section>
          <div className="flex items-center gap-3">
            <span className="font-display text-[10px] font-bold uppercase tracking-[0.24em] text-neon/70">
              01 // Identification
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-neon/20 to-transparent" />
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl">
            What&apos;s your name,
            <span className="mt-1 block text-neon">challenger?</span>
          </h1>

          <p className="mt-4 font-arabic text-lg text-white/38" dir="rtl">
            ما اسمك أيها المتحدي؟
          </p>

          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/40">
            This is your call sign on the leaderboard. Keep it memorable — you might be seeing it at the top.
          </p>

          <div className="mt-8 grid max-w-sm grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <Clock3 className="h-3.5 w-3.5 text-neon" />
              <div className="mt-2 font-display text-lg font-bold text-white">{durationSeconds}s</div>
              <div className="text-[8px] uppercase tracking-[0.14em] text-white/25">on the clock</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <Target className="h-3.5 w-3.5 text-electric" />
              <div className="mt-2 font-display text-lg font-bold text-white">100</div>
              <div className="text-[8px] uppercase tracking-[0.14em] text-white/25">per correct</div>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <Zap className="h-3.5 w-3.5 text-violet" />
              <div className="mt-2 font-display text-lg font-bold text-white">∞</div>
              <div className="text-[8px] uppercase tracking-[0.14em] text-white/25">questions ahead</div>
            </div>
          </div>
        </section>

        <section className="relative">
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-neon/[0.06] via-transparent to-violet/[0.06] blur-2xl" />
          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[linear-gradient(150deg,rgba(17,25,40,0.86),rgba(8,12,20,0.92))] p-7 shadow-panel backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-neon/[0.07] blur-3xl" />

            <div className="relative flex items-start justify-between">
              <div className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5">
                <Fingerprint className="h-3.5 w-3.5 text-neon/70" />
                <span className="font-display text-[8px] font-bold uppercase tracking-[0.2em] text-white/40">
                  Challenger profile
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-neon/40">
                <ShieldCheck className="h-3 w-3" />
                No sign-up
              </span>
            </div>

            <div className="relative mx-auto mt-7 grid h-20 w-20 place-items-center">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-neon/20" />
              <div className="absolute inset-2 rounded-full border border-white/[0.08]" />
              <div className="grid h-14 w-14 place-items-center rounded-full border border-neon/20 bg-neon/[0.06] shadow-neon-sm">
                <UserRound className="h-6 w-6 text-neon" strokeWidth={1.7} />
              </div>
              <Sparkles className="absolute -right-1 top-0 h-4 w-4 text-electric" />
            </div>

            <div className="relative mt-7">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="challenger-name"
                  className="font-display text-[9px] font-bold uppercase tracking-[0.22em] text-white/38"
                >
                  Display name
                </label>
                <span className="font-display text-[9px] tabular-nums text-white/25">
                  {name.length}/20
                </span>
              </div>

              <div key={shakeKey} className={error ? 'animate-shake' : ''}>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/25" />
                  <input
                    id="challenger-name"
                    type="text"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value.slice(0, 20))
                      if (error) setError('')
                    }}
                    maxLength={20}
                    autoFocus
                    autoComplete="off"
                    spellCheck="false"
                    placeholder="Enter your name..."
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'name-error' : undefined}
                    className={`h-16 w-full rounded-xl border bg-[#070b13]/80 pl-12 pr-4 font-display text-lg font-medium text-white outline-none transition placeholder:text-white/20 focus:ring-2 ${
                      error
                        ? 'border-rose-400/60 focus:border-rose-400/70 focus:ring-rose-400/10'
                        : 'border-white/10 focus:border-neon/50 focus:ring-neon/10'
                    }`}
                  />
                </div>
                {error && (
                  <p id="name-error" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300/90">
                    <span className="h-1 w-1 rounded-full bg-rose-300" />
                    {error}
                  </p>
                )}
              </div>
            </div>

            <button type="submit" className="btn-primary group mt-6 flex w-full items-center justify-center gap-3 px-6 py-4 text-sm">
              <span className="relative z-10">LET&apos;S PLAY</span>
              <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-center text-[10px] leading-relaxed text-white/25">
              No email. No phone. No personal data. Just your name and {durationSeconds} seconds of glory.
            </p>
          </form>
        </section>
      </main>

      <footer className="flex items-center justify-between text-[8px] font-medium uppercase tracking-[0.18em] text-white/18">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-neon/50" />
          Local session · nothing uploaded
        </span>
        <span>TechGeeks Science Club</span>
      </footer>
    </div>
  )
}
