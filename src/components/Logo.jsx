import { Zap } from 'lucide-react'

export default function Logo({ compact = false }) {
  return (
    <div className="flex select-none items-center gap-3" aria-label="TechGeeks">
      <div className="relative grid h-11 w-11 shrink-0 place-items-center">
        <div className="absolute inset-0 rotate-45 rounded-[14px] border border-neon/40 bg-neon/[0.06] shadow-[inset_0_0_18px_rgba(66,255,154,0.08),0_0_22px_rgba(66,255,154,0.12)]" />
        <div className="absolute inset-[5px] rotate-45 rounded-[10px] border border-white/[0.06]" />
        <Zap className="relative h-5 w-5 fill-neon text-neon drop-shadow-[0_0_8px_rgba(66,255,154,0.8)]" />
      </div>

      <div className="min-w-0">
        <div
          className={`font-display font-bold leading-none tracking-[-0.04em] text-white ${
            compact ? 'text-lg' : 'text-xl'
          }`}
        >
          TECH<span className="text-neon">GEEKS</span>
        </div>
        {!compact && (
          <div className="mt-1 font-display text-[9px] font-medium uppercase tracking-[0.32em] text-white/38">
            Science Club
          </div>
        )}
      </div>
    </div>
  )
}
