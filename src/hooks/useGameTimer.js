import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Timestamp-based countdown. The remaining time is always recalculated from
 * the original deadline, so it can never drift or go below zero.
 */
export function useGameTimer({ durationMs, onExpire, enabled = true }) {
  const [remainingMs, setRemainingMs] = useState(durationMs)
  const deadlineRef = useRef(null)
  const expiredRef = useRef(false)
  const onExpireRef = useRef(onExpire)

  useEffect(() => {
    onExpireRef.current = onExpire
  }, [onExpire])

  useEffect(() => {
    if (!enabled) return undefined

    deadlineRef.current = performance.now() + durationMs
    let frameId = null
    let lastPaint = 0
    expiredRef.current = false

    const tick = (now) => {
      const remaining = Math.max(0, deadlineRef.current - now)

      if (now - lastPaint >= 80 || remaining === 0) {
        lastPaint = now
        setRemainingMs(remaining)
      }

      if (remaining <= 0) {
        if (!expiredRef.current) {
          expiredRef.current = true
          onExpireRef.current?.()
        }
        return
      }

      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [durationMs, enabled])

  const stop = useCallback(() => {
    expiredRef.current = true
  }, [])

  const hasTimeLeft = useCallback(() => {
    return deadlineRef.current !== null && performance.now() < deadlineRef.current
  }, [])

  return {
    remainingMs,
    remainingSeconds: Math.ceil(remainingMs / 1000),
    elapsedMs: Math.max(0, durationMs - remainingMs),
    isCritical: remainingMs <= 15000,
    isExpired: remainingMs <= 0,
    hasTimeLeft,
    stop,
  }
}
