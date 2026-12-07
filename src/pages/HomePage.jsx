import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import Counter from '../components/Counter'
import CounterList from '../components/CounterList'
import CreateCounterModal from '../components/CreateCounterModal'
import RenameCounterModal from '../components/RenameCounterModal'
import CounterHistory from '../components/CounterHistory'
import HomeContent from '../components/HomeContent'
import LocalizedHomeContent from '../components/LocalizedHomeContent'
import { hasContent } from '../data/contentStore'
import { useCounters } from '../hooks/useCounters'
import { ROUTE_BY_ID } from '../data/routes'
import { TRANSLATIONS, localizeCounterName } from '../i18n/translations'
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

  const dict = TRANSLATIONS[route.lang] || TRANSLATIONS.en
  const handleDeleteCounter = (id) => {
    if (counters.length <= 1) return
    if (window.confirm(dict.confirmDeleteCounter || 'Delete this counter?')) {
      deleteCounter(id)
    }
  }

  const rawActiveCounter = sharedCounter || selectedCounter
  const activeCounter =
    rawActiveCounter && route.lang !== 'en'
      ? { ...rawActiveCounter, name: localizeCounterName(rawActiveCounter.name, route.lang) }
      : rawActiveCounter
  const isEnglishHome = route.id === 'home'
  const hasLocalizedContent = hasContent('homeContent', route.lang)

  return (
    <ToolPageLayout route={route} hideRelatedTools={isEnglishHome || hasLocalizedContent}>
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
        onAddCheckpoint={sharedCounter ? null : (note) => addCheckpoint(selectedCounter.id, note, dict.checkpointLabel)}
      />

      {isEnglishHome ? <HomeContent /> : hasLocalizedContent ? <LocalizedHomeContent lang={route.lang} /> : null}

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
            duplicateCounter(id, dict.copySuffix)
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
          onCreate={(name, overrides) => createCounter(name, overrides, dict.defaultCounterName)}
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
          counter={activeCounter}
          onClose={() => setShowHistory(false)}
          onClearHistory={clearHistory}
        />
      )}
    </ToolPageLayout>
  )
}

