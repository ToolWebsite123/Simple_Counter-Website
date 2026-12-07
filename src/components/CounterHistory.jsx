import { useMemo, useEffect, useState } from 'react'
import { exportHistoryCSV, exportHistoryExcel, exportHistoryPDF } from '../utils/exportUtils'
import { trackEvent } from '../utils/analytics'
import { getLocalDateKey, getLocalDateKeyOffset } from '../utils/helpers'
import { useI18n } from '../i18n/I18nContext'
import { NUMBER_LOCALES, localizeCounterName } from '../i18n/translations'

function CounterHistory({ counter, onClose, onClearHistory }) {
  const { lang, t, formatNumber } = useI18n()
  const [chartRange, setChartRange] = useState('7d') // '7d' | '4w'
  const [logFilter, setLogFilter] = useState('all')

  const logFilters = [
    { id: 'all', label: t('filterAll') },
    { id: 'increment', label: t('filterAdd') },
    { id: 'decrement', label: t('filterSub') },
    { id: 'checkpoint', label: t('filterPins') },
    { id: 'reset', label: t('reset') },
  ]

  const stats = useMemo(() => {
    const history = counter.history || []
    if (history.length === 0) {
      return {
        totalIncrements: 0,
        totalDecrements: 0,
        totalResets: 0,
        totalCheckpoints: 0,
        peakValue: counter.value,
        netDelta: 0,
        lastResetTime: null,
        cpm: '0.0',
      }
    }

    const increments = history.filter((h) => h.action === 'increment').length
    const decrements = history.filter((h) => h.action === 'decrement').length
    const checkpoints = history.filter((h) => h.action === 'checkpoint').length
    const resets = history.filter((h) => h.action === 'reset')
    const lastReset = resets.length > 0 ? resets[resets.length - 1] : null
    const peakValue = history.reduce((m, h) => Math.max(m, Number(h.newValue) || 0), counter.value)
    const netDelta = history.reduce((sum, h) => {
      if (h.action === 'increment' || h.action === 'decrement') {
        return sum + ((Number(h.newValue) || 0) - (Number(h.oldValue) || 0))
      }
      return sum
    }, 0)

    const countActions = history.filter((h) => h.action === 'increment' || h.action === 'decrement')
    let cpm = 0
    if (countActions.length >= 2) {
      const firstTs = new Date(countActions[0].timestamp).getTime()
      const lastTs = new Date(countActions[countActions.length - 1].timestamp).getTime()
      const spanMin = Math.max((lastTs - firstTs) / 60000, 1 / 60)
      cpm = countActions.length / spanMin
    } else if (countActions.length === 1) {
      cpm = 1
    }

    return {
      totalIncrements: increments,
      totalDecrements: decrements,
      totalResets: resets.length,
      totalCheckpoints: checkpoints,
      peakValue,
      netDelta,
      lastResetTime: lastReset ? lastReset.timestamp : null,
      cpm: cpm.toFixed(1),
    }
  }, [counter.history, counter.value])

  // 24-Hour Peak Activity Heatmap
  const hourlyHeatmap = useMemo(() => {
    const hours = Array.from({ length: 24 }, (_, h) => ({ hour: h, count: 0 }))
    const history = (counter.history || []).filter(
      (h) => h.action === 'increment' || h.action === 'decrement'
    )
    history.forEach((h) => {
      const hr = new Date(h.timestamp).getHours()
      if (hr >= 0 && hr < 24) hours[hr].count += 1
    })
    const maxHour = Math.max(1, ...hours.map((x) => x.count))
    return { hours, maxHour, hasData: history.length > 0 }
  }, [counter.history])

  const chartBuckets = useMemo(() => {
    const history = (counter.history || []).filter(
      (h) => h.action === 'increment' || h.action === 'decrement'
    )
    const now = new Date()

    if (chartRange === '7d') {
      const days = []
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now)
        d.setHours(0, 0, 0, 0)
        d.setDate(d.getDate() - i)
        const key = getLocalDateKeyOffset(i, now)
        const label = d.toLocaleDateString(NUMBER_LOCALES[lang] || undefined, { weekday: 'short' })
        days.push({ key, label, count: 0 })
      }
      history.forEach((h) => {
        const key = getLocalDateKey(h.timestamp)
        const bucket = days.find((b) => b.key === key)
        if (bucket) bucket.count += 1
      })
      return days
    }

    const weeks = []
    for (let w = 3; w >= 0; w--) {
      const start = new Date(now)
      start.setHours(0, 0, 0, 0)
      start.setDate(start.getDate() - (w + 1) * 7 + 1)
      const end = new Date(start)
      end.setDate(start.getDate() + 7)
      weeks.push({
        label: w === 0 ? t('thisWeek') : `${w}${t('weeksAgoSuffix')}`,
        startMs: start.getTime(),
        endMs: end.getTime(),
        count: 0,
      })
    }
    history.forEach((h) => {
      const ts = new Date(h.timestamp).getTime()
      const bucket = weeks.find((b) => ts >= b.startMs && ts < b.endMs)
      if (bucket) bucket.count += 1
    })
    return weeks
  }, [counter.history, chartRange, lang, t])

  const maxBucket = Math.max(1, ...chartBuckets.map((b) => b.count))

  const formatTimeAgo = (timestamp) => {
    const date = new Date(timestamp)
    const diffMs = Date.now() - date.getTime()
    const diffSecs = Math.floor(diffMs / 1000)
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    if (diffSecs < 30) return t('justNow')
    if (diffMins < 1) return `${diffSecs}${t('secsAgoSuffix')}`
    if (diffMins < 60) return `${diffMins}${t('minsAgoSuffix')}`
    if (diffHours < 24) return `${diffHours}${t('hoursAgoSuffix')}`
    return date.toLocaleString(NUMBER_LOCALES[lang] || undefined)
  }

  const filteredHistory = useMemo(() => {
    const reversed = counter.history ? [...counter.history].reverse() : []
    const subset = logFilter === 'all' ? reversed : reversed.filter((entry) => entry.action === logFilter)
    return subset.slice(0, 60)
  }, [counter.history, logFilter])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div
      className="animate-backdrop-in fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6 overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="animate-modal-in bg-white dark:bg-[#111113] rounded-2xl border border-[#E2E8F0] dark:border-zinc-800 p-5 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-5">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
              {t('analyticsHistory')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              {localizeCounterName(counter.name, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors"
            aria-label={t('close')}
          >
            ✕
          </button>
        </div>

        {/* Export Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              exportHistoryCSV(counter, stats, { lang })
              trackEvent('export', { format: 'csv' })
            }}
            className="h-9 px-3.5 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 text-xs font-semibold border border-[#E2E8F0] dark:border-zinc-800 transition-colors"
          >
            ↓ CSV
          </button>
          <button
            type="button"
            onClick={() => {
              exportHistoryExcel(counter, stats, { lang })
              trackEvent('export', { format: 'excel' })
            }}
            className="h-9 px-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-500/30 transition-colors"
          >
            ↓ Excel (.xls)
          </button>
          <button
            type="button"
            onClick={() => {
              exportHistoryPDF(counter, stats, { lang })
              trackEvent('export', { format: 'pdf' })
            }}
            className="h-9 px-3.5 rounded-lg bg-blue-50 dark:bg-blue-500/15 hover:bg-blue-100 dark:hover:bg-blue-500/25 text-blue-700 dark:text-blue-300 text-xs font-semibold border border-blue-200 dark:border-blue-500/30 transition-colors"
          >
            {t('pdfReportBtn')}
          </button>
          {onClearHistory && (counter.history || []).length > 0 && (
            <button
              type="button"
              onClick={() => onClearHistory(counter.id)}
              className="ms-auto h-9 px-3 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-xs font-semibold transition-colors"
            >
              {t('clearLog')}
            </button>
          )}
        </div>

        {/* 6-Card Pro Telemetry Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statIncrements')}</div>
            <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">{formatNumber(stats.totalIncrements)}</div>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statDecrements')}</div>
            <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 tabular-nums mt-0.5">{formatNumber(stats.totalDecrements)}</div>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statPeakValue')}</div>
            <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums mt-0.5">{formatNumber(stats.peakValue)}</div>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statNetChange')}</div>
            <div className="text-xl font-extrabold text-slate-900 dark:text-zinc-100 tabular-nums mt-0.5">
              {stats.netDelta > 0 ? `+${formatNumber(stats.netDelta)}` : formatNumber(stats.netDelta)}
            </div>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statPaceCpm')}</div>
            <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 tabular-nums mt-0.5">{stats.cpm}</div>
          </div>
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-3.5 border border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-slate-500 dark:text-zinc-400 text-[11px] font-medium">{t('statPinsResets')}</div>
            <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
              {stats.totalCheckpoints} / {stats.totalResets}
            </div>
          </div>
        </div>

        {/* 24-Hour Activity Heatmap */}
        <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-4 border border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('heatmapTitle')}
            </h3>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">00:00 → 23:00</span>
          </div>
          <div className="grid grid-cols-12 sm:grid-cols-[repeat(24,minmax(0,1fr))] gap-1">
            {hourlyHeatmap.hours.map((item) => {
              const ratio = hourlyHeatmap.hasData ? item.count / hourlyHeatmap.maxHour : 0
              const bgClass =
                item.count === 0
                  ? 'bg-slate-200/70 dark:bg-zinc-800'
                  : ratio > 0.75
                  ? 'bg-blue-600'
                  : ratio > 0.45
                  ? 'bg-blue-500'
                  : ratio > 0.2
                  ? 'bg-blue-400'
                  : 'bg-blue-300 dark:bg-blue-500/40'
              return (
                <div
                  key={item.hour}
                  title={`${String(item.hour).padStart(2, '0')}:00: ${item.count} ${t('heatmapCountsSuffix')}`}
                  className="flex flex-col items-center gap-1"
                >
                  <div className={`w-full h-5 rounded ${bgClass} transition-colors`} />
                  {item.hour % 4 === 0 && (
                    <span className="text-[9px] text-slate-500 dark:text-zinc-400 tabular-nums">
                      {item.hour}:00
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Activity Bar Chart */}
        <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-4 border border-[#E2E8F0] dark:border-zinc-800">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{t('activityTrendTitle')}</h3>
            <div className="flex gap-1 bg-slate-200/70 dark:bg-zinc-800 p-0.5 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setChartRange('7d')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  chartRange === '7d'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-zinc-400'
                }`}
              >
                {t('daily7d')}
              </button>
              <button
                type="button"
                onClick={() => setChartRange('4w')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  chartRange === '4w'
                    ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-blue-300 shadow-sm'
                    : 'text-slate-600 dark:text-zinc-400'
                }`}
              >
                {t('weekly4w')}
              </button>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 h-28 pt-3">
            {chartBuckets.map((b, i) => {
              const pct = Math.max(4, Math.round((b.count / maxBucket) * 100))
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 tabular-nums">{b.count}</span>
                  <div className="w-full max-w-[36px] bg-slate-200/70 dark:bg-zinc-800 rounded-t-md overflow-hidden h-16 flex items-end">
                    <div
                      className="w-full bg-gradient-to-t from-blue-600 to-emerald-500 rounded-t-md transition-all duration-300"
                      style={{ height: `${b.count === 0 ? 4 : pct}%`, opacity: b.count === 0 ? 0.25 : 1 }}
                    />
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-zinc-400">{b.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Filterable Activity Feed */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
              {t('activityLog')} ({filteredHistory.length})
            </h3>
            <div className="flex flex-wrap gap-1">
              {logFilters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setLogFilter(f.id)}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold border transition-colors ${
                    logFilter === f.id
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredHistory.length === 0 ? (
            <div className="text-center py-8 text-slate-500 dark:text-zinc-400 text-sm bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
              {t('noMatchingActivity')}
            </div>
          ) : (
            <div className="space-y-1.5 max-h-56 overflow-y-auto pe-1">
              {filteredHistory.map((entry) => {
                const delta = entry.newValue - entry.oldValue
                const isCheckpoint = entry.action === 'checkpoint'
                const badgeColor =
                  isCheckpoint
                    ? 'text-blue-600 dark:text-blue-400'
                    : entry.action === 'increment'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : entry.action === 'decrement'
                    ? 'text-rose-600 dark:text-rose-400'
                    : entry.action === 'reset'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-indigo-600 dark:text-indigo-400'
                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl px-3.5 py-2 border flex items-center justify-between gap-3 text-sm ${
                      isCheckpoint
                        ? 'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30'
                        : 'bg-[#F8FAFC] dark:bg-zinc-900/70 border-[#E2E8F0] dark:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`font-semibold tabular-nums w-16 shrink-0 text-xs ${badgeColor}`}>
                        {isCheckpoint
                          ? `📌 ${t('pinCheckpoint')}`
                          : entry.action === 'reset'
                          ? t('reset')
                          : entry.action === 'undo'
                          ? t('undo')
                          : entry.action === 'redo'
                          ? t('redo')
                          : delta > 0
                          ? `+${formatNumber(delta)}`
                          : `${formatNumber(delta)}`}
                      </span>
                      <span className="text-slate-600 dark:text-zinc-400 tabular-nums truncate text-xs sm:text-sm">
                        {isCheckpoint ? (
                          <>
                            <strong className="text-slate-900 dark:text-zinc-100">
                              {!entry.note || entry.note === 'Checkpoint' ? t('checkpointLabel') : entry.note}
                            </strong>
                            {' · '}{t('atValueLabel')}{' '}
                            <strong className="text-blue-600 dark:text-blue-400">{formatNumber(entry.newValue)}</strong>
                          </>
                        ) : (
                          <>
                            {formatNumber(entry.oldValue)} → <strong className="text-slate-900 dark:text-zinc-100">{formatNumber(entry.newValue)}</strong>
                          </>
                        )}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 dark:text-zinc-500 whitespace-nowrap">
                      {formatTimeAgo(entry.timestamp)}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CounterHistory
