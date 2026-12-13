import { useMemo } from 'react'

const COLORS = ['#42FF9A', '#38BDF8', '#A78BFA', '#FDE68A', '#FB7185', '#FFFFFF']

export default function Confetti({ pieces = 54 }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: pieces }, (_, index) => ({
        id: index,
        left: Math.random() * 100,
        delay: Math.random() * 2.8,
        duration: 2.8 + Math.random() * 2.6,
        size: 5 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 360,
        drift: -70 + Math.random() * 140,
      })),
    [pieces],
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {confetti.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size * 1.6}px`,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${piece.rotation}deg)`,
            '--drift': `${piece.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
