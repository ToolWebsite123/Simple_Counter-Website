import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import Counter from '../components/Counter'
import CounterList from '../components/CounterList'
import CreateCounterModal from '../components/CreateCounterModal'
import RenameCounterModal from '../components/RenameCounterModal'
import CounterHistory from '../components/CounterHistory'
import TallyContent from '../components/TallyContent'
import LocalizedTallyContent from '../components/LocalizedTallyContent'
import { hasContent } from '../data/contentStore'
import { useCounters } from '../hooks/useCounters'
import { ROUTE_BY_ID } from '../data/routes'
import { TRANSLATIONS, localizeCounterName, formatLocaleNumber } from '../i18n/translations'
import { decodeCounterShare } from '../utils/shareState'

export default function TallyCounterPage({ routeId = 'tally-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['tally-counter']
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
  } = useCounters('tally')

  const [showList, setShowList] = useState(false)
  const [showCreate, setShowCreate] = useState(false)
  const [renameTarget, setRenameTarget] = useState(null)
  const [showHistory, setShowHistory] = useState(false)
  const [sharedCounter, setSharedCounter] = useState(null)

  // Decode zero-login share state from ?s=... on /tally-counter (and /ur/, /ar/ variants)
  useEffect(() => {
    const token = searchParams.get('s')
    if (token) {
      const decoded = decodeCounterShare(token)
      if (decoded) {
        setSharedCounter({
          id: 'shared-tally-view',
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
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('s')
    setSearchParams(nextParams, { replace: true })
  }

  const dict = TRANSLATIONS[route.lang] || TRANSLATIONS.en
  const rawActiveCounter = sharedCounter || selectedCounter
  const activeCounter =
    rawActiveCounter && route.lang !== 'en'
      ? { ...rawActiveCounter, name: localizeCounterName(rawActiveCounter.name, route.lang) }
      : rawActiveCounter
  const isEnglishTally = route.id === 'tally-counter'
  const hasLocalizedTally = hasContent('tallyContent', route.lang)

  const multiTallyTabs = !sharedCounter ? (
    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-fade pb-1">
      {counters.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => setSelectedCounterId(c.id)}
          className={`min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border shrink-0 flex items-center gap-2 transition-all ${
            c.id === selectedCounter.id
              ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/20'
              : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800'
          }`}
        >
          <span
            className="w-2.5 h-2.5 rounded-full ring-1 ring-white/50"
            style={{ backgroundColor: c.settings?.accentColor || '#2563eb' }}
          />
          <span className="max-w-[110px] truncate">{localizeCounterName(c.name, route.lang)}</span>
          <span
            className={`px-1.5 py-0.5 rounded-md text-[11px] tabular-nums ${
              c.id === selectedCounter.id
                ? 'bg-white/20 text-white'
                : 'bg-slate-200/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300'
            }`}
          >
            {formatLocaleNumber(c.value, route.lang)}
          </span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => setShowCreate(true)}
        className="min-h-[44px] sm:min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-zinc-800 border border-dashed border-slate-300 dark:border-zinc-700 hover:border-blue-400 text-slate-600 dark:text-zinc-300 hover:text-blue-700 dark:hover:text-blue-400 shrink-0 transition-colors"
      >
        {isEnglishTally ? '+ New Tally' : dict.newCounterBtn}
      </button>
    </div>
  ) : null

  return (
    <ToolPageLayout route={route} hideRelatedTools={isEnglishTally || hasLocalizedTally}>
      <Counter
        counter={activeCounter}
        readonly={Boolean(sharedCounter?.readonly)}
        isShared={Boolean(sharedCounter)}
        shortcutsDisabled={showList || showCreate || Boolean(renameTarget) || showHistory}
        onCloneReadonly={handleCloneShared}
        tapPadMode
        extraHeaderSlot={multiTallyTabs}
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
        onOpenList={sharedCounter ? null : () => setShowList(true)}
        onShowHistory={sharedCounter ? null : () => setShowHistory(true)}
        onAddCheckpoint={sharedCounter ? null : (note) => addCheckpoint(selectedCounter.id, note, dict.checkpointLabel)}
      />

      {isEnglishTally ? <TallyContent /> : hasLocalizedTally ? <LocalizedTallyContent lang={route.lang} /> : null}

      {showList && (
        <CounterList
          counters={counters}
          selectedCounterId={selectedCounterId}
          onSelectCounter={setSelectedCounterId}
          onDeleteCounter={(id) => {
            if (counters.length > 1 && window.confirm(isEnglishTally ? 'Delete this tally?' : dict.confirmDeleteCounter)) deleteCounter(id)
          }}
          onRenameCounter={(id) => {
            const c = counters.find((x) => x.id === id)
            if (c) {
              setRenameTarget(c)
              setShowList(false)
            }
          }}
          onDuplicateCounter={(id) => {
            duplicateCounter(id, dict.copySuffix)
            setShowList(false)
          }}
          onReorderCounters={reorderCounters}
          onImportCounters={importCounters}
          onCreateClick={() => {
            setShowCreate(true)
            setShowList(false)
          }}
          onClose={() => setShowList(false)}
        />
      )}

      {showCreate && (
        <CreateCounterModal
          onClose={() => setShowCreate(false)}
          onCreate={(name, overrides) => createCounter(name, overrides, dict.defaultCounterName)}
        />
      )}

      {renameTarget && (
        <RenameCounterModal
          counter={renameTarget}
          onClose={() => setRenameTarget(null)}
          onRename={(name) => renameCounter(renameTarget.id, name)}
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
