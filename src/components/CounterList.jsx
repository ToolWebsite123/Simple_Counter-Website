import { useState, useMemo, useRef } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { localizeCounterName } from '../i18n/translations'

function CounterList({
  counters,
  selectedCounterId,
  onSelectCounter,
  onDeleteCounter,
  onRenameCounter,
  onDuplicateCounter,
  onReorderCounters,
  onImportCounters,
  onCreateClick,
  onClose,
}) {
  const { lang, t, formatNumber } = useI18n()
  const [searchQuery, setSearchQuery] = useState('')
  const [dragIndex, setDragIndex] = useState(null)
  const [backupStatus, setBackupStatus] = useState('')
  const fileInputRef = useRef(null)

  const filteredCounters = useMemo(() => {
    if (!searchQuery.trim()) return counters
    const query = searchQuery.toLowerCase().trim()
    return counters.filter((counter) => {
      const displayName = localizeCounterName(counter.name, lang).toLowerCase()
      const nameMatch = counter.name.toLowerCase().includes(query) || displayName.includes(query)
      const hasRecent =
        counter.history &&
        counter.history.length > 0 &&
        (Date.now() - new Date(counter.history[counter.history.length - 1].timestamp).getTime()) /
          3600000 <=
          24
      const recentMatch = ['recent', 'active', 'recently'].includes(query) && hasRecent
      return nameMatch || recentMatch
    })
  }, [counters, searchQuery, lang])

  const canReorder = !searchQuery.trim() && typeof onReorderCounters === 'function'

  const handleExportJson = () => {
    const payload = {
      app: 'Number-Counter.com',
      exportedAt: new Date().toISOString(),
      counters,
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `number-counter-backup-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    setBackupStatus(t('backupDownloaded'))
    setTimeout(() => setBackupStatus(''), 2500)
  }

  const handleImportFile = (e) => {
    const file = e.target.files?.[0]
    if (!file || !onImportCounters) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''))
        const list = Array.isArray(parsed) ? parsed : parsed?.counters
        if (Array.isArray(list) && list.length > 0) {
          onImportCounters(list)
          setBackupStatus(`${list.length} ${t('backupRestoredSuffix')}`)
        } else {
          setBackupStatus(t('backupInvalid'))
        }
      } catch {
        setBackupStatus(t('backupReadError'))
      }
      setTimeout(() => setBackupStatus(''), 3000)
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <>
      <div className="animate-backdrop-in fixed inset-0 bg-slate-900/35 dark:bg-black/65 backdrop-blur-sm z-40" onClick={onClose} />
      <aside className="animate-drawer-in-start fixed start-0 top-0 h-full w-full sm:w-80 max-w-sm bg-white dark:bg-[#111113] border-e border-[#E2E8F0] dark:border-zinc-800 z-50 flex flex-col overscroll-contain shadow-2xl">
        <div className="p-4 sm:p-5 border-b border-[#E2E8F0] dark:border-zinc-800 shrink-0">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
              {t('counters')} ({counters.length})
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 transition-colors touch-manipulation w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800"
              aria-label={t('close')}
            >
              ✕
            </button>
          </div>

          <div className="relative mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchCountersPlaceholder')}
              className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 min-h-[42px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 end-0 w-10 flex items-center justify-center text-slate-400 hover:text-slate-800 dark:hover:text-zinc-200 text-sm"
                aria-label={t('clearSearchAria')}
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onCreateClick}
            className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all active:scale-[0.99] text-sm font-semibold shadow-sm touch-manipulation min-h-[42px]"
          >
            {t('newCounterBtn')}
          </button>
          {canReorder && counters.length > 1 && (
            <p className="text-[11px] text-slate-500 dark:text-zinc-400 mt-2">
              {t('reorderTip')}
            </p>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredCounters.length === 0 ? (
            <div className="text-center py-10 text-slate-500 dark:text-zinc-400 text-sm">{t('noCountersMatch')}</div>
          ) : (
            filteredCounters.map((counter, idx) => (
              <div
                key={counter.id}
                draggable={canReorder}
                onDragStart={() => setDragIndex(idx)}
                onDragOver={(e) => {
                  if (canReorder) e.preventDefault()
                }}
                onDrop={() => {
                  if (canReorder && dragIndex !== null && dragIndex !== idx) {
                    onReorderCounters(dragIndex, idx)
                  }
                  setDragIndex(null)
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`p-3.5 rounded-xl cursor-pointer transition-all border ${
                  selectedCounterId === counter.id
                    ? 'bg-blue-50/80 dark:bg-blue-500/15 border-blue-300 dark:border-blue-500/40 shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900/70 hover:bg-slate-100/80 dark:hover:bg-zinc-800/80 border-[#E2E8F0] dark:border-zinc-800'
                } ${dragIndex === idx ? 'opacity-50' : ''}`}
                onClick={() => {
                  onSelectCounter(counter.id)
                  onClose()
                }}
              >
                <div className="flex justify-between items-center gap-2">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 ring-2 ring-white dark:ring-zinc-900 shadow-sm"
                      style={{ backgroundColor: counter.settings?.accentColor || '#2563eb' }}
                    />
                    <div className="min-w-0">
                      <div className="text-slate-900 dark:text-zinc-100 font-semibold text-sm truncate">
                        {localizeCounterName(counter.name, lang)}
                      </div>
                      <div className="text-slate-500 dark:text-zinc-400 text-xs tabular-nums">
                        {t('countLabel')}: <span className="text-slate-800 dark:text-zinc-200 font-semibold">{formatNumber(counter.value)}</span>
                        {counter.settings?.step && counter.settings.step !== 1
                          ? ` · ${t('step')} ${counter.settings.step}`
                          : ''}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-0.5 shrink-0">
                    {canReorder && counters.length > 1 && (
                      <>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={(e) => {
                            e.stopPropagation()
                            onReorderCounters(idx, idx - 1)
                          }}
                          className="text-slate-400 hover:text-slate-800 dark:hover:text-zinc-100 disabled:opacity-25 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-zinc-800 text-xs"
                          aria-label={t('moveUpAria')}
                        >
                          ▲
                        </button>
                        <button
                          type="button"
                          disabled={idx === counters.length - 1}
                          onClick={(e) => {
                            e.stopPropagation()
                            onReorderCounters(idx, idx + 1)
                          }}
                          className="text-slate-400 hover:text-slate-800 dark:hover:text-zinc-100 disabled:opacity-25 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-zinc-800 text-xs"
                          aria-label={t('moveDownAria')}
                        >
                          ▼
                        </button>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onRenameCounter(counter.id)
                      }}
                      className="text-slate-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-zinc-800"
                      aria-label={t('renameCounter')}
                      title={t('renameLabel')}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDuplicateCounter(counter.id)
                      }}
                      className="text-slate-500 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-zinc-800"
                      aria-label={t('duplicateLabel')}
                      title={t('duplicateLabel')}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>

                    {counters.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteCounter(counter.id)
                        }}
                        className="text-slate-500 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white dark:hover:bg-zinc-800"
                        aria-label={t('deleteLabel')}
                        title={t('deleteLabel')}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* JSON Backup & Restore Footer */}
        <div className="p-3.5 border-t border-[#E2E8F0] dark:border-zinc-800 bg-[#F8FAFC] dark:bg-zinc-950/60 shrink-0 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 transition-colors"
            >
              {t('backupJson')}
            </button>
            {onImportCounters && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 transition-colors"
                >
                  {t('restoreJson')}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImportFile}
                  className="hidden"
                />
              </>
            )}
          </div>
          {backupStatus && (
            <p className="text-[11px] font-semibold text-center text-emerald-600 dark:text-emerald-400">
              {backupStatus}
            </p>
          )}
        </div>
      </aside>
    </>
  )
}

export default CounterList
