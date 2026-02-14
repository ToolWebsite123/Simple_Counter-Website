import { useState, useEffect } from 'react'

// Helper function to ensure counter has all required fields
function ensureCounterStructure(counter) {
  return {
    id: counter.id || Date.now().toString(),
    name: counter.name || 'Counter',
    value: typeof counter.value === 'number' ? counter.value : 0,
    settings: {
      limitsEnabled: counter.settings?.limitsEnabled || false,
      minValue: typeof counter.settings?.minValue === 'number' ? counter.settings.minValue : 0,
      maxValue: typeof counter.settings?.maxValue === 'number' ? counter.settings.maxValue : 100,
      accentColor: counter.settings?.accentColor || '#6366f1',
      backgroundColor: counter.settings?.backgroundColor || '#111827'
    },
    history: Array.isArray(counter.history) ? counter.history : []
  }
}

export function useCounters() {
  const [counters, setCounters] = useState(() => {
    // Load counters from localStorage
    try {
      const savedCounters = localStorage.getItem('counters')
      if (savedCounters) {
        const parsed = JSON.parse(savedCounters)
        // Ensure at least one counter exists and has proper structure
        if (parsed.length > 0) {
          // Migrate and ensure all counters have proper structure
          return parsed.map(ensureCounterStructure)
        }
      }
    } catch (error) {
      console.warn('Failed to load counters:', error)
    }
    // Default: create one counter
    return [{
      id: Date.now().toString(),
      name: 'Counter 1',
      value: 0,
      settings: {
        limitsEnabled: false,
        minValue: 0,
        maxValue: 100,
        accentColor: '#6366f1',
        backgroundColor: '#111827'
      },
      history: []
    }]
  })

  const [selectedCounterId, setSelectedCounterId] = useState(() => {
    // Load selected counter ID from localStorage
    try {
      const saved = localStorage.getItem('selectedCounterId')
      if (saved) {
        // Check if this counter exists in the loaded counters
        const savedCounters = localStorage.getItem('counters')
        if (savedCounters) {
          const parsed = JSON.parse(savedCounters)
          if (parsed.length > 0 && parsed.find(c => c.id === saved)) {
            return saved
          }
        }
      }
    } catch (error) {
      console.warn('Failed to load selected counter:', error)
    }
    // Return null initially, will be set after counters load
    return null
  })

  // Set default selected counter if none is selected
  useEffect(() => {
    if (!selectedCounterId && counters.length > 0) {
      setSelectedCounterId(counters[0].id)
    }
  }, [counters, selectedCounterId])

  // Save counters to localStorage whenever they change
  // This ensures ALL counter data is saved: name, value, settings (including colors and limits), and history
  useEffect(() => {
    try {
      // Ensure all counters have proper structure before saving
      const countersToSave = counters.map(ensureCounterStructure)
      localStorage.setItem('counters', JSON.stringify(countersToSave))
    } catch (error) {
      console.warn('Failed to save counters:', error)
    }
  }, [counters])

  // Save selected counter ID
  useEffect(() => {
    if (selectedCounterId) {
      try {
        localStorage.setItem('selectedCounterId', selectedCounterId)
      } catch (error) {
        console.warn('Failed to save selected counter:', error)
      }
    }
  }, [selectedCounterId])

  const createCounter = (name) => {
    const newCounter = {
      id: Date.now().toString(),
      name: name.trim(),
      value: 0,
      settings: {
        limitsEnabled: false,
        minValue: 0,
        maxValue: 100,
        accentColor: '#6366f1',
        backgroundColor: '#111827'
      },
      history: []
    }
    
    setCounters(prev => [...prev, newCounter])
    setSelectedCounterId(newCounter.id)
    return newCounter
  }

  const deleteCounter = (id) => {
    if (counters.length === 1) {
      return false // Cannot delete last counter
    }
    
    const newCounters = counters.filter(c => c.id !== id)
    setCounters(newCounters)
    
    // If deleted counter was selected, select another one
    if (selectedCounterId === id) {
      setSelectedCounterId(newCounters[0]?.id || null)
    }
    return true
  }

  const updateCounter = (id, updates) => {
    setCounters(prev => prev.map(counter => {
      if (counter.id === id) {
        const updated = { ...counter, ...updates }
        // Ensure settings are properly merged, not replaced
        if (updates.settings) {
          updated.settings = {
            ...counter.settings,
            ...updates.settings
          }
        }
        return ensureCounterStructure(updated)
      }
      return counter
    }))
  }

  const addHistoryEntry = (id, action, oldValue, newValue) => {
    const entry = {
      id: Date.now().toString(),
      action, // 'increment', 'decrement', 'reset'
      oldValue,
      newValue,
      timestamp: new Date().toISOString()
    }
    
    setCounters(prev => prev.map(counter => 
      counter.id === id 
        ? { 
            ...counter, 
            history: [...(counter.history || []), entry].slice(-100) // Keep last 100 entries
          } 
        : counter
    ))
  }

  const updateCounterValue = (id, value, action = null, oldValue = null) => {
    const counter = counters.find(c => c.id === id)
    if (counter && action && oldValue !== null) {
      addHistoryEntry(id, action, oldValue, value)
    }
    updateCounter(id, { value })
  }

  const updateCounterSettings = (id, settings) => {
    updateCounter(id, { settings })
  }

  const renameCounter = (id, newName) => {
    if (!newName.trim()) {
      return false
    }
    updateCounter(id, { name: newName.trim() })
    return true
  }

  const duplicateCounter = (id) => {
    const counterToDuplicate = counters.find(c => c.id === id)
    if (!counterToDuplicate) {
      return null
    }
    
    const duplicatedCounter = {
      id: Date.now().toString(),
      name: `${counterToDuplicate.name} (Copy)`,
      value: counterToDuplicate.value,
      settings: {
        ...counterToDuplicate.settings
      },
      history: [] // Don't copy history
    }
    
    setCounters(prev => [...prev, duplicatedCounter])
    setSelectedCounterId(duplicatedCounter.id)
    return duplicatedCounter
  }

  const selectedCounter = counters.find(c => c.id === selectedCounterId) || counters[0]

  return {
    counters,
    selectedCounter,
    selectedCounterId,
    setSelectedCounterId,
    createCounter,
    deleteCounter,
    renameCounter,
    duplicateCounter,
    updateCounterValue,
    updateCounterSettings
  }
}

