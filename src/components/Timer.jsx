import { Timer as TimerIcon } from 'lucide-react'

function formatTime(milliseconds) {
  const totalSeconds = Math.ceil(Math.max(0, milliseconds) / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export default function Timer({ remainingMs, durationMs, critical }) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const progress = Math.max(0, Math.min(1, remainingMs / durationMs))
  const offset = circumference * (1 - progress)

  return (
    <div
      className={`relative grid h-[104px] w-[104px] shrink-0 place-items-center sm:h-[124px] sm:w-[124px] ${
        critical ? 'timer-critical' : ''
      }`}
      role="timer"
      aria-live="off"
      aria-label={`${Math.ceil(remainingMs / 1000)} seconds remaining`}
    >
      <svg
        className="absolute inset-0 h-full w-full -rotate-90"
        viewBox="0 0 120 120"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={critical ? '#FB7185' : '#42FF9A'}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke] duration-300"
          style={{
            filter: critical
              ? 'drop-shadow(0 0 7px rgba(251,113,133,0.65))'
              : 'drop-shadow(0 0 7px rgba(66,255,154,0.55))',
          }}
        />
      </svg>

      <div className="relative flex flex-col items-center">
        <TimerIcon
          className={`mb-0.5 h-3.5 w-3.5 ${critical ? 'text-rose-300' : 'text-neon/70'}`}
          strokeWidth={2.2}
        />
        <span
          className={`font-display text-[27px] font-bold leading-none tracking-[-0.06em] sm:text-[34px] ${
            critical ? 'text-rose-300' : 'text-white'
          }`}
        >
          {formatTime(remainingMs)}
        </span>
        <span
          className={`mt-1 font-display text-[7px] font-semibold uppercase tracking-[0.28em] sm:text-[8px] ${
            critical ? 'text-rose-300/70' : 'text-white/32'
          }`}
        >
          Time left
        </span>
      </div>
    </div>
  )
}
