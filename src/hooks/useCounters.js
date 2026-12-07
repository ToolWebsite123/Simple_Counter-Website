import { useState, useEffect, useCallback, useRef } from 'react'

const DEFAULT_SETTINGS = {
  startValue: 0,
  step: 1,
  limitsEnabled: false,
  minValue: 0,
  maxValue: 100,
  accentColor: '#2563eb',
  backgroundColor: '#ffffff',
  themeId: 'pure-light',
  soundEnabled: true,
  soundPack: 'soft',
  speechReadout: false,
  vibrationEnabled: true,
  fontSize: 'auto',
  confirmReset: true,
}

const DEFAULT_COUNTER = {
  id: 'default-counter-1',
  name: 'Counter 1',
  value: 0,
  settings: { ...DEFAULT_SETTINGS },
  history: [],
  undoStack: [],
  redoStack: [],
}

export function ensureCounterStructure(counter) {
  return {
    id: counter.id || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: counter.name || 'Counter',
    value: typeof counter.value === 'number' && Number.isFinite(counter.value) ? counter.value : 0,
    settings: {
      ...DEFAULT_SETTINGS,
      ...(counter.settings || {}),
      startValue: Number.isFinite(Number(counter.settings?.startValue)) ? Number(counter.settings.startValue) : 0,
      step:
        Number.isFinite(Number(counter.settings?.step)) && Number(counter.settings.step) !== 0
          ? Number(counter.settings.step)
          : 1,
      minValue: Number.isFinite(Number(counter.settings?.minValue)) ? Number(counter.settings.minValue) : 0,
      maxValue: Number.isFinite(Number(counter.settings?.maxValue)) ? Number(counter.settings.maxValue) : 100,
    },
    history: Array.isArray(counter.history) ? counter.history.slice(-500) : [],
    undoStack: Array.isArray(counter.undoStack) ? counter.undoStack.slice(-50) : [],
    redoStack: Array.isArray(counter.redoStack) ? counter.redoStack.slice(-50) : [],
  }
}

export function useCounters(storagePrefix = '') {
  const countersKey = storagePrefix ? `${storagePrefix}_counters` : 'counters'
  const selectedKey = storagePrefix ? `${storagePrefix}_selectedCounterId` : 'selectedCounterId'

  // SSR-safe deterministic initial state (avoids React hydration mismatches)
  const [counters, setCounters] = useState([DEFAULT_COUNTER])
  const [selectedCounterId, setSelectedCounterId] = useState(DEFAULT_COUNTER.id)
  const [hydrated, setHydrated] = useState(false)
  const syncChannelRef = useRef(null)
  const ignoreNextBroadcastRef = useRef(false)

  const countersRef = useRef(counters)
  countersRef.current = counters
  const selectedCounterIdRef = useRef(selectedCounterId)
  selectedCounterIdRef.current = selectedCounterId

  // Hydrate from localStorage on client mount
  useEffect(() => {
    setHydrated(false)
    try {
      const saved = localStorage.getItem(countersKey)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) {
          const migrationKey = `${countersKey}_neutral_surface_v2`
          const needsNeutralMigration = !localStorage.getItem(migrationKey)
          const migrated = parsed.map((raw) => {
            const c = ensureCounterStructure(raw)
            if (needsNeutralMigration) {
              return {
                ...c,
                settings: {
                  ...c.settings,
                  themeId: 'pure-light',
                  backgroundColor: '#ffffff',
                  accentColor: '#2563eb',
                },
              }
            }
            return c
          })
          if (needsNeutralMigration) {
            localStorage.setItem(migrationKey, '1')
          }
          setCounters(migrated)
          const savedSelected = localStorage.getItem(selectedKey)
          if (savedSelected && migrated.some((c) => c.id === savedSelected)) {
            setSelectedCounterId(savedSelected)
          } else {
            setSelectedCounterId(migrated[0].id)
          }
        }
      }
    } catch (error) {
      console.warn('Failed to load counters:', error)
    } finally {
      setHydrated(true)
    }
  }, [countersKey, selectedKey])

  // Persist counters after hydration & broadcast live updates across open browser tabs
  useEffect(() => {
    if (!hydrated) return
    const normalized = counters.map(ensureCounterStructure)
    try {
      localStorage.setItem(countersKey, JSON.stringify(normalized))
    } catch (error) {
      console.warn('Failed to save counters:', error)
    }
    if (ignoreNextBroadcastRef.current) {
      ignoreNextBroadcastRef.current = false
      return
    }
    try {
      syncChannelRef.current?.postMessage({ type: 'counters_sync', counters: normalized })
    } catch {
      // ignore broadcast errors
    }
  }, [counters, hydrated, countersKey])

  // Real-Time Cross-Tab Sync via BroadcastChannel + storage event fallback
  useEffect(() => {
    if (typeof window === 'undefined') return

    let channel = null
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(`nc_live_sync_${countersKey}`)
      syncChannelRef.current = channel
      channel.onmessage = (event) => {
        if (event.data?.type === 'counters_sync' && Array.isArray(event.data.counters)) {
          ignoreNextBroadcastRef.current = true
          setCounters(event.data.counters.map(ensureCounterStructure))
        }
      }
    }

    const onStorage = (e) => {
      if (e.key === countersKey && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue)
          if (Array.isArray(parsed) && parsed.length > 0) {
            ignoreNextBroadcastRef.current = true
            setCounters(parsed.map(ensureCounterStructure))
          }
        } catch {
          // ignore
        }
      }
    }
    window.addEventListener('storage', onStorage)

    return () => {
      window.removeEventListener('storage', onStorage)
      channel?.close()
      syncChannelRef.current = null
    }
  }, [countersKey])

  // Persist selected counter ID
  useEffect(() => {
    if (!hydrated || !selectedCounterId) return
    try {
      localStorage.setItem(selectedKey, selectedCounterId)
    } catch (error) {
      console.warn('Failed to save selected counter:', error)
    }
  }, [selectedCounterId, hydrated, selectedKey])

  const createCounter = useCallback((name, overrides = {}, defaultName = 'New Counter') => {
    const startVal = Number.isFinite(Number(overrides.settings?.startValue))
      ? Number(overrides.settings.startValue)
      : 0
    const newCounter = ensureCounterStructure({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: (name || defaultName).trim(),
      value: typeof overrides.value === 'number' ? overrides.value : startVal,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(overrides.settings || {}),
      },
      history: [],
      undoStack: [],
      redoStack: [],
    })
    setCounters((prev) => [...prev, newCounter])
    setSelectedCounterId(newCounter.id)
    return newCounter
  }, [])

  const deleteCounter = useCallback((id) => {
    const prev = countersRef.current
    if (prev.length <= 1) return false
    const next = prev.filter((c) => c.id !== id)
    if (next.length === prev.length) return false
    setCounters(next)
    if (selectedCounterIdRef.current === id) {
      setSelectedCounterId(next[0]?.id || null)
    }
    return true
  }, [])

  const updateCounterValue = useCallback((id, newValue, action = 'set') => {
    setCounters((prev) =>
      prev.map((counter) => {
        if (counter.id !== id) return counter
        if (counter.value === newValue && action !== 'reset') return counter

        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          action,
          oldValue: counter.value,
          newValue,
          timestamp: new Date().toISOString(),
        }

        const nextUndo = [...(counter.undoStack || []), counter.value].slice(-50)

        return ensureCounterStructure({
          ...counter,
          value: newValue,
          history: [...(counter.history || []), entry].slice(-500),
          undoStack: nextUndo,
          redoStack: [],
        })
      })
    )
  }, [])

  const undoCounter = useCallback((id) => {
    setCounters((prev) =>
      prev.map((counter) => {
        if (counter.id !== id) return counter
        const undoStack = counter.undoStack || []
        if (undoStack.length === 0) return counter
        const previousValue = undoStack[undoStack.length - 1]
        const nextUndo = undoStack.slice(0, -1)
        const nextRedo = [...(counter.redoStack || []), counter.value].slice(-50)

        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          action: 'undo',
          oldValue: counter.value,
          newValue: previousValue,
          timestamp: new Date().toISOString(),
        }

        return ensureCounterStructure({
          ...counter,
          value: previousValue,
          history: [...(counter.history || []), entry].slice(-500),
          undoStack: nextUndo,
          redoStack: nextRedo,
        })
      })
    )
  }, [])

  const redoCounter = useCallback((id) => {
    setCounters((prev) =>
      prev.map((counter) => {
        if (counter.id !== id) return counter
        const redoStack = counter.redoStack || []
        if (redoStack.length === 0) return counter
        const nextValue = redoStack[redoStack.length - 1]
        const nextRedo = redoStack.slice(0, -1)
        const nextUndo = [...(counter.undoStack || []), counter.value].slice(-50)

        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          action: 'redo',
          oldValue: counter.value,
          newValue: nextValue,
          timestamp: new Date().toISOString(),
        }

        return ensureCounterStructure({
          ...counter,
          value: nextValue,
          history: [...(counter.history || []), entry].slice(-500),
          undoStack: nextUndo,
          redoStack: nextRedo,
        })
      })
    )
  }, [])

  const updateCounterSettings = useCallback((id, settingsUpdates) => {
    setCounters((prev) =>
      prev.map((counter) => {
        if (counter.id !== id) return counter
        return ensureCounterStructure({
          ...counter,
          settings: {
            ...counter.settings,
            ...settingsUpdates,
          },
        })
      })
    )
  }, [])

  const renameCounter = useCallback((id, newName) => {
    if (!newName || !newName.trim()) return false
    setCounters((prev) =>
      prev.map((counter) =>
        counter.id === id ? ensureCounterStructure({ ...counter, name: newName.trim() }) : counter
      )
    )
    return true
  }, [])

  const duplicateCounter = useCallback((id, copySuffix = '(Copy)') => {
    const prev = countersRef.current
    const target = prev.find((c) => c.id === id)
    if (!target) return null
    const created = ensureCounterStructure({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${target.name} ${copySuffix}`,
      value: target.value,
      settings: { ...target.settings },
      history: [],
      undoStack: [],
      redoStack: [],
    })
    setCounters((list) => [...list, created])
    setSelectedCounterId(created.id)
    return created
  }, [])

  const reorderCounters = useCallback((fromIndex, toIndex) => {
    setCounters((prev) => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.length ||
        toIndex >= prev.length ||
        fromIndex === toIndex
      ) {
        return prev
      }
      const next = [...prev]
      const [moved] = next.splice(fromIndex, 1)
      next.splice(toIndex, 0, moved)
      return next
    })
  }, [])

  const addCheckpoint = useCallback((id, note = '', defaultNote = 'Checkpoint') => {
    setCounters((prev) =>
      prev.map((counter) => {
        if (counter.id !== id) return counter
        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          action: 'checkpoint',
          oldValue: counter.value,
          newValue: counter.value,
          note: String(note || '').trim().slice(0, 80) || defaultNote,
          timestamp: new Date().toISOString(),
        }
        return ensureCounterStructure({
          ...counter,
          history: [...(counter.history || []), entry].slice(-500),
        })
      })
    )
  }, [])

  const clearHistory = useCallback((id) => {
    setCounters((prev) =>
      prev.map((c) => (c.id === id ? ensureCounterStructure({ ...c, history: [] }) : c))
    )
  }, [])

  const importCounters = useCallback((rawList) => {
    if (!Array.isArray(rawList) || rawList.length === 0) return false
    const cleaned = rawList.slice(0, 100).map((item) =>
      ensureCounterStructure({
        ...item,
        id: item.id || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      })
    )
    setCounters(cleaned)
    setSelectedCounterId(cleaned[0].id)
    return true
  }, [])

  const selectedCounter = counters.find((c) => c.id === selectedCounterId) || counters[0]

  return {
    counters,
    hydrated,
    selectedCounter,
    selectedCounterId,
    setSelectedCounterId,
    createCounter,
    deleteCounter,
    renameCounter,
    duplicateCounter,
    reorderCounters,
    updateCounterValue,
    undoCounter,
    redoCounter,
    updateCounterSettings,
    addCheckpoint,
    clearHistory,
    importCounters,
  }
}
