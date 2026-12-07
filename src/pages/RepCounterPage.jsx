import { useState, useEffect, useCallback, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import RepContent from '../components/RepContent'
import LocalizedRepContent from '../components/LocalizedRepContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime, triggerVibration } from '../utils/sound'
import { fireConfetti } from '../utils/confetti'
import { useWakeLock } from '../hooks/useWakeLock'

const LOG_STORAGE_KEY = 'rep_counter_log_v1'
const STATE_STORAGE_KEY = 'rep_counter_state_v1'
const PRESET_KEYS = [
  'rcExPushups',
  'rcExPullups',
  'rcExSquats',
  'rcExSitups',
  'rcExBenchPress',
  'rcExBicepCurls',
]

export default function RepCounterPage({ routeId = 'rep-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['rep-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <RepCounterInner />
    </ToolPageLayout>
  )
}

function RepCounterInner() {
  const { lang, t } = useI18n()
  const exercisePresets = PRESET_KEYS.map((k) => t(k))
  const [exercise, setExercise] = useState(() => t('rcExPushups'))
  const [reps, setReps] = useState(0)
  const [targetReps, setTargetReps] = useState(12)
  const [completedSets, setCompletedSets] = useState(0)
  const [targetSets, setTargetSets] = useState(4)
  const [totalReps, setTotalReps] = useState(0)
  const [restSeconds, setRestSeconds] = useState(60)
  const [restLeft, setRestLeft] = useState(0)
  const [resting, setResting] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [sessionLog, setSessionLog] = useState([])
  const [hydrated, setHydrated] = useState(false)

  const repsRef = useRef(0)
  const completedSetsRef = useRef(0)
  const restLeftRef = useRef(0)
  const finishingRef = useRef(false)
  const soundOnRef = useRef(true)

  repsRef.current = reps
  completedSetsRef.current = completedSets
  restLeftRef.current = restLeft
  soundOnRef.current = soundOn

  const wakeLock = useWakeLock()

  useEffect(() => {
    try {
      const savedLog = JSON.parse(localStorage.getItem(LOG_STORAGE_KEY) || '[]')
      if (Array.isArray(savedLog)) setSessionLog(savedLog.slice(0, 30))

      const savedState = JSON.parse(localStorage.getItem(STATE_STORAGE_KEY) || 'null')
      if (savedState && typeof savedState === 'object') {
        if (typeof savedState.exercise === 'string' && savedState.exercise) setExercise(savedState.exercise)
        if (typeof savedState.reps === 'number') {
          setReps(savedState.reps)
          repsRef.current = savedState.reps
        }
        if (typeof savedState.targetReps === 'number' && savedState.targetReps >= 1) setTargetReps(savedState.targetReps)
        if (typeof savedState.completedSets === 'number') {
          setCompletedSets(savedState.completedSets)
          completedSetsRef.current = savedState.completedSets
        }
        if (typeof savedState.targetSets === 'number' && savedState.targetSets >= 1) setTargetSets(savedState.targetSets)
        if (typeof savedState.totalReps === 'number') setTotalReps(savedState.totalReps)
        if (typeof savedState.restSeconds === 'number' && savedState.restSeconds >= 0) setRestSeconds(savedState.restSeconds)
        if (typeof savedState.soundOn === 'boolean') setSoundOn(savedState.soundOn)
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
        STATE_STORAGE_KEY,
        JSON.stringify({
          exercise,
          reps,
          targetReps,
          completedSets,
          targetSets,
          totalReps,
          restSeconds,
          soundOn,
        })
      )
    } catch {
      // ignore
    }
  }, [hydrated, exercise, reps, targetReps, completedSets, targetSets, totalReps, restSeconds, soundOn])

  useEffect(() => {
    if (!resting) return
    const id = setInterval(() => {
      const next = restLeftRef.current - 1
      if (next <= 0) {
        restLeftRef.current = 0
        setRestLeft(0)
        setResting(false)
        if (soundOnRef.current) playTargetChime()
        triggerVibration([60, 80, 120])
      } else {
        restLeftRef.current = next
        setRestLeft(next)
      }
    }, 1000)
    return () => clearInterval(id)
  }, [resting])

  const finishSet = useCallback(
    (repsOverride) => {
      const loggedReps = typeof repsOverride === 'number' ? repsOverride : repsRef.current
      const nextSets = completedSetsRef.current + 1
      completedSetsRef.current = nextSets
      setCompletedSets(nextSets)
      if (nextSets === targetSets) {
        fireConfetti({ particleCount: 75 })
      }
      if (loggedReps > 0) {
        const entry = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          exercise,
          reps: loggedReps,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
        setSessionLog((prev) => {
          const next = [entry, ...prev].slice(0, 30)
          try {
            localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(next))
          } catch {
            // ignore
          }
          return next
        })
      }
      repsRef.current = 0
      setReps(0)
      finishingRef.current = false
      if (restSeconds > 0) {
        restLeftRef.current = restSeconds
        setRestLeft(restSeconds)
        setResting(true)
      }
      if (soundOnRef.current) playTargetChime()
      triggerVibration([40, 60, 80])
    },
    [exercise, targetSets, restSeconds]
  )

  const addRep = useCallback(() => {
    if (finishingRef.current) return
    if (resting) {
      setResting(false)
      restLeftRef.current = 0
      setRestLeft(0)
    }
    const next = repsRef.current + 1
    repsRef.current = next
    setReps(next)
    setTotalReps((tot) => tot + 1)

    if (targetReps > 0 && next >= targetReps) {
      finishingRef.current = true
      setTimeout(() => finishSet(next), 180)
      return
    }
    if (soundOnRef.current) playClickSound('up')
    triggerVibration(14)
  }, [resting, targetReps, finishSet])

  const resetAll = useCallback(() => {
    finishingRef.current = false
    repsRef.current = 0
    completedSetsRef.current = 0
    restLeftRef.current = 0
    setReps(0)
    setCompletedSets(0)
    setTotalReps(0)
    setResting(false)
    setRestLeft(0)
    if (soundOnRef.current) playClickSound('reset')
  }, [])

  // Keyboard shortcuts: Space = +1 Rep, S = Finish Set, R = Reset
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        addRep()
      } else if (e.key.toLowerCase() === 's') {
        e.preventDefault()
        finishSet()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        resetAll()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [addRep, finishSet, resetAll])

  const exportWorkoutCsv = () => {
    const lines = [
      t('rcCsvHeader'),
      ...[...sessionLog].reverse().map((l) => `"${l.exercise.replace(/"/g, '""')}",${l.reps},"${l.time}"`),
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `workout-log-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-7 space-y-5">
        {/* Quick Exercise Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {exercisePresets.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setExercise(ex)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  exercise === ex
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {ex}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="h-8 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            aria-label={t('swToggleSound')}
          >
            {soundOn ? t('swSoundOn') : t('swMuted')}
          </button>
        </div>

        {/* Exercise & Config Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">
              {t('rcExerciseName')}
            </label>
            <input
              type="text"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-medium focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">
              {t('rcTargetReps')}
            </label>
            <input
              type="number"
              min="1"
              value={targetReps}
              onChange={(e) => setTargetReps(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-semibold text-center"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">
              {t('rcRestTimer')}
            </label>
            <input
              type="number"
              min="0"
              value={restSeconds}
              onChange={(e) => setRestSeconds(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-semibold text-center"
            />
          </div>
        </div>

        {/* Rest Banner */}
        {resting && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                {t('rcRestBannerTitle')}
              </div>
              <div className="text-3xl font-extrabold text-amber-950 dark:text-amber-100 tabular-nums">
                {t('rcRestRemaining', { s: restLeft })}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setResting(false)
                restLeftRef.current = 0
                setRestLeft(0)
              }}
              className="h-10 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold"
            >
              {t('rcSkipRest')}
            </button>
          </div>
        )}

        {/* Set Progress */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('rcCurrentReps')}
            </div>
            <div
              dir="ltr"
              className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums mt-0.5"
            >
              {reps} / {targetReps}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('rcSetsDone')}
            </div>
            <div
              dir="ltr"
              className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5"
            >
              {completedSets} / {targetSets}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('rcTotalReps')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums mt-0.5">
              {totalReps}
            </div>
          </div>
        </div>

        {/* Giant Tap Button */}
        <button
          type="button"
          onClick={addRep}
          className="w-full py-10 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white shadow-md shadow-blue-600/20 flex flex-col items-center justify-center gap-1 transition-all touch-manipulation"
        >
          <span className="text-7xl sm:text-8xl font-extrabold tabular-nums leading-none">{reps}</span>
          <span className="text-sm sm:text-base font-semibold opacity-90">
            {t('rcTapForRep', { exercise })}
          </span>
        </button>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => finishSet()}
              className="h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm active:scale-95 transition-all"
            >
              {t('rcFinishSet')}
            </button>
            <div className="inline-flex items-center rounded-xl border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden text-xs sm:text-sm font-semibold">
              <button
                type="button"
                disabled={targetSets <= 1}
                onClick={() => setTargetSets((s) => Math.max(1, s - 1))}
                className="h-10 px-3 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-35 border-e border-[#E2E8F0] dark:border-zinc-800"
                aria-label={t('rcDecreaseTargetSets')}
              >
                −
              </button>
              <span className="px-3 text-slate-600 dark:text-zinc-300 tabular-nums">
                {t('rcTargetSetsLabel', { n: targetSets })}
              </span>
              <button
                type="button"
                onClick={() => setTargetSets((s) => s + 1)}
                className="h-10 px-3 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 border-s border-[#E2E8F0] dark:border-zinc-800"
                aria-label={t('rcIncreaseTargetSets')}
              >
                +
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {wakeLock.supported && (
              <button
                type="button"
                onClick={wakeLock.toggle}
                className={`h-10 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold ${
                  wakeLock.active
                    ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-700 dark:text-amber-300'
                    : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
                }`}
              >
                ☀ {wakeLock.active ? t('rcAwake') : t('rcWakeLock')}
              </button>
            )}
            <button
              type="button"
              onClick={resetAll}
              className="h-10 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 text-xs sm:text-sm font-semibold text-slate-700 dark:text-zinc-200 hover:text-rose-600"
            >
              {t('rcReset')}
            </button>
          </div>
        </div>

        {/* Workout Session Log */}
        {sessionLog.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {t('rcCompletedLog', { n: sessionLog.length })}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={exportWorkoutCsv}
                  className="h-8 px-3 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
                >
                  {t('rcExportCsv')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSessionLog([])
                    try {
                      localStorage.removeItem(LOG_STORAGE_KEY)
                    } catch {
                      // ignore
                    }
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-rose-600 dark:text-zinc-400"
                >
                  {t('rcClear')}
                </button>
              </div>
            </div>
            <div className="max-h-48 overflow-y-auto space-y-1.5">
              {sessionLog.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 text-xs sm:text-sm tabular-nums"
                >
                  <span className="font-semibold text-slate-900 dark:text-zinc-100">{item.exercise}</span>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {t('rcRepsUnit', { n: item.reps })}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-zinc-500">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lang === 'en' ? <RepContent /> : <LocalizedRepContent lang={lang} />}
    </>
  )
}
