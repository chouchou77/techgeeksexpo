import { ArrowLeft, ArrowRight, Clock3, Play, QrCode, ScanLine, Sparkles, Target, Trophy, Zap } from 'lucide-react'
import Logo from './Logo'
import qrCode from '../assets/challenge-qr.png'

export default function InviteScreen({ onBack, onStart, onLeaderboard, durationSeconds }) {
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
          Back to home
        </button>
      </header>

      <main className="grid flex-1 items-center gap-8 py-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
        <section>
          <div className="inline-flex items-center gap-2 rounded-full border border-electric/15 bg-electric/[0.045] py-1.5 pl-2.5 pr-3.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-electric/10">
              <QrCode className="h-3 w-3 text-electric" />
            </span>
            <span className="font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-electric/75">
              Challenge invitation
            </span>
          </div>

          <h1 className="mt-4 font-display text-[clamp(2.7rem,5.2vw,4.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.06em]">
            <span className="block text-white">Think you&apos;re</span>
            <span className="block bg-gradient-to-r from-neon via-electric to-violet bg-clip-text text-transparent">
              fast enough?
            </span>
          </h1>

          <div className="mt-5 max-w-md" dir="rtl">
            <p className="font-arabic text-xl font-bold leading-relaxed text-white/85">
              هل تملك ما يلزم؟
            </p>
            <p className="mt-2 font-arabic text-sm leading-loose text-white/42">
              امسح رمز QR، وشارك التحدي مع أصدقائك. {durationSeconds} ثانية فقط
              لإثبات من يملك أسرع عقل تقني في القاعة.
            </p>
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/34">
            Scan the code. Pick a name. Beat the clock. Then see if your friends can take the crown.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.022] px-3 py-2.5">
              <Clock3 className="h-3.5 w-3.5 text-neon" />
              <span className="font-display text-[10px] font-semibold text-white/55">{durationSeconds}s challenge</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.022] px-3 py-2.5">
              <Target className="h-3.5 w-3.5 text-electric" />
              <span className="font-display text-[10px] font-semibold text-white/55">100 pts per answer</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.022] px-3 py-2.5">
              <Trophy className="h-3.5 w-3.5 text-violet" />
              <span className="font-display text-[10px] font-semibold text-white/55">Top 10 leaderboard</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="btn-primary group flex items-center gap-3 px-6 py-3.5 text-xs"
            >
              <Play className="relative z-10 h-3.5 w-3.5 fill-current" />
              <span className="relative z-10">START CHALLENGE</span>
              <ArrowRight className="relative z-10 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={onLeaderboard}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-5 py-3.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45 transition hover:border-neon/25 hover:text-white"
            >
              <Trophy className="h-3.5 w-3.5 text-neon/60" />
              View leaderboard
            </button>
          </div>
        </section>

        <section className="relative mx-auto w-full max-w-[420px]">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-neon/[0.08] via-electric/[0.03] to-violet/[0.07] blur-3xl" />

          <div className="absolute -left-3 top-8 z-20 hidden animate-float-slow items-center gap-2 rounded-lg border border-neon/20 bg-[#0a1220]/95 px-3 py-2 shadow-lg backdrop-blur-md sm:flex">
            <ScanLine className="h-3.5 w-3.5 text-neon" />
            <div>
              <div className="font-display text-[7px] font-bold uppercase tracking-[0.18em] text-neon/70">
                Scan
              </div>
              <div className="font-display text-[10px] font-semibold text-white/70">TO JOIN</div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(155deg,rgba(22,32,50,0.82),rgba(8,12,20,0.94))] p-4 shadow-panel backdrop-blur-xl sm:p-5">
            <div className="flex items-center justify-between px-1 pb-4">
              <div className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 fill-neon text-neon" />
                <span className="font-display text-[9px] font-bold uppercase tracking-[0.2em] text-white/55">
                  TechGeeks · Challenge pass
                </span>
              </div>
              <span className="font-display text-[8px] font-bold uppercase tracking-[0.16em] text-neon/55">
                No. 001
              </span>
            </div>

            <div className="relative rounded-[1.4rem] bg-white p-4 shadow-[0_18px_55px_rgba(0,0,0,0.28)] sm:p-5">
              <div className="pointer-events-none absolute inset-2 rounded-[1.05rem] border-2 border-[#1E437D]/10" />
              <img
                src={qrCode}
                alt="QR code to join the TechGeeks Speed Challenge"
                className="relative mx-auto block h-auto w-full max-w-[300px] rounded-lg"
                width="317"
                height="317"
              />
            </div>

            <div className="px-1 pt-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
                    Scan to play
                  </div>
                  <div className="mt-1 font-arabic text-[11px] text-white/35" dir="rtl">
                    امسح الرمز وانضم إلى التحدي
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full border border-neon/15 bg-neon/[0.05] px-2.5 py-1.5">
                  <Sparkles className="h-3 w-3 text-neon" />
                  <span className="font-display text-[8px] font-bold uppercase tracking-[0.14em] text-neon/70">
                    Live
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 font-display text-[8px] font-semibold uppercase tracking-[0.16em] text-white/22">
                <span>{durationSeconds} seconds</span>
                <span className="h-1 w-1 rounded-full bg-neon/40" />
                <span>100 points</span>
                <span className="h-1 w-1 rounded-full bg-neon/40" />
                <span>One champion</span>
              </div>
            </div>
          </div>

          <div className="mt-3 text-center font-display text-[8px] font-semibold uppercase tracking-[0.18em] text-white/20">
            Invite your crew · compare your scores
          </div>
        </section>
      </main>

      <footer className="flex items-center justify-between gap-3 text-[8px] font-medium uppercase tracking-[0.18em] text-white/18">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-neon/50" />
          Share the challenge · offline ready
        </span>
        <span>TechGeeks Science Club</span>
      </footer>
    </div>
  )
}
