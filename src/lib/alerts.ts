// Sound + vibration for the end of the rest timer.
//
// iPhone facts this is built around:
// - Web Audio is muted by the silent switch, so the beep is a regular <audio> element (a generated WAV),
//   which iOS plays even in silent mode ("loud" mode). "mix" mode keeps other music playing instead,
//   but then the silent switch mutes the beep.
// - iOS only lets a page start sound after the user has tapped once, so primeAudio() is called on taps
//   (marking a set done, +30). It plays the element muted for a moment, which unlocks it for later.
// - Safari on iPhone has no vibration API. On iOS 18+ toggling a hidden <input switch> gives a short
//   haptic tap, but only inside a tap — so we can buzz when a set is marked done, not when rest ends.

export type SoundMode = 'loud' | 'mix'

let el: HTMLAudioElement | null = null
let ctx: AudioContext | null = null

function makeBeepWav(): Blob {
  const sr = 24000
  // [seconds, frequency] — a short silent lead so priming never makes a sound
  const parts: [number, number][] = [
    [0.25, 0],
    [0.16, 1050],
    [0.09, 0],
    [0.16, 1050],
    [0.09, 0],
    [0.38, 1400],
    [0.1, 0],
  ]
  const total = Math.round(parts.reduce((s, [d]) => s + d, 0) * sr)
  const buf = new ArrayBuffer(44 + total * 2)
  const v = new DataView(buf)
  const str = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i))
  }
  str(0, 'RIFF')
  v.setUint32(4, 36 + total * 2, true)
  str(8, 'WAVE')
  str(12, 'fmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true)
  v.setUint16(22, 1, true)
  v.setUint32(24, sr, true)
  v.setUint32(28, sr * 2, true)
  v.setUint16(32, 2, true)
  v.setUint16(34, 16, true)
  str(36, 'data')
  v.setUint32(40, total * 2, true)
  let i = 0
  for (const [d, f] of parts) {
    const n = Math.round(d * sr)
    for (let k = 0; k < n; k++, i++) {
      let s = 0
      if (f) {
        const env = Math.min(1, k / (0.008 * sr), (n - k) / (0.02 * sr))
        const t = (2 * Math.PI * f * k) / sr
        s = (0.62 * Math.sin(t) + 0.22 * Math.sin(2 * t) + 0.12 * Math.sin(3 * t)) * env
      }
      v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true)
    }
  }
  return new Blob([buf], { type: 'audio/wav' })
}

function setSessionType(mode: SoundMode) {
  const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
  if (!session) return
  try {
    session.type = mode === 'mix' ? 'ambient' : 'playback'
  } catch {
    /* not supported */
  }
}

function element(): HTMLAudioElement {
  if (!el) {
    el = new Audio(URL.createObjectURL(makeBeepWav()))
    el.preload = 'auto'
    el.setAttribute('playsinline', '')
  }
  return el
}

/** Call inside a tap: unlocks sound so it can play later without a tap. */
export function primeAudio(mode: SoundMode) {
  try {
    setSessionType(mode)
    const a = element()
    if (a.paused) {
      a.muted = true
      a.play()
        .then(() => {
          a.pause()
          a.currentTime = 0
          a.muted = false
        })
        .catch(() => {
          a.muted = false
        })
    }
    // Web Audio fallback, unlocked by the same tap
    if (!ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (AC) ctx = new AC()
    }
    if (ctx && ctx.state !== 'running') void ctx.resume().catch(() => {})
  } catch {
    /* audio not available */
  }
}

function webAudioBeep(): boolean {
  if (!ctx) return false
  try {
    if (ctx.state !== 'running') void ctx.resume()
    const t0 = ctx.currentTime + 0.05
    ;[0, 0.25, 0.5].forEach((d, i) => {
      const osc = ctx!.createOscillator()
      const gain = ctx!.createGain()
      osc.frequency.value = i === 2 ? 1400 : 1050
      gain.gain.setValueAtTime(0.0001, t0 + d)
      gain.gain.exponentialRampToValueAtTime(0.7, t0 + d + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 0.2)
      osc.connect(gain).connect(ctx!.destination)
      osc.start(t0 + d)
      osc.stop(t0 + d + 0.22)
    })
    return true
  } catch {
    return false
  }
}

/** Play the end-of-rest beep. Resolves true if some sound was started. */
export async function playBeep(mode: SoundMode): Promise<boolean> {
  setSessionType(mode)
  const a = element()
  try {
    a.muted = false
    a.currentTime = 0
    await a.play()
    return true
  } catch {
    return webAudioBeep()
  }
}

function iosSwitchTap() {
  try {
    const label = document.createElement('label')
    const input = document.createElement('input')
    input.type = 'checkbox'
    input.setAttribute('switch', '')
    label.appendChild(input)
    label.style.display = 'none'
    document.body.appendChild(label)
    label.click()
    label.remove()
  } catch {
    /* not supported */
  }
}

/** Short buzz — call inside a tap (works on Android and iOS 18+). */
export function haptic() {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(35)
  else iosSwitchTap()
}

/** Longer buzz for the end of rest (Android; on iPhone it only works inside a tap). */
export function alertVibrate() {
  if (typeof navigator.vibrate === 'function') {
    navigator.vibrate([300, 150, 300, 150, 500])
    return
  }
  ;[0, 160, 320].forEach((d) => window.setTimeout(iosSwitchTap, d))
}
