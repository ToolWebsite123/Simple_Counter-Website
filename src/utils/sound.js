// Lightweight synthesized Web Audio feedback with 4 selectable sound packs (zero external audio files, works offline)

export const SOUND_PACKS = [
  { id: 'soft', label: 'Soft Pop' },
  { id: 'mechanical', label: 'Mechanical' },
  { id: 'wood', label: 'Wood Bead' },
  { id: 'digital', label: 'Digital' },
]

let audioCtx = null

function getAudioContext() {
  if (typeof window === 'undefined') return null
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return null
    if (!audioCtx) {
      audioCtx = new AudioContextClass()
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume()
    }
    return audioCtx
  } catch {
    return null
  }
}

export function playClickSound(type = 'up', pack = 'soft') {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime

    if (type === 'reset') {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(420, now)
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.12)
      gain.gain.setValueAtTime(0.1, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13)
      osc.start(now)
      osc.stop(now + 0.14)
      return
    }

    if (pack === 'mechanical') {
      // Crisp mechanical tally clicker transient
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'square'
      const base = type === 'down' ? 900 : 1450
      osc.frequency.setValueAtTime(base, now)
      osc.frequency.exponentialRampToValueAtTime(base * 0.28, now + 0.022)
      gain.gain.setValueAtTime(0.09, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.026)
      osc.start(now)
      osc.stop(now + 0.028)
      return
    }

    if (pack === 'wood') {
      // Warm resonant wooden bead tap
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'triangle'
      const freq = type === 'down' ? 310 : 460
      osc.frequency.setValueAtTime(freq, now)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + 0.055)
      gain.gain.setValueAtTime(0.16, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065)
      osc.start(now)
      osc.stop(now + 0.07)
      return
    }

    if (pack === 'digital') {
      // Sharp studio synth chirp
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.type = 'sawtooth'
      const startF = type === 'down' ? 520 : 880
      const endF = type === 'down' ? 380 : 1120
      osc.frequency.setValueAtTime(startF, now)
      osc.frequency.exponentialRampToValueAtTime(endF, now + 0.04)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.048)
      osc.start(now)
      osc.stop(now + 0.052)
      return
    }

    // Default: Soft Pop
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    if (type === 'down') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(340, now)
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.055)
      gain.gain.setValueAtTime(0.11, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
      osc.start(now)
      osc.stop(now + 0.065)
    } else {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(560, now)
      osc.frequency.exponentialRampToValueAtTime(720, now + 0.045)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
      osc.start(now)
      osc.stop(now + 0.055)
    }
  } catch {
    // Ignore audio context errors on restricted autoplay
  }
}

export function playTargetChime() {
  const ctx = getAudioContext()
  if (!ctx) return
  try {
    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now + idx * 0.08)
      gain.gain.setValueAtTime(0.14, now + idx * 0.08)
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + idx * 0.08)
      osc.stop(now + idx * 0.08 + 0.26)
    })
  } catch {
    // Ignore
  }
}

export function triggerVibration(pattern = 15) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return
  try {
    navigator.vibrate(pattern)
  } catch {
    // Ignore
  }
}
