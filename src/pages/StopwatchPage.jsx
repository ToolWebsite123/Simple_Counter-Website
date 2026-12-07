import { useState, useEffect, useRef, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import StopwatchContent from '../components/StopwatchContent'
import LocalizedStopwatchContent from '../components/LocalizedStopwatchContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound } from '../utils/sound'
import { useWakeLock } from '../hooks/useWakeLock'

const STORAGE_KEY = 'stopwatch_state_v1'

function formatMs(ms) {
  const mins = Math.floor(ms / 60000)
  const secs = Math.floor((ms % 60000) / 1000)
  const centis = Math.floor((ms % 1000) / 10)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(centis).padStart(2, '0')}`
}

export default function StopwatchPage({ routeId = 'stopwatch' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID.stopwatch
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <StopwatchInner />
    </ToolPageLayout>
  )
}

function StopwatchInner() {
  const { lang, t } = useI18n()
  const [elapsedMs, setElapsedMs] = useState(0)
  const [running, setRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const [soundOn, setSoundOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  const startOffsetRef = useRef(0)
  const runningRef = useRef(false)
  const elapsedRef = useRef(0)
  const soundOnRef = useRef(true)

  runningRef.current = running
  elapsedRef.current = elapsedMs
  soundOnRef.current = soundOn

  const wakeLock = useWakeLock()

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved && typeof saved === 'object') {
        if (typeof saved.elapsedMs === 'number' && saved.elapsedMs >= 0) {
          setElapsedMs(saved.elapsedMs)
          elapsedRef.current = saved.elapsedMs
        }
        if (Array.isArray(saved.laps)) setLaps(saved.laps)
        if (typeof saved.soundOn === 'boolean') setSoundOn(saved.soundOn)
      }
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated || running) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ elapsedMs, laps, soundOn }))
    } catch {
      // ignore
    }
  }, [hydrated, running, elapsedMs, laps, soundOn])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const next = Date.now() - startOffsetRef.current
      elapsedRef.current = next
      setElapsedMs(next)
    }, 25)
    return () => clearInterval(id)
  }, [running])

  const handleToggle = useCallback(() => {
    if (runningRef.current) {
      setRunning(false)
    } else {
      startOffsetRef.current = Date.now() - elapsedRef.current
      setRunning(true)
      if (soundOnRef.current) playClickSound('up')
    }
  }, [])

  const handleLap = useCallback(() => {
    if (!runningRef.current && elapsedRef.current === 0) return
    const nowElapsed = elapsedRef.current
    setLaps((prev) => {
      const prevTotal = prev.length > 0 ? prev[0].totalMs : 0
      const splitMs = Math.max(0, nowElapsed - prevTotal)
      return [{ id: prev.length + 1, splitMs, totalMs: nowElapsed }, ...prev]
    })
    if (soundOnRef.current) playClickSound('up')
  }, [])

  const handleReset = useCallback(() => {
    setRunning(false)
    elapsedRef.current = 0
    setElapsedMs(0)
    setLaps([])
    if (soundOnRef.current) playClickSound('reset')
  }, [])

  // Keyboard shortcuts: Space = Start/Stop, L = Lap, R = Reset
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        handleToggle()
      } else if (e.key.toLowerCase() === 'l' && running) {
        e.preventDefault()
        handleLap()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        handleReset()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleToggle, handleLap, handleReset, running])

  const exportLapsCsv = () => {
    const lines = [
      'Lap,Split Time,Total Time',
      ...[...laps].reverse().map((l) => `${l.id},${formatMs(l.splitMs)},${formatMs(l.totalMs)}`),
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `stopwatch_laps_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const splits = laps.map((l) => l.splitMs)
  const fastest = splits.length >= 2 ? Math.min(...splits) : null
  const slowest = splits.length >= 2 ? Math.max(...splits) : null
  const hasDistinctExtremes = fastest !== null && slowest !== null && fastest !== slowest
  const averageSplit = splits.length >= 2 ? Math.round(splits.reduce((a, b) => a + b, 0) / splits.length) : null

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-7 space-y-6">
        {/* Top Utility Toggles */}
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            aria-label={t('swToggleSound')}
          >
            {soundOn ? t('swSoundOn') : t('swMuted')}
          </button>
          {wakeLock.supported && (
            <button
              type="button"
              onClick={wakeLock.toggle}
              className={`h-9 px-3 rounded-lg border text-xs font-semibold ${
                wakeLock.active
                  ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
              }`}
            >
              ☀ {wakeLock.active ? t('swAwake') : t('swKeepAwake')}
            </button>
          )}
        </div>

        {/* Main Time Display Stage */}
        <div dir="ltr" className="rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border border-[#E2E8F0] dark:border-zinc-800 py-8 px-4 text-center">
          <div className="text-6xl sm:text-8xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums tracking-tight leading-none">
            {formatMs(elapsedMs)}
          </div>
        </div>

        {/* Controls + Shortcut Hints */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              className={`min-h-[46px] px-8 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-sm active:scale-95 transition-all ${
                running ? 'bg-rose-600 hover:bg-rose-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {running ? t('swStop') : elapsedMs > 0 ? t('swResume') : t('swStart')}
            </button>
            <button
              type="button"
              onClick={handleLap}
              disabled={!running}
              className="min-h-[46px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-35 text-white text-sm sm:text-base font-semibold shadow-sm active:scale-95 transition-all"
            >
              {t('swLapBtn')}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[46px] px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 text-sm sm:text-base font-semibold active:scale-95 transition-all"
            >
              {t('swReset')}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">{t('spaceKey')}</kbd>
              {t('swStartStopHint')}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">L</kbd>
              {t('swLapHint')}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">R</kbd>
              {t('swReset')}
            </span>
          </div>
        </div>

        {/* Lap Summary Stats & Splits Table */}
        {laps.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-4">
            {averageSplit !== null && (
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">{t('swFastestLap')}</div>
                  <div dir="ltr" className="text-base sm:text-lg font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                    {formatMs(fastest)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">{t('swAverageLap')}</div>
                  <div dir="ltr" className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-zinc-100 tabular-nums mt-0.5">
                    {formatMs(averageSplit)}
                  </div>
                </div>
                <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">{t('swSlowestLap')}</div>
                  <div dir="ltr" className="text-base sm:text-lg font-extrabold text-rose-600 dark:text-rose-400 tabular-nums mt-0.5">
                    {formatMs(slowest)}
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{t('swLapsHeading').replace('{n}', laps.length)}</h2>
              <button
                type="button"
                onClick={exportLapsCsv}
                className="h-9 px-3.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              >
                {t('swExportCsv')}
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-1.5">
              {laps.map((lap) => (
                <div
                  key={lap.id}
                  className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 text-sm tabular-nums"
                >
                  <span className="text-slate-600 dark:text-zinc-300 font-semibold">
                    {t('swLapRow').replace('{n}', lap.id)}
                    {hasDistinctExtremes && fastest === lap.splitMs && (
                      <span className="ms-2 px-2 py-0.5 rounded-full text-[11px] bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
                        {t('swFastestBadge')}
                      </span>
                    )}
                    {hasDistinctExtremes && slowest === lap.splitMs && (
                      <span className="ms-2 px-2 py-0.5 rounded-full text-[11px] bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30">
                        {t('swSlowestBadge')}
                      </span>
                    )}
                  </span>
                  <div dir="ltr" className="flex items-center gap-6">
                    <span className="text-slate-500 dark:text-zinc-400">+{formatMs(lap.splitMs)}</span>
                    <span className="text-slate-900 dark:text-zinc-100 font-bold">{formatMs(lap.totalMs)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lang === 'en' ? <StopwatchContent /> : <LocalizedStopwatchContent lang={lang} />}
    </>
  )
}
