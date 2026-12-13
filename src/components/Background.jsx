export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-ink" />
      <div className="cyber-grid absolute inset-0 opacity-80" />

      <div className="absolute -left-40 top-[12%] h-[30rem] w-[30rem] rounded-full bg-neon/[0.07] blur-[130px]" />
      <div className="absolute -right-32 top-[4%] h-[26rem] w-[26rem] rounded-full bg-electric/[0.08] blur-[130px]" />
      <div className="absolute bottom-[-18%] left-[38%] h-[30rem] w-[30rem] rounded-full bg-violet/[0.07] blur-[150px]" />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
      <div className="scan-beam absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-transparent via-neon/[0.025] to-transparent" />

      <div className="absolute left-[8%] top-[24%] h-1.5 w-1.5 rounded-full bg-neon/60 shadow-[0_0_14px_rgba(66,255,154,.8)]" />
      <div className="absolute right-[14%] top-[32%] h-1 w-1 rounded-full bg-electric/70 shadow-[0_0_12px_rgba(56,189,248,.8)]" />
      <div className="absolute bottom-[22%] left-[24%] h-1 w-1 rounded-full bg-violet/70 shadow-[0_0_12px_rgba(167,139,250,.8)]" />
      <div className="absolute bottom-[12%] right-[28%] h-1.5 w-1.5 rounded-full bg-neon/40" />

      <div className="absolute left-6 top-1/2 hidden h-24 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />
      <div className="absolute right-6 top-1/2 hidden h-24 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(8,11,18,0.62)_100%)]" />
    </div>
  )
}
