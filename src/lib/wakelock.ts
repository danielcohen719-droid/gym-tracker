import { useEffect, useState } from 'react'

export type WakeLockState = 'off' | 'active' | 'unsupported' | 'failed'

export const wakeLockSupported = () => typeof navigator !== 'undefined' && 'wakeLock' in navigator

/** Keep the screen on while `enabled` (so the rest timer can beep). Returns what actually happened. */
export function useWakeLock(enabled: boolean): WakeLockState {
  const [state, setState] = useState<WakeLockState>('off')
  useEffect(() => {
    if (!enabled) {
      setState('off')
      return
    }
    if (!wakeLockSupported()) {
      setState('unsupported')
      return
    }
    let lock: WakeLockSentinel | null = null
    let cancelled = false
    const request = async () => {
      try {
        const l = await navigator.wakeLock.request('screen')
        if (cancelled) {
          void l.release()
          return
        }
        lock = l
        setState('active')
      } catch {
        if (!cancelled) setState('failed')
      }
    }
    void request()
    const onVis = () => {
      if (document.visibilityState === 'visible' && !cancelled) void request()
    }
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVis)
      void lock?.release().catch(() => {})
    }
  }, [enabled])
  return state
}
