import { useState, useEffect, useCallback, useRef } from 'react'

export function useWakeLock() {
  const [supported, setSupported] = useState(false)
  const [active, setActive] = useState(false)
  const sentinelRef = useRef(null)
  const wantedRef = useRef(false)

  useEffect(() => {
    setSupported(typeof navigator !== 'undefined' && 'wakeLock' in navigator)
  }, [])

  const requestLock = useCallback(async () => {
    if (typeof navigator === 'undefined' || !('wakeLock' in navigator)) return false
    wantedRef.current = true
    try {
      if (sentinelRef.current) {
        setActive(true)
        return true
      }
      const sentinel = await navigator.wakeLock.request('screen')
      sentinelRef.current = sentinel
      setActive(true)
      sentinel.addEventListener('release', () => {
        if (sentinelRef.current === sentinel) {
          sentinelRef.current = null
          // Only drop active UI if user explicitly released it; keep wantedRef so tab-return re-acquires
          if (!wantedRef.current) {
            setActive(false)
          }
        }
      })
      return true
    } catch {
      wantedRef.current = false
      setActive(false)
      return false
    }
  }, [])

  const releaseLock = useCallback(async () => {
    wantedRef.current = false
    try {
      if (sentinelRef.current) {
        await sentinelRef.current.release()
        sentinelRef.current = null
      }
    } catch {
      // ignore
    }
    setActive(false)
  }, [])

  const toggle = useCallback(async () => {
    if (active || wantedRef.current) {
      await releaseLock()
    } else {
      await requestLock()
    }
  }, [active, releaseLock, requestLock])

  // Re-acquire lock when returning to visible tab if user still wants it active
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible' && wantedRef.current && !sentinelRef.current) {
        requestLock()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [requestLock])

  // Release on unmount
  useEffect(() => {
    return () => {
      wantedRef.current = false
      if (sentinelRef.current) {
        sentinelRef.current.release().catch(() => {})
        sentinelRef.current = null
      }
    }
  }, [])

  return { supported, active, toggle, requestLock, releaseLock }
}
