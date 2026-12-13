import { useEffect, useState } from 'react'
import { KeyRound, LockKeyhole, RotateCcw, ShieldAlert, X } from 'lucide-react'
import { GAME_CONFIG } from '../config'

export default function AdminModal({ open, onClose, onReset, entryCount }) {
  const [pin, setPin] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [error, setError] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [resetDone, setResetDone] = useState(false)

  useEffect(() => {
    if (!open) {
      setPin('')
      setUnlocked(false)
      setError('')
      setConfirming(false)
      setResetDone(false)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose, open])

  if (!open) return null

  const handleUnlock = (event) => {
    event.preventDefault()
    if (pin === String(GAME_CONFIG.adminPin)) {
      setUnlocked(true)
      setError('')
    } else {
      setError('Incorrect PIN. Reset access denied.')
      setPin('')
    }
  }

  const handleReset = () => {
    if (!confirming) {
      setConfirming(true)
      return
    }

    onReset()
    setResetDone(true)
    setConfirming(false)
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-black/75 px-5 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-title"
        className="modal-enter relative w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(150deg,rgba(17,25,40,0.98),rgba(8,12,20,0.99))] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)]"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg border border-white/[0.07] text-white/35 transition hover:border-white/20 hover:text-white"
          aria-label="Close admin panel"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid h-12 w-12 place-items-center rounded-xl border border-rose-400/20 bg-rose-400/[0.06]">
          <LockKeyhole className="h-5 w-5 text-rose-300" />
        </div>

        <h2 id="admin-title" className="mt-5 font-display text-xl font-bold text-white">
          Organizer control
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-white/35">
          Restricted access. This panel is intentionally hidden from the player interface.
        </p>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="mt-6">
            <label
              htmlFor="admin-pin"
              className="font-display text-[9px] font-bold uppercase tracking-[0.2em] text-white/35"
            >
              Admin PIN
            </label>
            <div className="relative mt-2">
              <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/20" />
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(event) => {
                  setPin(event.target.value)
                  if (error) setError('')
                }}
                autoFocus
                autoComplete="off"
                placeholder="••••"
                className={`h-12 w-full rounded-xl border bg-black/30 pl-10 pr-4 font-display text-base tracking-[0.25em] text-white outline-none transition focus:ring-2 ${
                  error
                    ? 'border-rose-400/50 focus:border-rose-400/60 focus:ring-rose-400/10'
                    : 'border-white/10 focus:border-neon/40 focus:ring-neon/10'
                }`}
              />
            </div>
            {error && (
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-rose-300/80">
                <ShieldAlert className="h-3.5 w-3.5" />
                {error}
              </p>
            )}

            <button type="submit" className="btn-primary mt-4 w-full px-5 py-3.5 text-xs">
              <span className="relative z-10">UNLOCK</span>
            </button>
          </form>
        ) : (
          <div className="mt-6">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-white/35">Saved attempts</span>
                <span className="font-display text-lg font-bold text-white">{entryCount}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-white/[0.05] pt-2">
                <span className="text-[11px] text-white/35">Storage</span>
                <span className="font-display text-[9px] uppercase tracking-[0.15em] text-neon/60">
                  This device only
                </span>
              </div>
            </div>

            {resetDone ? (
              <div className="mt-4 rounded-xl border border-neon/15 bg-neon/[0.05] px-4 py-3 text-xs text-neon/75">
                Leaderboard cleared. The next challenger starts a fresh board.
              </div>
            ) : (
              <>
                <p className="mt-4 text-[11px] leading-relaxed text-white/30">
                  Clearing the leaderboard permanently deletes every saved attempt on this laptop.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.18em] transition ${
                    confirming
                      ? 'border-rose-400/50 bg-rose-400/10 text-rose-200 hover:bg-rose-400/15'
                      : 'border-rose-400/20 bg-rose-400/[0.045] text-rose-300/80 hover:border-rose-400/40 hover:text-rose-200'
                  }`}
                >
                  <RotateCcw className="h-4 w-4" />
                  {confirming ? 'Confirm permanent reset' : 'Reset all scores'}
                </button>
                {confirming && (
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="mt-2 w-full py-2 text-[10px] uppercase tracking-[0.15em] text-white/25 transition hover:text-white/50"
                  >
                    Cancel
                  </button>
                )}
              </>
            )}
          </div>
        )}

        <div className="mt-5 border-t border-white/[0.05] pt-3 text-center font-display text-[8px] uppercase tracking-[0.18em] text-white/15">
          Ctrl + Shift + A · Organizer access
        </div>
      </div>
    </div>
  )
}
