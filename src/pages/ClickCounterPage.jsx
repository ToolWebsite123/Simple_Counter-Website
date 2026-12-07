import { useState, useEffect, useRef, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import ClickContent from '../components/ClickContent'
import LocalizedClickContent from '../components/LocalizedClickContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, triggerVibration } from '../utils/sound'
import { trackEvent } from '../utils/analytics'

const STORAGE_KEY = 'click_counter_state_v1'
const SPARKLINE_POINTS = 28

export default function ClickCounterPage({ routeId = 'click-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['click-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <ClickCounterInner />
    </ToolPageLayout>
  )
}

function ClickCounterInner() {
  const { lang, t } = useI18n()
  const [clicks, setClicks] = useState(0)
  const [peakCps, setPeakCps] = useState(0)
  const [liveCps, setLiveCps] = useState(0)
  const [avgCps, setAvgCps] = useState(0)
  const [cpsSeries, setCpsSeries] = useState(() => Array(SPARKLINE_POINTS).fill(0))
  const [soundOn, setSoundOn] = useState(true)
  const [ripples, setRipples] = useState([])
  const [countAnim, setCountAnim] = useState({ dir: '', key: 0 })
  const [sessionHistory, setSessionHistory] = useState([])
  const [hydrated, setHydrated] = useState(false)

  const clicksRef = useRef(0)
  const peakCpsRef = useRef(0)
  const avgCpsRef = useRef(0)
  const timestampsRef = useRef([])
  const startTimeRef = useRef(null)

  clicksRef.current = clicks
  peakCpsRef.current = peakCps
  avgCpsRef.current = avgCps

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved && typeof saved.clicks === 'number') {
        setClicks(saved.clicks)
        clicksRef.current = saved.clicks
        setPeakCps(saved.peakCps || 0)
        peakCpsRef.current = saved.peakCps || 0
        if (typeof saved.soundOn === 'boolean') setSoundOn(saved.soundOn)
        if (Array.isArray(saved.sessionHistory)) setSessionHistory(saved.sessionHistory.slice(0, 30))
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
        JSON.stringify({ clicks, peakCps, soundOn, sessionHistory })
      )
    } catch {
      // ignore
    }
  }, [hydrated, clicks, peakCps, soundOn, sessionHistory])

  // Update Live CPS + Real-Time Sparkline Series every 250ms
  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now()
      timestampsRef.current = timestampsRef.current.filter((ts) => now - ts <= 1000)
      const curr = timestampsRef.current.length
      setLiveCps(curr)
      setCpsSeries((prev) => [...prev.slice(1), curr])
    }, 250)
    return () => clearInterval(id)
  }, [])

  const registerClick = useCallback(
    (clientX, clientY, rect) => {
      const now = Date.now()
      if (!startTimeRef.current) startTimeRef.current = now

      timestampsRef.current.push(now)
      timestampsRef.current = timestampsRef.current.filter((ts) => now - ts <= 1000)
      const currentCps = timestampsRef.current.length

      const nextClicks = clicksRef.current + 1
      clicksRef.current = nextClicks
      const elapsedSec = Math.max(0.5, (now - startTimeRef.current) / 1000)
      const nextAvg = Number((nextClicks / elapsedSec).toFixed(1))

      setClicks(nextClicks)
      setCountAnim((prev) => ({ dir: 'up', key: prev.key + 1 }))
      setAvgCps(nextAvg)
      setLiveCps(currentCps)
      setPeakCps((prev) => Math.max(prev, currentCps))

      if (soundOn) playClickSound('up', 'mechanical')
      triggerVibration(10)
      trackEvent('count', { tool: 'click_counter' })

      if (rect && typeof clientX === 'number') {
        const id = `${now}-${Math.random()}`
        setRipples((prev) => [...prev.slice(-6), { id, x: clientX - rect.left, y: clientY - rect.top }])
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id))
        }, 560)
      }
    },
    [soundOn]
  )

  const handleReset = useCallback(() => {
    if (clicksRef.current > 0) {
      const entry = {
        id: `${Date.now()}`,
        clicks: clicksRef.current,
        peakCps: peakCpsRef.current,
        avgCps: avgCpsRef.current,
        timestamp: new Date().toISOString(),
      }
      setSessionHistory((prev) => [entry, ...prev].slice(0, 30))
    }
    clicksRef.current = 0
    setClicks(0)
    setLiveCps(0)
    setAvgCps(0)
    setPeakCps(0)
    setCpsSeries(Array(SPARKLINE_POINTS).fill(0))
    timestampsRef.current = []
    startTimeRef.current = null
    if (soundOn) playClickSound('reset')
  }, [soundOn])

  const exportCsv = () => {
    const rows = [
      ...(clicks > 0
        ? [
            {
              clicks,
              peakCps,
              avgCps,
              timestamp: new Date().toISOString(),
              status: t('clickCurrentSession'),
            },
          ]
        : []),
      ...sessionHistory.map((s) => ({ ...s, status: t('clickSavedSession') })),
    ]
    const lines = [
      'Session,Total Clicks,Peak CPS,Avg CPS,Timestamp',
      ...rows.map(
        (r) =>
          `"${r.status}",${r.clicks},${r.peakCps},${r.avgCps},"${new Date(r.timestamp).toLocaleString()}"`
      ),
    ]
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `click-counter-history-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space' || e.key === 'ArrowUp') {
        e.preventDefault()
        registerClick()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        handleReset()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [registerClick, handleReset])

  // Build SVG Sparkline path
  const sparkMax = Math.max(5, ...cpsSeries)
  const sparkW = 300
  const sparkH = 44
  const points = cpsSeries.map((v, idx) => {
    const x = (idx / (SPARKLINE_POINTS - 1)) * sparkW
    const y = sparkH - (v / sparkMax) * (sparkH - 6) - 3
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  const linePath = `M ${points.join(' L ')}`
  const areaPath = `${linePath} L ${sparkW},${sparkH} L 0,${sparkH} Z`

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-6 space-y-5">
        {/* Live Metrics + Real-Time CPS Sparkline */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">{t('clickLiveCps')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums mt-0.5">{liveCps}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">{t('clickPeakCps')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">{peakCps}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5 text-center">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">{t('clickAvgCps')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-100 tabular-nums mt-0.5">{avgCps}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3 flex flex-col justify-between">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 flex justify-between">
              <span>{t('clickSpeedGraph')}</span>
              <span className="tabular-nums">{t('clickMax').replace('{n}', sparkMax)}</span>
            </div>
            <svg viewBox={`0 0 ${sparkW} ${sparkH}`} className="w-full h-10 overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cps-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={areaPath} fill="url(#cps-area)" />
              <path d={linePath} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Giant Interactive Click Zone */}
        <button
          type="button"
          onClick={(e) => registerClick(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect())}
          className="relative w-full min-h-[240px] sm:min-h-[280px] rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border-2 border-dashed border-blue-200 dark:border-zinc-700 hover:border-blue-400 dark:hover:border-blue-500/60 active:scale-[0.992] transition-all duration-150 flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none touch-manipulation"
        >
          {ripples.map((r) => (
            <span key={r.id} className="pointer-events-none" aria-hidden="true">
              <span
                style={{ left: r.x, top: r.y }}
                className="absolute w-24 h-24 rounded-full bg-blue-500/20 animate-tap-ripple"
              />
              <span
                style={{ left: r.x, top: r.y }}
                className="absolute text-sm font-extrabold text-blue-600 dark:text-blue-400 tabular-nums animate-float-delta-up"
              >
                +1
              </span>
            </span>
          ))}
          <span className="text-7xl sm:text-8xl md:text-[6.75rem] font-extrabold text-blue-600 dark:text-blue-400 tabular-nums tracking-tight leading-none relative z-10">
            <span
              key={countAnim.key}
              className={`inline-block ${
                countAnim.dir === 'up'
                  ? 'animate-digit-up'
                  : countAnim.dir === 'down'
                  ? 'animate-digit-down'
                  : ''
              }`}
            >
              {clicks.toLocaleString()}
            </span>
          </span>
          <span className="mt-3 text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 relative z-10">
            {t('clickHint')}
          </span>
        </button>

        {/* Controls Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => {
                setClicks((c) => {
                  const next = Math.max(0, c - 1)
                  if (next !== c) setCountAnim((prev) => ({ dir: 'down', key: prev.key + 1 }))
                  return next
                })
              }}
              className="h-10 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-sm font-semibold text-slate-800 dark:text-zinc-200 active:scale-95 transition-all"
            >
              − 1
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="h-10 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 text-sm text-rose-600 dark:text-rose-400 font-semibold active:scale-95 transition-all"
            >
              {t('clickResetSave')}
            </button>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-sm font-medium text-slate-700 dark:text-zinc-200"
            >
              {soundOn ? t('clickSoundOn') : t('clickMuted')}
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={clicks === 0 && sessionHistory.length === 0}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-sm font-semibold text-slate-700 dark:text-zinc-200 disabled:opacity-40"
            >
              {t('clickExportCsv')}
            </button>
          </div>
        </div>

        {/* Saved Session History */}
        {sessionHistory.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {t('clickSavedSessions').replace('{n}', sessionHistory.length)}
              </span>
              <button
                type="button"
                onClick={() => setSessionHistory([])}
                className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-rose-600 dark:hover:text-rose-400"
              >
                {t('clickClearHistory')}
              </button>
            </div>
            <div className="max-h-44 overflow-y-auto space-y-1.5">
              {sessionHistory.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 text-xs tabular-nums"
                >
                  <span className="font-bold text-slate-900 dark:text-zinc-100">
                    {t('clickClicksUnit').replace('{n}', s.clicks.toLocaleString())}
                  </span>
                  <span className="text-slate-500 dark:text-zinc-400">
                    {t('clickPeakLabel')}{' '}
                    <strong className="text-emerald-600 dark:text-emerald-400">{s.peakCps} CPS</strong> ·{' '}
                    {t('clickAvgLabel')} {s.avgCps} CPS
                  </span>
                  <span className="text-slate-400 dark:text-zinc-500">
                    {new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lang === 'en' ? <ClickContent /> : <LocalizedClickContent lang={lang} />}
    </>
  )
}
