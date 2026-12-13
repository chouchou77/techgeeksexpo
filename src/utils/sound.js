/**
 * Tiny Web Audio sound engine. No files, no network, no external APIs.
 * Sounds are created on demand after a user gesture, as browsers require.
 */

let audioContext = null

function getContext() {
  if (typeof window === 'undefined') return null
  const AudioContextClass = window.AudioContext || window.webkitAudioContext
  if (!AudioContextClass) return null
  if (!audioContext) audioContext = new AudioContextClass()
  if (audioContext.state === 'suspended') audioContext.resume().catch(() => {})
  return audioContext
}

function tone(context, { frequency, start, duration, type = 'sine', volume = 0.06 }) {
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  const startAt = context.currentTime + start
  const endAt = startAt + duration

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, startAt)
  gain.gain.setValueAtTime(0, startAt)
  gain.gain.linearRampToValueAtTime(volume, startAt + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, endAt)

  oscillator.connect(gain)
  gain.connect(context.destination)
  oscillator.start(startAt)
  oscillator.stop(endAt + 0.02)
}

export function playSound(name) {
  const context = getContext()
  if (!context) return

  if (name === 'correct') {
    tone(context, { frequency: 660, start: 0, duration: 0.12, type: 'sine', volume: 0.055 })
    tone(context, { frequency: 990, start: 0.09, duration: 0.16, type: 'sine', volume: 0.05 })
  }

  if (name === 'incorrect') {
    tone(context, { frequency: 190, start: 0, duration: 0.18, type: 'sawtooth', volume: 0.035 })
    tone(context, { frequency: 130, start: 0.1, duration: 0.2, type: 'sawtooth', volume: 0.025 })
  }

  if (name === 'finish') {
    tone(context, { frequency: 523.25, start: 0, duration: 0.22, type: 'sine', volume: 0.05 })
    tone(context, { frequency: 659.25, start: 0.14, duration: 0.24, type: 'sine', volume: 0.045 })
    tone(context, { frequency: 783.99, start: 0.3, duration: 0.28, type: 'sine', volume: 0.045 })
    tone(context, { frequency: 1046.5, start: 0.5, duration: 0.45, type: 'sine', volume: 0.04 })
  }

  if (name === 'click') {
    tone(context, { frequency: 440, start: 0, duration: 0.055, type: 'triangle', volume: 0.018 })
  }
}
