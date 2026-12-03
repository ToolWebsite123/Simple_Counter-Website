import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import Counter from '../components/Counter'
import CounterList from '../components/CounterList'
import CreateCounterModal from '../components/CreateCounterModal'
import RenameCounterModal from '../components/RenameCounterModal'
import CounterHistory from '../components/CounterHistory'
import HomeSeoContent from '../components/HomeSeoContent'
import { useCounters } from '../hooks/useCounters'
import { ROUTE_BY_ID } from '../data/routes'
import { decodeCounterShare } from '../utils/shareState'

export default function HomePage({ routeId = 'home' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID.home
  const [searchParams, setSearchParams] = useSearchParams()

  const {
    counters,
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
  } = useCounters()

  const [showCounterList, setShowCounterList] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [showRenameModal, setShowRenameModal] = useState(false)
  const [counterToRename, setCounterToRename] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [sharedCounter, setSharedCounter] = useState(null)

  // Decode zero-login share state from ?s=...
  useEffect(() => {
    const token = searchParams.get('s')
    if (token) {
      const decoded = decodeCounterShare(token)
      if (decoded) {
        setSharedCounter({
          id: 'shared-view',
          name: decoded.name,
          value: decoded.value,
          readonly: decoded.readonly,
          settings: {
            ...decoded.settings,
            soundEnabled: true,
            vibrationEnabled: true,
            fontSize: 'auto',
            confirmReset: true,
          },
          history: [],
          undoStack: [],
          redoStack: [],
        })
      }
    } else {
      setSharedCounter(null)
    }
  }, [searchParams])

  const handleCloneShared = () => {
    if (!sharedCounter) return
    createCounter(sharedCounter.name, {
      value: sharedCounter.value,
      settings: sharedCounter.settings,
    })
    setSharedCounter(null)
    searchParams.delete('s')
    setSearchParams(searchParams, { replace: true })
  }

  const handleDeleteCounter = (id) => {
    if (counters.length <= 1) return
    if (window.confirm('Delete this counter?')) {
      deleteCounter(id)
    }
  }

  const activeCounter = sharedCounter || selectedCounter
  const isEnglishHome = route.id === 'home'

  return (
    <ToolPageLayout route={route} hideRelatedTools={isEnglishHome}>
      <section aria-labelledby={isEnglishHome ? 'online-number-counter-heading' : undefined}>
        {isEnglishHome && (
          <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 px-1">
            <h2
              id="online-number-counter-heading"
              className="text-sm sm:text-base font-bold text-slate-900 dark:text-zinc-100 tracking-tight"
            >
              Online Number Counter
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Click the count to set a starting number, or use the +, −, step, and keyboard controls below to update your total.
            </p>
          </div>
        )}
        <Counter
        counter={activeCounter}
        readonly={Boolean(sharedCounter?.readonly)}
        isShared={Boolean(sharedCounter)}
        shortcutsDisabled={showCounterList || showCreateModal || showRenameModal || showHistory}
        onCloneReadonly={handleCloneShared}
        onValueChange={(value, action) => {
          if (sharedCounter) {
            setSharedCounter((prev) =>
              prev
                ? {
                    ...prev,
                    value,
                    undoStack: [...(prev.undoStack || []), prev.value].slice(-50),
                    redoStack: [],
                  }
                : prev
            )
          } else {
            updateCounterValue(selectedCounter.id, value, action)
          }
        }}
        onUndo={() => {
          if (sharedCounter) {
            setSharedCounter((prev) => {
              if (!prev || !prev.undoStack?.length) return prev
              const prevVal = prev.undoStack[prev.undoStack.length - 1]
              return {
                ...prev,
                value: prevVal,
                undoStack: prev.undoStack.slice(0, -1),
                redoStack: [...(prev.redoStack || []), prev.value],
              }
            })
          } else {
            undoCounter(selectedCounter.id)
          }
        }}
        onRedo={() => {
          if (sharedCounter) {
            setSharedCounter((prev) => {
              if (!prev || !prev.redoStack?.length) return prev
              const nextVal = prev.redoStack[prev.redoStack.length - 1]
              return {
                ...prev,
                value: nextVal,
                redoStack: prev.redoStack.slice(0, -1),
                undoStack: [...(prev.undoStack || []), prev.value],
              }
            })
          } else {
            redoCounter(selectedCounter.id)
          }
        }}
        onSettingsChange={(settings) => {
          if (sharedCounter) {
            setSharedCounter((prev) => (prev ? { ...prev, settings } : prev))
          } else {
            updateCounterSettings(selectedCounter.id, settings)
          }
        }}
        onRename={(newName) => {
          if (sharedCounter) {
            setSharedCounter((prev) => (prev ? { ...prev, name: newName } : prev))
          } else {
            renameCounter(selectedCounter.id, newName)
          }
        }}
        onOpenList={sharedCounter ? null : () => setShowCounterList(true)}
        onShowHistory={sharedCounter ? null : () => setShowHistory(true)}
        onAddCheckpoint={sharedCounter ? null : (note) => addCheckpoint(selectedCounter.id, note)}
      />
      </section>

      {isEnglishHome && <HomeSeoContent />}

      {showCounterList && (
        <CounterList
          counters={counters}
          selectedCounterId={selectedCounterId}
          onSelectCounter={setSelectedCounterId}
          onDeleteCounter={handleDeleteCounter}
          onRenameCounter={(id) => {
            const target = counters.find((c) => c.id === id)
            if (target) {
              setCounterToRename(target)
              setShowRenameModal(true)
              setShowCounterList(false)
            }
          }}
          onDuplicateCounter={(id) => {
            duplicateCounter(id)
            setShowCounterList(false)
          }}
          onReorderCounters={reorderCounters}
          onImportCounters={importCounters}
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
          onCreate={(name, overrides) => createCounter(name, overrides)}
        />
      )}

      {showRenameModal && counterToRename && (
        <RenameCounterModal
          counter={counterToRename}
          onClose={() => {
            setShowRenameModal(false)
            setCounterToRename(null)
          }}
          onRename={(newName) => renameCounter(counterToRename.id, newName)}
        />
      )}

      {showHistory && (
        <CounterHistory
          counter={selectedCounter}
          onClose={() => setShowHistory(false)}
          onClearHistory={clearHistory}
        />
      )}
    </ToolPageLayout>
  )
}

