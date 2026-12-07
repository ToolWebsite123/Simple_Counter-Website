import { useState, useEffect, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import CpsContent from '../components/CpsContent'
import LocalizedCpsContent from '../components/LocalizedCpsContent'
import { ROUTE_BY_ID, SITE_URL } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime } from '../utils/sound'

const MODES = [1, 5, 10, 60]
const STORAGE_KEY = 'cps_test_best_v1'

function getRank(cps) {
  if (cps >= 14) return { key: 'cpsRankLegend', emoji: '⚡', color: '#d97706' }
  if (cps >= 10) return { key: 'cpsRankFalcon', emoji: '🦅', color: '#059669' }
  if (cps >= 7) return { key: 'cpsRankCheetah', emoji: '🐆', color: '#0284c7' }
  if (cps >= 5) return { key: 'cpsRankFox', emoji: '🦊', color: '#4f46e5' }
  return { key: 'cpsRankTurtle', emoji: '🐢', color: '#64748b' }
}

export default function CpsTestPage({ routeId = 'cps-test' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['cps-test']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <CpsTestInner route={route} />
    </ToolPageLayout>
  )
}

function CpsTestInner({ route }) {
  const { lang, t } = useI18n()
  const [duration, setDuration] = useState(5)
  const [status, setStatus] = useState('idle')
  const [clicks, setClicks] = useState(0)
  const [timeLeft, setTimeLeft] = useState(5)
  const [bestByMode, setBestByMode] = useState({})
  const [soundOn, setSoundOn] = useState(true)
  const [canActAfterDone, setCanActAfterDone] = useState(true)
  const [ripples, setRipples] = useState([])

  const endTimeRef = useRef(0)
  const clicksRef = useRef(0)
  const bestRef = useRef({})
  bestRef.current = bestByMode

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      if (saved && typeof saved === 'object') {
        setBestByMode(saved)
        bestRef.current = saved
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (status !== 'running') return
    const timer = setInterval(() => {
      const remaining = Math.max(0, (endTimeRef.current - Date.now()) / 1000)
      setTimeLeft(remaining)
      if (remaining <= 0) {
        clearInterval(timer)
        setStatus('done')
        // Short cooldown prevents rapid clicking from accidentally clicking Try Again / Download
        setCanActAfterDone(false)
        setTimeout(() => setCanActAfterDone(true), 700)
        if (soundOn) playTargetChime()
        const finalCps = Number((clicksRef.current / duration).toFixed(2))
        const updated = {
          ...bestRef.current,
          [duration]: Math.max(bestRef.current[duration] || 0, finalCps),
        }
        bestRef.current = updated
        setBestByMode(updated)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        } catch {
          // ignore
        }
      }
    }, 30)
    return () => clearInterval(timer)
  }, [status, duration, soundOn])

  const selectMode = (sec) => {
    setDuration(sec)
    setStatus('idle')
    setCanActAfterDone(true)
    setClicks(0)
    clicksRef.current = 0
    setTimeLeft(sec)
  }

  const handlePadClick = (e) => {
    if (status === 'done') return
    if (e && e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect()
      if (typeof e.clientX === 'number' && (e.clientX !== 0 || e.clientY !== 0)) {
        const id = `${Date.now()}-${Math.random()}`
        setRipples((prev) => [...prev.slice(-6), { id, x: e.clientX - rect.left, y: e.clientY - rect.top }])
        setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== id))
        }, 520)
      }
    }
    if (status === 'idle') {
      endTimeRef.current = Date.now() + duration * 1000
      setStatus('running')
      setClicks(1)
      clicksRef.current = 1
      if (soundOn) playClickSound('up')
      return
    }
    clicksRef.current += 1
    setClicks(clicksRef.current)
    if (soundOn) playClickSound('up')
  }

  const elapsed = status === 'idle' ? 0 : Math.max(0.05, duration - timeLeft)
  const currentCps = status === 'idle' ? 0 : Number((clicks / (status === 'done' ? duration : elapsed)).toFixed(2))
  const rank = getRank(currentCps)
  const rankTitle = t(rank.key)

  const downloadResultCard = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 900
    canvas.height = 500
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, 900, 500)

    ctx.fillStyle = rank.color
    ctx.fillRect(0, 0, 900, 14)

    ctx.fillStyle = '#64748b'
    ctx.font = 'bold 22px sans-serif'
    ctx.fillText(t('cpsCardHeader'), 60, 78)

    ctx.fillStyle = '#0f172a'
    ctx.font = 'bold 124px sans-serif'
    ctx.fillText(`${currentCps} CPS`, 60, 232)

    ctx.fillStyle = rank.color
    ctx.font = 'bold 38px sans-serif'
    ctx.fillText(`${rank.emoji} ${rankTitle}`, 60, 308)

    ctx.fillStyle = '#334155'
    ctx.font = '26px sans-serif'
    ctx.fillText(
      t('cpsCardStats', { clicks, duration, best: bestByMode[duration] || currentCps }),
      60,
      382
    )

    ctx.fillStyle = '#64748b'
    ctx.font = '20px sans-serif'
    ctx.fillText(t('cpsCardFooter', { url: `${SITE_URL}${route.path}` }), 60, 445)

    const link = document.createElement('a')
    link.download = `cps-result-${currentCps}-cps.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  const summaryParts = t('cpsResultSummary').split(/(\{clicks\}|\{duration\})/)

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-7 space-y-6">
        {/* Mode Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {MODES.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => selectMode(sec)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                  duration === sec
                    ? 'bg-teal-700 border-teal-700 text-white shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {t('cpsModeBtn', { s: sec })}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              aria-label={t('swToggleSound')}
            >
              {soundOn ? t('swSoundOn') : t('swMuted')}
            </button>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 tabular-nums">
              {t('cpsBestLabel', { s: duration })}{' '}
              <strong dir="ltr" className="inline-block text-teal-700 dark:text-teal-400">
                {bestByMode[duration] || 0} CPS
              </strong>
            </div>
          </div>
        </div>

        {/* Live Score Bar */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('cpsTimeLeft')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
              {t('cpsSecUnit', { v: timeLeft.toFixed(2) })}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('cpsClicks')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums mt-1">{clicks}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">{t('cpsScoreLabel')}</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-teal-700 dark:text-teal-400 tabular-nums mt-1">{currentCps}</div>
          </div>
        </div>

        {/* Test Pad or Result Card */}
        {status === 'done' ? (
          <div className="animate-result-pop rounded-2xl bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-teal-950/40 dark:via-zinc-900 dark:to-blue-950/30 border-2 border-teal-200 dark:border-teal-500/30 p-8 text-center space-y-4">
            <div className="text-5xl">{rank.emoji}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">{rankTitle}</div>
            <div dir="ltr" className="text-6xl sm:text-7xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">
              {currentCps} <span className="text-2xl text-teal-700 dark:text-teal-400">CPS</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-300">
              {summaryParts.map((part, idx) => {
                if (part === '{clicks}') {
                  return (
                    <span key={idx}>
                      <strong className="text-slate-900 dark:text-zinc-50">{clicks}</strong>{' '}
                      {clicks === 1 ? t('cpsTimeUnitOne') : t('cpsTimeUnitMany')}
                    </span>
                  )
                }
                if (part === '{duration}') {
                  return (
                    <strong key={idx} className="text-slate-900 dark:text-zinc-50">
                      {duration} {duration === 1 ? t('cpsSecWordOne') : t('cpsSecWordMany')}
                    </strong>
                  )
                }
                return part
              })}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={!canActAfterDone}
                onClick={() => selectMode(duration)}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white font-semibold text-sm shadow-sm transition-opacity"
              >
                {t('cpsTryAgain')}
              </button>
              <button
                type="button"
                disabled={!canActAfterDone}
                onClick={downloadResultCard}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 disabled:opacity-50 border border-[#E2E8F0] dark:border-zinc-700 text-slate-800 dark:text-zinc-100 font-semibold text-sm shadow-sm transition-opacity"
              >
                {t('cpsDownloadCard')}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handlePadClick}
            className="relative overflow-hidden w-full min-h-[250px] sm:min-h-[300px] rounded-2xl bg-gradient-to-br from-teal-50/80 via-white to-emerald-50/70 dark:from-zinc-900 dark:via-[#09090B] dark:to-teal-950/30 border-2 border-teal-200 dark:border-zinc-700 hover:border-teal-400 dark:hover:border-teal-500/60 active:scale-[0.988] transition-all duration-150 flex flex-col items-center justify-center gap-2 cursor-pointer select-none touch-manipulation shadow-inner"
          >
            {ripples.map((r) => (
              <span
                key={r.id}
                style={{ left: r.x, top: r.y }}
                className="pointer-events-none absolute w-24 h-24 rounded-full bg-teal-500/20 animate-tap-ripple"
                aria-hidden="true"
              />
            ))}
            <span className="relative z-10 text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-zinc-50 px-4">
              {status === 'idle' ? t('cpsClickToStart', { s: duration }) : t('cpsKeepClicking')}
            </span>
            <span className="relative z-10 text-sm font-medium text-teal-700 dark:text-teal-400">
              {status === 'idle' ? t('cpsIdleHint') : t('cpsClicksRegistered', { n: clicks })}
            </span>
          </button>
        )}
      </div>

      {lang === 'en' ? <CpsContent /> : <LocalizedCpsContent lang={lang} />}
    </>
  )
}
