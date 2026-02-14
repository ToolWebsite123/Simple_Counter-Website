import { useState, useEffect } from 'react'
import Counter from './components/Counter'
import CounterList from './components/CounterList'
import CounterListButton from './components/CounterListButton'
import CreateCounterModal from './components/CreateCounterModal'
import RenameCounterModal from './components/RenameCounterModal'
import CounterHistory from './components/CounterHistory'
import { useCounters } from './hooks/useCounters'

function App() {
  const {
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
  } = useCounters()

  const [showCounterList, setShowCounterList] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showRenameModal, setShowRenameModal] = useState(false)
  const [counterToRename, setCounterToRename] = useState(null)
  const [showHistory, setShowHistory] = useState(false)

  // Show create modal if no counters exist
  useEffect(() => {
    if (counters.length === 0 && !showCreateModal) {
      setShowCreateModal(true)
    }
  }, [counters.length, showCreateModal])

  const handleCreateCounter = (name) => {
    createCounter(name)
    setShowCreateModal(false)
  }

  const handleDeleteCounter = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this counter?')
    if (confirmed) {
      const success = deleteCounter(id)
      if (!success) {
        alert('You must have at least one counter')
      }
    }
  }

  const handleRenameCounter = (id) => {
    const counter = counters.find(c => c.id === id)
    if (counter) {
      setCounterToRename(counter)
      setShowRenameModal(true)
      setShowCounterList(false)
    }
  }

  const handleRenameSubmit = (newName) => {
    if (counterToRename) {
      renameCounter(counterToRename.id, newName)
      setCounterToRename(null)
    }
  }

  const handleDuplicateCounter = (id) => {
    duplicateCounter(id)
    setShowCounterList(false)
  }

  if (!selectedCounter || counters.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#111827' }}>
        <div className="text-center max-w-md">
          <div className="mb-6 flex justify-center">
            <svg className="w-24 h-24 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-light text-white mb-2 tracking-tight">Counter App</h1>
          <h2 className="text-2xl font-light text-gray-400 mb-3">No Counters Yet</h2>
          <p className="text-gray-400 mb-6 text-sm sm:text-base">
            Get started by creating your first counter. Track anything you want!
          </p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white rounded-lg transition-colors text-sm sm:text-base font-light touch-manipulation min-h-[44px] shadow-lg hover:shadow-xl"
          >
            Create Your First Counter
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: selectedCounter.settings?.backgroundColor || '#111827' }}>
      <CounterListButton onClick={() => setShowCounterList(!showCounterList)} />

      {showCounterList && (
        <CounterList
          counters={counters}
          selectedCounterId={selectedCounterId}
          onSelectCounter={setSelectedCounterId}
          onDeleteCounter={handleDeleteCounter}
          onRenameCounter={handleRenameCounter}
          onDuplicateCounter={handleDuplicateCounter}
          onCreateClick={() => {
            setShowCreateModal(true)
            setShowCounterList(false)
          }}
          onClose={() => setShowCounterList(false)}
        />
      )}

      {showCreateModal && (
        <CreateCounterModal
          onClose={() => setShowCreateModal(false)}
          onCreate={handleCreateCounter}
        />
      )}

      {showRenameModal && counterToRename && (
        <RenameCounterModal
          counter={counterToRename}
          onClose={() => {
            setShowRenameModal(false)
            setCounterToRename(null)
          }}
          onRename={handleRenameSubmit}
        />
      )}

      <Counter
        counter={selectedCounter}
        onValueChange={(value) => updateCounterValue(selectedCounter.id, value)}
        onSettingsChange={(settings) => updateCounterSettings(selectedCounter.id, settings)}
        onHistoryAction={(action, oldValue, newValue) => {
          updateCounterValue(selectedCounter.id, newValue, action, oldValue)
        }}
        onShowHistory={() => setShowHistory(true)}
      />

      {showHistory && (
        <CounterHistory
          counter={selectedCounter}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  )
}

export default App
