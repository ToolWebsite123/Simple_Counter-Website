import { useState, useEffect, useRef, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import CountdownContent from '../components/CountdownContent'
import LocalizedCountdownContent from '../components/LocalizedCountdownContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime, triggerVibration } from '../utils/sound'
import { useWakeLock } from '../hooks/useWakeLock'

const STORAGE_KEY = 'countdown_timer_v1'

const PRESETS = [
  { key: 'cdPreset1m', sec: 60 },
  { key: 'cdPreset3m', sec: 180 },
  { key: 'cdPreset5m', sec: 300 },
  { key: 'cdPreset10m', sec: 600 },
  { key: 'cdPreset15m', sec: 900 },
  { key: 'cdPreset25m', sec: 1500 },
  { key: 'cdPreset45m', sec: 2700 },
]

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds))
  const hrs = Math.floor(s / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export default function CountdownTimerPage({ routeId = 'countdown-timer' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['countdown-timer']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <CountdownTimerInner />
    </ToolPageLayout>
  )
}

function CountdownTimerInner() {
  const { lang, t } = useI18n()
  const [initialSeconds, setInitialSeconds] = useState(300)
  const [remainingSeconds, setRemainingSeconds] = useState(300)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [customHr, setCustomHr] = useState('0')
  const [customMin, setCustomMin] = useState('5')
  const [customSec, setCustomSec] = useState('0')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  const endTimeRef = useRef(0)
  const containerRef = useRef(null)
  const wakeLock = useWakeLock()

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved && typeof saved === 'object') {
        if (typeof saved.initialSeconds === 'number' && saved.initialSeconds >= 1) {
          const safe = Math.floor(saved.initialSeconds)
          setInitialSeconds(safe)
          setRemainingSeconds(safe)
          setCustomHr(String(Math.floor(safe / 3600)))
          setCustomMin(String(Math.floor((safe % 3600) / 60)))
          setCustomSec(String(safe % 60))
        }
        if (typeof saved.soundOn === 'boolean') setSoundOn(saved.soundOn)
      }
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ initialSeconds, soundOn }))
    } catch {
      // ignore
    }
  }, [hydrated, initialSeconds, soundOn])

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      const rem = Math.max(0, (endTimeRef.current - Date.now()) / 1000)
      setRemainingSeconds(rem)
      if (rem <= 0) {
        clearInterval(id)
        setRunning(false)
        setFinished(true)
        if (soundOn) playTargetChime()
        triggerVibration([80, 100, 140])
      }
    }, 100)
    return () => clearInterval(id)
  }, [running, soundOn])

  const applyDuration = useCallback((sec) => {
    const safe = Math.max(1, Math.floor(sec))
    setRunning(false)
    setFinished(false)
    setInitialSeconds(safe)
    setRemainingSeconds(safe)
    setCustomHr(String(Math.floor(safe / 3600)))
    setCustomMin(String(Math.floor((safe % 3600) / 60)))
    setCustomSec(String(safe % 60))
  }, [])

  const handleToggle = useCallback(() => {
    if (running) {
      setRunning(false)
    } else {
      const startFrom = remainingSeconds <= 0 ? initialSeconds : remainingSeconds
      setFinished(false)
      endTimeRef.current = Date.now() + startFrom * 1000
      setRunning(true)
    }
  }, [running, remainingSeconds, initialSeconds])

  const handleAddMinute = () => {
    setFinished(false)
    setInitialSeconds((prev) => prev + 60)
    setRemainingSeconds((prev) => prev + 60)
    if (running) {
      endTimeRef.current += 60 * 1000
    }
    if (soundOn) playClickSound('up')
  }

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen()
      } else if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        setIsFullscreen((v) => !v)
      }
    } catch {
      setIsFullscreen((v) => !v)
    }
  }, [])

  // Keyboard shortcuts: Space = Start/Pause, R = Reset, F = Fullscreen
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        handleToggle()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        applyDuration(initialSeconds)
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFullscreen()
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleToggle, applyDuration, initialSeconds, toggleFullscreen, isFullscreen])

  const progress = initialSeconds > 0 ? Math.min(1, remainingSeconds / initialSeconds) : 0
  const r = 104
  const circ = 2 * Math.PI * r

  return (
    <>
      <div
        ref={containerRef}
        className={`rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm ${
          finished ? 'ring-2 ring-emerald-500 animate-target-flash' : ''
        } ${
          isFullscreen
            ? 'fixed inset-0 z-50 rounded-none border-0 p-6 sm:p-10 flex flex-col justify-between overflow-y-auto'
            : 'p-5 sm:p-7 space-y-6'
        }`}
      >
        {/* Quick Presets + Utility Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={() => applyDuration(p.sec)}
                className={`h-9 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                  initialSeconds === p.sec
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {t(p.key)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            >
              {soundOn ? t('cdAlarmOn') : t('cdMuted')}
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
                title={t('cdWakeTitle')}
              >
                ☀ {wakeLock.active ? t('cdAwake') : t('cdWake')}
              </button>
            )}
            <button
              type="button"
              onClick={toggleFullscreen}
              className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 flex items-center justify-center text-slate-700 dark:text-zinc-200"
              title={t('cdFullscreenTitle')}
              aria-label={t('cdFullscreenAria')}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {isFullscreen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9L4 4m0 0v4m0-4h4m6 0h4m0 0v4m0-4l-5 5M4 20l5-5m-5 5v-4m0 4h4m12 0l-5-5m5 5v-4m0 4h-4" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Circular Progress Ring */}
        <div className="flex flex-col items-center justify-center py-1">
          <div className={`relative flex items-center justify-center ${isFullscreen ? 'w-72 h-72 sm:w-80 sm:h-80' : 'w-60 h-60 sm:w-72 sm:h-72'}`}>
            <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240">
              <circle cx="120" cy="120" r={r} fill="none" className="stroke-slate-200/80 dark:stroke-zinc-800" strokeWidth="10" />
              <circle
                cx="120"
                cy="120"
                r={r}
                fill="none"
                stroke={finished ? '#10b981' : '#2563eb'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - progress)}
                className="transition-all duration-150"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span dir="ltr" className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">
                {formatClock(remainingSeconds)}
              </span>
              {finished && <span className="text-sm text-emerald-600 dark:text-emerald-400 font-bold mt-2">{t('cdTimesUp')}</span>}
            </div>
          </div>
        </div>

        {/* Controls + Live +1m Button */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleToggle}
              className={`min-h-[46px] px-8 py-3 rounded-xl text-sm sm:text-base font-semibold text-white shadow-sm active:scale-95 transition-all ${
                running ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {running ? t('cdPause') : t('cdStartTimer')}
            </button>
            <button
              type="button"
              onClick={handleAddMinute}
              className="min-h-[46px] px-4 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-blue-500/15 border border-[#E2E8F0] dark:border-zinc-800 hover:border-blue-300 text-blue-600 dark:text-blue-400 text-sm font-semibold active:scale-95 transition-all"
              title={t('cdAddMinTitle')}
            >
              {t('cdAddMin')}
            </button>
            <button
              type="button"
              onClick={() => applyDuration(initialSeconds)}
              className="min-h-[46px] px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 text-sm sm:text-base font-semibold active:scale-95 transition-all"
            >
              {t('cdReset')}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] text-slate-500 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">{t('spaceKey')}</kbd>
              {t('cdStartPauseHint')}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">R</kbd>
              {t('cdReset')}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">F</kbd>
              {t('cdFullscreenHint')}
            </span>
          </div>
        </div>

        {/* Custom Duration Form (Hours, Minutes, Seconds) */}
        {!isFullscreen && (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const total =
                (parseInt(customHr, 10) || 0) * 3600 +
                (parseInt(customMin, 10) || 0) * 60 +
                (parseInt(customSec, 10) || 0)
              applyDuration(total)
            }}
            className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#E2E8F0] dark:border-zinc-800 text-sm"
          >
            <label className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t('cdHrLabel')}</span>
              <input
                type="number"
                min="0"
                max="99"
                value={customHr}
                onChange={(e) => setCustomHr(e.target.value)}
                className="w-16 px-2.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-center"
              />
            </label>
            <label className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t('cdMinLabel')}</span>
              <input
                type="number"
                min="0"
                max="999"
                value={customMin}
                onChange={(e) => setCustomMin(e.target.value)}
                className="w-20 px-2.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-center"
              />
            </label>
            <label className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 font-medium">
              <span>{t('cdSecLabel')}</span>
              <input
                type="number"
                min="0"
                max="59"
                value={customSec}
                onChange={(e) => setCustomSec(e.target.value)}
                className="w-16 px-2.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-center"
              />
            </label>
            <button
              type="submit"
              className="h-10 px-4 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-semibold text-xs sm:text-sm"
            >
              {t('cdSetCustom')}
            </button>
          </form>
        )}
      </div>

      {lang === 'en' ? <CountdownContent /> : <LocalizedCountdownContent lang={lang} />}
    </>
  )
}
