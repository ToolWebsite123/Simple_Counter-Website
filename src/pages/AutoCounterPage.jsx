import { useState, useEffect, useRef, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import AutoContent from '../components/AutoContent'
import LocalizedAutoContent from '../components/LocalizedAutoContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime, triggerVibration } from '../utils/sound'

const STORAGE_KEY = 'auto_counter_state_v1'

export default function AutoCounterPage({ routeId = 'auto-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['auto-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <AutoCounterInner />
    </ToolPageLayout>
  )
}

function AutoCounterInner() {
  const { lang, t } = useI18n()
  const [value, setValue] = useState(0)
  const [startValue, setStartValue] = useState(0)
  const [startDraft, setStartDraft] = useState('0')
  const [step, setStep] = useState(1)
  const [intervalSec, setIntervalSec] = useState(1)
  const [direction, setDirection] = useState('up')
  const [stopAtTarget, setStopAtTarget] = useState(true)
  const [loopMode, setLoopMode] = useState(false)
  const [loopsCompleted, setLoopsCompleted] = useState(0)
  const [targetValue, setTargetValue] = useState(50)
  const [targetDraft, setTargetDraft] = useState('50')
  const [running, setRunning] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const [reached, setReached] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  const valueRef = useRef(value)
  valueRef.current = value
  const stateRef = useRef({ step, direction, stopAtTarget, loopMode, startValue, targetValue, soundOn })
  stateRef.current = { step, direction, stopAtTarget, loopMode, startValue, targetValue, soundOn }

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved && typeof saved === 'object') {
        if (typeof saved.value === 'number' && Number.isFinite(saved.value)) {
          setValue(saved.value)
          valueRef.current = saved.value
        }
        if (typeof saved.startValue === 'number' && Number.isFinite(saved.startValue)) {
          setStartValue(saved.startValue)
          setStartDraft(String(saved.startValue))
        }
        if (typeof saved.step === 'number' && saved.step >= 1) setStep(saved.step)
        if (typeof saved.intervalSec === 'number' && saved.intervalSec >= 0.1) setIntervalSec(saved.intervalSec)
        if (saved.direction === 'up' || saved.direction === 'down') setDirection(saved.direction)
        if (typeof saved.stopAtTarget === 'boolean') setStopAtTarget(saved.stopAtTarget)
        if (typeof saved.loopMode === 'boolean') setLoopMode(saved.loopMode)
        if (typeof saved.targetValue === 'number' && Number.isFinite(saved.targetValue)) {
          setTargetValue(saved.targetValue)
          setTargetDraft(String(saved.targetValue))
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
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          value,
          startValue,
          step,
          intervalSec,
          direction,
          stopAtTarget,
          loopMode,
          targetValue,
          soundOn,
        })
      )
    } catch {
      // ignore
    }
  }, [hydrated, value, startValue, step, intervalSec, direction, stopAtTarget, loopMode, targetValue, soundOn])

  useEffect(() => {
    if (!running) return
    const ms = Math.max(100, Math.min(60000, Math.round(Number(intervalSec) * 1000) || 1000))
    const id = setInterval(() => {
      const {
        step: st,
        direction: dir,
        stopAtTarget: stopOn,
        loopMode: loop,
        startValue: startV,
        targetValue: tgt,
        soundOn: snd,
      } = stateRef.current

      const prev = valueRef.current
      const delta = dir === 'up' ? st : -st
      const next = prev + delta

      if (stopOn) {
        const hit = (dir === 'up' && next >= tgt) || (dir === 'down' && next <= tgt)
        if (hit) {
          playTargetChime()
          triggerVibration([40, 60, 80])
          if (loop) {
            valueRef.current = startV
            setValue(startV)
            setLoopsCompleted((c) => c + 1)
            return
          }
          valueRef.current = tgt
          setValue(tgt)
          setRunning(false)
          setReached(true)
          return
        }
      }

      valueRef.current = next
      setValue(next)
      if (snd) playClickSound(dir)
    }, ms)
    return () => clearInterval(id)
  }, [running, intervalSec])

  const handleToggle = useCallback(() => {
    if (!running) {
      const alreadyHit =
        stopAtTarget &&
        ((direction === 'up' && valueRef.current >= targetValue) ||
          (direction === 'down' && valueRef.current <= targetValue))
      if (alreadyHit) {
        valueRef.current = startValue
        setValue(startValue)
      }
      setReached(false)
      setRunning(true)
    } else {
      setRunning(false)
    }
  }, [running, stopAtTarget, direction, targetValue, startValue])

  const handleReset = useCallback(() => {
    setRunning(false)
    setReached(false)
    setLoopsCompleted(0)
    valueRef.current = startValue
    setValue(startValue)
    if (soundOn) playClickSound('reset')
  }, [startValue, soundOn])

  // Keyboard shortcuts: Space = Start/Pause, R = Reset
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        handleToggle()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        handleReset()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleToggle, handleReset])

  const totalSpan = Math.abs(targetValue - startValue)
  const currentSpan = direction === 'up' ? value - startValue : startValue - value
  const progressPct = stopAtTarget && totalSpan > 0 ? Math.min(100, Math.max(0, Math.round((currentSpan / totalSpan) * 100))) : null
  const remainingSteps =
    stopAtTarget && step > 0
      ? Math.max(0, Math.ceil((direction === 'up' ? targetValue - value : value - targetValue) / step))
      : null
  const etaSeconds = remainingSteps !== null ? Math.round(remainingSteps * intervalSec) : null

  return (
    <>
      <div
        className={`rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-7 space-y-6 ${
          reached ? 'ring-2 ring-emerald-500 animate-target-flash' : ''
        }`}
      >
        {/* Main Value Display Stage */}
        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border border-[#E2E8F0] dark:border-zinc-800 py-7 px-4 text-center space-y-4">
          <div
            dir="ltr"
            className="text-7xl sm:text-8xl md:text-[6.5rem] font-extrabold text-blue-600 dark:text-blue-400 tabular-nums leading-none"
          >
            <span
              key={intervalSec >= 0.25 ? value : 'fast'}
              className={`inline-block ${
                intervalSec >= 0.25 && value !== startValue
                  ? direction === 'down'
                    ? 'animate-digit-down'
                    : 'animate-digit-up'
                  : ''
              }`}
            >
              {value.toLocaleString()}
            </span>
          </div>

          {stopAtTarget && progressPct !== null && (
            <div className="max-w-md mx-auto space-y-1.5">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
                <span>{t('acStartLabel', { v: startValue })}</span>
                <span className="font-semibold text-slate-700 dark:text-zinc-200">
                  {reached
                    ? t('acTargetReached')
                    : `${progressPct}%${etaSeconds !== null && etaSeconds > 0 ? ` · ${t('acEtaLeft', { s: etaSeconds })}` : ''}`}
                </span>
                <span>{t('acTargetLabel', { v: targetValue })}</span>
              </div>
              <div className="h-2 rounded-full bg-slate-200/80 dark:bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    progressPct > 0 && !reached ? 'progress-bar-shimmer' : ''
                  }`}
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: reached ? '#10b981' : '#2563eb',
                  }}
                />
              </div>
            </div>
          )}

          {loopMode && loopsCompleted > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-semibold tabular-nums">
              {t('acLoopsCompleted', { n: loopsCompleted })}
            </div>
          )}
        </div>

        {/* Start / Pause / Reset + Keycaps */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggle}
            className={`min-h-[46px] px-8 py-3 rounded-xl text-sm sm:text-base font-semibold text-white transition-all active:scale-95 shadow-sm ${
              running ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {running ? t('acPause') : t('acStartBtn')}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[46px] px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-100 text-sm sm:text-base font-semibold border border-[#E2E8F0] dark:border-zinc-800 active:scale-95 transition-all"
          >
            {t('acReset')}
          </button>
          <div className="hidden sm:flex items-center gap-2 text-[11px] text-slate-500 dark:text-zinc-400 ms-2">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">
                {t('acKeySpace')}
              </kbd>
              {t('acStartPauseHint')}
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-[10px]">
                R
              </kbd>
              {t('acReset')}
            </span>
          </div>
        </div>

        {/* Configuration Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-5 border-t border-[#E2E8F0] dark:border-zinc-800">
          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-4 border border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400">
              {t('acSpeedInterval')}
            </label>
            <input
              type="number"
              min="0.1"
              max="60"
              step="0.1"
              value={intervalSec}
              onChange={(e) => setIntervalSec(Math.max(0.1, Math.min(60, parseFloat(e.target.value) || 0.1)))}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
            <div className="flex gap-1.5 flex-wrap">
              {[0.1, 0.5, 1, 2, 5].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setIntervalSec(sec)}
                  dir="ltr"
                  className={`min-h-[34px] min-w-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    intervalSec === sec
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-zinc-950 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-4 border border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400">
              {t('acDirectionStep')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDirection('up')}
                className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  direction === 'up'
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'bg-white dark:bg-zinc-950 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {t('acCountUp')}
              </button>
              <button
                type="button"
                onClick={() => setDirection('down')}
                className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  direction === 'down'
                    ? 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-white dark:bg-zinc-950 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {t('acCountDown')}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  {t('acStartField')}
                </span>
                <input
                  type="number"
                  value={startDraft}
                  onChange={(e) => {
                    setStartDraft(e.target.value)
                    const v = parseInt(e.target.value, 10)
                    if (Number.isFinite(v)) {
                      setStartValue(v)
                      if (!running) {
                        valueRef.current = v
                        setValue(v)
                      }
                    }
                  }}
                  onBlur={() => {
                    const v = parseInt(startDraft, 10)
                    if (!Number.isFinite(v)) setStartDraft(String(startValue))
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm"
                />
              </div>
              <div>
                <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  {t('acStepField')}
                </span>
                <input
                  type="number"
                  min="1"
                  value={step}
                  onChange={(e) => setStep(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 rounded-xl p-4 border border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <label className="flex items-center justify-between min-h-[32px] text-xs font-semibold text-slate-700 dark:text-zinc-300 cursor-pointer">
              <span>{t('acTargetLimit')}</span>
              <input
                type="checkbox"
                checked={stopAtTarget}
                onChange={(e) => setStopAtTarget(e.target.checked)}
                className="w-6 h-6 accent-blue-600 cursor-pointer"
              />
            </label>
            <input
              type="number"
              disabled={!stopAtTarget}
              value={targetDraft}
              onChange={(e) => {
                setTargetDraft(e.target.value)
                const v = parseInt(e.target.value, 10)
                if (Number.isFinite(v)) setTargetValue(v)
              }}
              onBlur={() => {
                const v = parseInt(targetDraft, 10)
                if (!Number.isFinite(v)) setTargetDraft(String(targetValue))
              }}
              className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm disabled:opacity-40"
            />
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <label className={`flex items-center gap-2 min-h-[32px] text-xs font-medium text-slate-600 dark:text-zinc-400 cursor-pointer ${!stopAtTarget ? 'opacity-40 pointer-events-none' : ''}`}>
                <input
                  type="checkbox"
                  checked={loopMode}
                  onChange={(e) => setLoopMode(e.target.checked)}
                  className="w-6 h-6 accent-blue-600 cursor-pointer"
                />
                <span>{t('acLoopRepeat')}</span>
              </label>
              <label className="flex items-center gap-2 min-h-[32px] text-xs font-medium text-slate-600 dark:text-zinc-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={soundOn}
                  onChange={(e) => setSoundOn(e.target.checked)}
                  className="w-6 h-6 accent-blue-600 cursor-pointer"
                />
                <span>{t('acTickSound')}</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {lang === 'en' ? <AutoContent /> : <LocalizedAutoContent lang={lang} />}
    </>
  )
}
