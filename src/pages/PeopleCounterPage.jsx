import { useState, useEffect, useCallback, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import PeopleContent from '../components/PeopleContent'
import LocalizedPeopleContent from '../components/LocalizedPeopleContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime, triggerVibration } from '../utils/sound'
import { useWakeLock } from '../hooks/useWakeLock'

const STORAGE_KEY = 'people_counter_v1'

export default function PeopleCounterPage({ routeId = 'people-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['people-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <PeopleCounterInner />
    </ToolPageLayout>
  )
}

function PeopleCounterInner() {
  const { lang, t } = useI18n()
  const [occupancy, setOccupancy] = useState(0)
  const [capacity, setCapacity] = useState(100)
  const [totalIn, setTotalIn] = useState(0)
  const [totalOut, setTotalOut] = useState(0)
  const [peak, setPeak] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  const occupancyRef = useRef(0)
  occupancyRef.current = occupancy
  const wakeLock = useWakeLock()

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved) {
        const occ = saved.occupancy || 0
        setOccupancy(occ)
        occupancyRef.current = occ
        setCapacity(saved.capacity || 100)
        setTotalIn(saved.totalIn || 0)
        setTotalOut(saved.totalOut || 0)
        setPeak(saved.peak || 0)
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
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ occupancy, capacity, totalIn, totalOut, peak, soundOn })
      )
    } catch {
      // ignore
    }
  }, [hydrated, occupancy, capacity, totalIn, totalOut, peak, soundOn])

  const handleIn = useCallback(() => {
    const next = occupancyRef.current + 1
    occupancyRef.current = next
    setOccupancy(next)
    setTotalIn((n) => n + 1)
    setPeak((p) => Math.max(p, next))

    if (capacity > 0 && next >= capacity) {
      if (soundOn) playTargetChime()
      triggerVibration([50, 60, 100])
    } else {
      if (soundOn) playClickSound('up')
      triggerVibration(14)
    }
  }, [capacity, soundOn])

  const handleOut = useCallback(() => {
    if (occupancyRef.current <= 0) return
    const next = occupancyRef.current - 1
    occupancyRef.current = next
    setOccupancy(next)
    setTotalOut((n) => n + 1)
    if (soundOn) playClickSound('down')
    triggerVibration(10)
  }, [soundOn])

  const handleReset = () => {
    if (!window.confirm(t('pcResetConfirm'))) return
    occupancyRef.current = 0
    setOccupancy(0)
    setTotalIn(0)
    setTotalOut(0)
    setPeak(0)
    if (soundOn) playClickSound('reset')
  }

  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === '+') {
        e.preventDefault()
        handleIn()
      } else if (e.key === 'ArrowDown' || e.key === '-') {
        e.preventDefault()
        handleOut()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleIn, handleOut])

  const pct = capacity > 0 ? Math.min(100, Math.round((occupancy / capacity) * 100)) : 0
  const isFull = capacity > 0 && occupancy >= capacity
  const isNearFull = capacity > 0 && occupancy >= capacity * 0.85 && !isFull
  const remaining = Math.max(0, capacity - occupancy)

  const remainingParts = t('pcSpotsRemaining', { pct }).split('{rem}')

  return (
    <>
      <div
        className={`rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-8 space-y-6 ${
          isFull ? 'ring-2 ring-rose-500 border-rose-300 dark:border-rose-500/60' : ''
        }`}
      >
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs sm:text-sm font-medium text-slate-600 dark:text-zinc-400">{t('pcMaxCapacity')}</label>
            <input
              type="number"
              min="1"
              value={capacity}
              onChange={(e) => setCapacity(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-24 px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-sm text-center focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-10 px-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              aria-label={t('swToggleSound')}
            >
              {soundOn ? t('swSoundOn') : t('swMuted')}
            </button>
            {wakeLock.supported && (
              <button
                type="button"
                onClick={wakeLock.toggle}
                className={`h-10 px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                  wakeLock.active
                    ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-500/40 text-amber-700 dark:text-amber-300'
                    : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                ☀ {wakeLock.active ? t('pcScreenAwake') : t('pcKeepAwake')}
              </button>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="h-10 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 text-xs font-semibold text-rose-600 dark:text-rose-400"
            >
              {t('pcReset')}
            </button>
          </div>
        </div>

        {/* Occupancy Display + Capacity Bar */}
        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border border-[#E2E8F0] dark:border-zinc-800 py-6 px-4 text-center space-y-3">
          <div
            className={`text-8xl sm:text-9xl font-extrabold tabular-nums leading-none transition-colors duration-200 ${
              isFull
                ? 'text-rose-600 dark:text-rose-400'
                : isNearFull
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-900 dark:text-zinc-50'
            }`}
          >
            <span key={occupancy} className={`inline-block ${occupancy > 0 ? 'animate-digit-up' : ''}`}>
              {occupancy.toLocaleString()}
            </span>
          </div>
          <div className="text-sm font-medium">
            {isFull ? (
              <span className="px-3.5 py-1.5 rounded-full bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-500/30 font-semibold">
                {t('pcAtCapacity', { occ: occupancy, cap: capacity })}
              </span>
            ) : (
              <span className="text-slate-500 dark:text-zinc-400">
                {remainingParts[0]}
                <strong className="text-slate-800 dark:text-zinc-100">{remaining}</strong>
                {remainingParts[1]}
              </span>
            )}
          </div>
          <div className="max-w-md mx-auto h-3 rounded-full bg-slate-200/80 dark:bg-zinc-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${isFull ? 'bg-rose-500' : isNearFull ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Big IN / OUT Door Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={handleOut}
            disabled={occupancy === 0}
            className="py-8 sm:py-10 rounded-2xl bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 active:scale-[0.98] border-2 border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 flex flex-col items-center justify-center gap-1 transition-all disabled:opacity-35 touch-manipulation"
          >
            <span dir="ltr" className="text-4xl sm:text-5xl font-extrabold">− 1</span>
            <span className="text-sm font-bold uppercase tracking-wider">{t('pcOutLabel')}</span>
          </button>

          <button
            type="button"
            onClick={handleIn}
            className="py-8 sm:py-10 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] border-2 border-emerald-600 text-white flex flex-col items-center justify-center gap-1 shadow-lg shadow-emerald-600/20 transition-all touch-manipulation"
          >
            <span dir="ltr" className="text-4xl sm:text-5xl font-extrabold">+ 1</span>
            <span className="text-sm font-bold uppercase tracking-wider">{t('pcInLabel')}</span>
          </button>
        </div>

        {/* Session Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('pcTotalEntered')}</div>
            <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">{totalIn}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('pcTotalExited')}</div>
            <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 tabular-nums mt-0.5">{totalOut}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('pcPeakOccupancy')}</div>
            <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">{peak}</div>
          </div>
        </div>
      </div>

      {lang === 'en' ? <PeopleContent /> : <LocalizedPeopleContent lang={lang} />}
    </>
  )
}
