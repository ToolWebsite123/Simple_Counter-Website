import { useState, useEffect, useRef, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import SpacebarContent from '../components/SpacebarContent'
import LocalizedSpacebarContent from '../components/LocalizedSpacebarContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, playTargetChime } from '../utils/sound'
import { fireConfetti } from '../utils/confetti'

const STORAGE_KEY = 'spacebar_best_v1'

export default function SpacebarCounterPage({ routeId = 'spacebar-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['spacebar-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <SpacebarCounterInner routePath={route.path} />
    </ToolPageLayout>
  )
}

function SpacebarCounterInner({ routePath }) {
  const { lang, t } = useI18n()
  const modes = [
    { id: 0, label: t('sbModeFree') },
    { id: 1, label: '1s' },
    { id: 5, label: '5s' },
    { id: 10, label: '10s' },
    { id: 30, label: '30s' },
  ]
  const [mode, setMode] = useState(5)
  const [hits, setHits] = useState(0)
  const [status, setStatus] = useState('idle')
  const [timeLeft, setTimeLeft] = useState(5)
  const [pressed, setPressed] = useState(false)
  const [best, setBest] = useState({})
  const [isNewBest, setIsNewBest] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const endRef = useRef(0)
  const hitsRef = useRef(0)
  const bestRef = useRef({})
  bestRef.current = best

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      if (saved && typeof saved === 'object') {
        setBest(saved)
        bestRef.current = saved
      }
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    if (status !== 'running' || mode === 0) return
    const id = setInterval(() => {
      const rem = Math.max(0, (endRef.current - Date.now()) / 1000)
      setTimeLeft(rem)
      if (rem <= 0) {
        clearInterval(id)
        setStatus('done')
        if (soundOn) playTargetChime()
        const prevBest = bestRef.current[mode] || 0
        const beat = hitsRef.current > prevBest && hitsRef.current > 0
        if (beat) {
          setIsNewBest(true)
          fireConfetti({ particleCount: 70 })
        }
        const updated = { ...bestRef.current, [mode]: Math.max(prevBest, hitsRef.current) }
        bestRef.current = updated
        setBest(updated)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        } catch {
          // ignore
        }
      }
    }, 30)
    return () => clearInterval(id)
  }, [status, mode, soundOn])

  const resetMode = useCallback((nextMode) => {
    setMode(nextMode)
    setStatus('idle')
    setIsNewBest(false)
    setHits(0)
    hitsRef.current = 0
    setTimeLeft(nextMode)
  }, [])

  const registerHit = useCallback(() => {
    if (status === 'done') return
    if (status === 'idle') {
      if (mode > 0) endRef.current = Date.now() + mode * 1000
      setStatus('running')
      hitsRef.current = 1
      setHits(1)
    } else {
      hitsRef.current += 1
      setHits(hitsRef.current)
    }
    setPressed(true)
    if (soundOn) playClickSound('up', 'mechanical')
    setTimeout(() => setPressed(false), 90)
  }, [status, mode, soundOn])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) return
      if (e.code === 'Space') {
        e.preventDefault()
        if (!e.repeat) registerHit()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        resetMode(mode)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [registerHit, resetMode, mode])

  const rateNum =
    mode > 0 && status === 'done'
      ? Number((hits / mode).toFixed(2))
      : mode > 0 && status === 'running'
      ? Number((hits / Math.max(0.1, mode - timeLeft)).toFixed(2))
      : 0
  const rank =
    rateNum >= 10
      ? { title: t('sbRankLegend'), emoji: '⚡', color: '#d97706' }
      : rateNum >= 7.5
      ? { title: t('sbRankTurbo'), emoji: '🚀', color: '#059669' }
      : rateNum >= 5.5
      ? { title: t('sbRankStriker'), emoji: '🔥', color: '#2563eb' }
      : { title: t('sbRankSteady'), emoji: '⌨️', color: '#64748b' }

  const downloadScoreCard = () => {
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
    ctx.font = 'bold 22px Inter, sans-serif'
    ctx.fillText(t('sbCardHeader'), 60, 78)

    ctx.fillStyle = '#0f172a'
    ctx.font = '800 116px Inter, sans-serif'
    ctx.fillText(t('sbCardHits', { n: hits }), 60, 224)

    ctx.fillStyle = rank.color
    ctx.font = 'bold 36px Inter, sans-serif'
    ctx.fillText(`${rank.emoji} ${rank.title} (${rateNum}/s)`, 60, 300)

    ctx.fillStyle = '#334155'
    ctx.font = '24px Inter, sans-serif'
    ctx.fillText(t('sbCardMode', { mode, best: best[mode] || hits }), 60, 376)

    ctx.fillStyle = '#64748b'
    ctx.font = '20px Inter, sans-serif'
    ctx.fillText(t('sbCardFooter', { path: routePath || '/spacebar-counter' }), 60, 444)

    const a = document.createElement('a')
    a.download = `spacebar-${hits}-hits-${mode}s.png`
    a.href = canvas.toDataURL('image/png')
    a.click()
  }

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => resetMode(m.id)}
                className={`h-10 px-4 rounded-xl text-sm font-semibold border transition-colors ${
                  mode === m.id
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {m.label}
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
            {mode > 0 && (
              <div className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 tabular-nums">
                {t('sbBestPrefix', { mode })}{' '}
                <strong className="text-blue-600 dark:text-blue-400">
                  {t('sbHitsUnit', { n: best[mode] || 0 })}
                </strong>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('sbHitsLabel')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums mt-0.5">
              {hits}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('sbTimeLeft')}
            </div>
            <div
              dir="ltr"
              className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5"
            >
              {mode === 0 ? '∞' : `${timeLeft.toFixed(2)}s`}
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('sbHitsPerSec')}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums mt-0.5">
              {mode > 0 ? rateNum : '—'}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border border-[#E2E8F0] dark:border-zinc-800 py-7 px-4 flex flex-col items-center gap-5">
          {status === 'done' && (
            <div className="animate-result-pop flex flex-wrap items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-bold text-slate-800 dark:text-zinc-100">
                {rank.emoji} {rank.title}
              </span>
              {isNewBest && (
                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {t('sbNewBest')}
                </span>
              )}
            </div>
          )}

          <div className="text-7xl sm:text-8xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums leading-none">
            <span key={hits} className={`inline-block ${hits > 0 ? 'animate-digit-up' : ''}`}>
              {hits}
            </span>
          </div>

          <button
            type="button"
            onClick={registerHit}
            disabled={status === 'done'}
            className={`w-full max-w-lg h-20 rounded-xl border-2 text-base sm:text-lg font-bold tracking-widest uppercase transition-all select-none touch-manipulation ${
              pressed
                ? 'bg-blue-600 border-blue-600 text-white translate-y-1 shadow-inner'
                : 'bg-white dark:bg-zinc-900 hover:bg-blue-50/50 dark:hover:bg-zinc-800 border-slate-300 dark:border-zinc-700 text-slate-800 dark:text-zinc-100 shadow-[0_5px_0_#cbd5e1] dark:shadow-[0_5px_0_#27272a]'
            } disabled:opacity-40`}
          >
            {status === 'done' ? t('sbFinished', { hits, rate: rateNum }) : t('sbKeyLabel')}
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => resetMode(mode)}
              className="h-10 px-5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-100 text-sm font-semibold border border-[#E2E8F0] dark:border-zinc-800 active:scale-95 transition-all"
            >
              {t('sbRestart')}
            </button>
            {status === 'done' && mode > 0 && (
              <button
                type="button"
                onClick={downloadScoreCard}
                className="h-10 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm active:scale-95 transition-all"
              >
                {t('sbDownloadPng')}
              </button>
            )}
          </div>
        </div>
      </div>

      {lang === 'en' ? <SpacebarContent /> : <LocalizedSpacebarContent lang={lang} />}
    </>
  )
}
