import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { RestState } from '../db'
import { alertVibrate, playBeep, type SoundMode } from '../lib/alerts'
import { clock } from '../lib/format'
import { useNow } from '../lib/hooks'

interface Props {
  rest: RestState
  sound: boolean
  soundMode: SoundMode
  vibration: boolean
  onAdd: () => void
  onSkip: () => void
  onClear: () => void
}

/** Floating rest countdown. At zero: beep, buzz (where possible), flash the screen, then hide. */
export function RestTimer({ rest, sound, soundMode, vibration, onAdd, onSkip, onClear }: Props) {
  const now = useNow(250)
  const left = Math.max(0, (rest.endsAt - now) / 1000)
  const finished = left <= 0
  const clearRef = useRef(onClear)
  clearRef.current = onClear

  useEffect(() => {
    if (!finished) return
    const fresh = Date.now() - rest.endsAt < 3000 // not when coming back to the app much later
    if (fresh) {
      if (sound) void playBeep(soundMode)
      if (vibration) alertVibrate()
    }
    const t = window.setTimeout(() => clearRef.current(), fresh ? 6000 : 0)
    return () => window.clearTimeout(t)
  }, [finished, rest.endsAt, sound, soundMode, vibration])

  if (finished)
    return (
      <>
        {createPortal(<div className="rest-flash" aria-hidden="true" />, document.body)}
        <button className="rest finished" onClick={onClear}>
          <span className="rest-done">⏱ המנוחה נגמרה – לסט הבא!</span>
        </button>
      </>
    )

  const pct = Math.min(100, (left / rest.duration) * 100)
  return (
    <div className="rest" role="timer" aria-live="off">
      <button className="rest-btn" onClick={onAdd}>
        +30
      </button>
      <div className="rest-center">
        <div className="rest-time">{clock(Math.ceil(left))}</div>
        <div className="rest-label">
          מנוחה · <bdi>{rest.label}</bdi>
        </div>
      </div>
      <button className="rest-btn" onClick={onSkip}>
        דלג
      </button>
      <div className="rest-bar" style={{ width: `${pct}%` }} />
    </div>
  )
}
