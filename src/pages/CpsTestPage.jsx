import { useState, useEffect, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'
import { playClickSound, playTargetChime } from '../utils/sound'

const MODES = [1, 5, 10, 60]
const STORAGE_KEY = 'cps_test_best_v1'

function getRank(cps) {
  if (cps >= 14) return { title: 'Lightning Legend', emoji: '⚡', color: '#d97706' }
  if (cps >= 10) return { title: 'Falcon Pro', emoji: '🦅', color: '#059669' }
  if (cps >= 7) return { title: 'Cheetah Clicker', emoji: '🐆', color: '#0284c7' }
  if (cps >= 5) return { title: 'Swift Fox', emoji: '🦊', color: '#4f46e5' }
  return { title: 'Steady Turtle', emoji: '🐢', color: '#64748b' }
}

export default function CpsTestPage() {
  const route = ROUTE_BY_ID['cps-test']
  const [duration, setDuration] = useState(5)
  const [status, setStatus] = useState('idle')
  const [clicks, setClicks] = useState(0)
  const [timeLeft, setTimeLeft] = useState(5)
  const [bestByMode, setBestByMode] = useState({})
  const [soundOn, setSoundOn] = useState(true)
  const [canActAfterDone, setCanActAfterDone] = useState(true)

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

  const handlePadClick = () => {
    if (status === 'done') return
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
    ctx.fillText('NUMBER-COUNTER.COM · CPS SPEED TEST', 60, 78)

    ctx.fillStyle = '#0f172a'
    ctx.font = 'bold 124px sans-serif'
    ctx.fillText(`${currentCps} CPS`, 60, 232)

    ctx.fillStyle = rank.color
    ctx.font = 'bold 38px sans-serif'
    ctx.fillText(`${rank.emoji} ${rank.title}`, 60, 308)

    ctx.fillStyle = '#334155'
    ctx.font = '26px sans-serif'
    ctx.fillText(`Total Clicks: ${clicks}   ·   Duration: ${duration}s   ·   Best (${duration}s): ${bestByMode[duration] || currentCps} CPS`, 60, 382)

    ctx.fillStyle = '#64748b'
    ctx.font = '20px sans-serif'
    ctx.fillText('Beat my score at https://www.number-counter.com/cps-test', 60, 445)

    const link = document.createElement('a')
    link.download = `cps-result-${currentCps}-cps.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <ToolPageLayout route={route}>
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
                    ? 'bg-teal-600 border-teal-600 text-white shadow-sm'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {sec}s Test
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              aria-label="Toggle Sound"
            >
              {soundOn ? '🔊 Sound' : '🔇 Muted'}
            </button>
            <div className="text-xs sm:text-sm text-slate-500 dark:text-zinc-400 tabular-nums">
              Best ({duration}s): <strong className="text-teal-700 dark:text-teal-400">{bestByMode[duration] || 0} CPS</strong>
            </div>
          </div>
        </div>

        {/* Live Score Bar */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">Time Left</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
              {timeLeft.toFixed(2)}s
            </div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">Clicks</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums mt-1">{clicks}</div>
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-4">
            <div className="text-xs font-medium text-slate-500 dark:text-zinc-400">Score (CPS)</div>
            <div className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400 tabular-nums mt-1">{currentCps}</div>
          </div>
        </div>

        {/* Test Pad or Result Card */}
        {status === 'done' ? (
          <div className="rounded-2xl bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-teal-950/40 dark:via-zinc-900 dark:to-blue-950/30 border-2 border-teal-200 dark:border-teal-500/30 p-8 text-center space-y-4">
            <div className="text-5xl">{rank.emoji}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-400">{rank.title}</div>
            <div className="text-6xl sm:text-7xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">
              {currentCps} <span className="text-2xl text-teal-600 dark:text-teal-400">CPS</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-300">
              You clicked <strong className="text-slate-900 dark:text-zinc-50">{clicks}</strong> times in{' '}
              <strong className="text-slate-900 dark:text-zinc-50">{duration} seconds</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={!canActAfterDone}
                onClick={() => selectMode(duration)}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold text-sm shadow-sm transition-opacity"
              >
                ↻ Try Again
              </button>
              <button
                type="button"
                disabled={!canActAfterDone}
                onClick={downloadResultCard}
                className="min-h-[44px] px-6 py-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 disabled:opacity-50 border border-[#E2E8F0] dark:border-zinc-700 text-slate-800 dark:text-zinc-100 font-semibold text-sm shadow-sm transition-opacity"
              >
                ↓ Download Result Card (PNG)
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={handlePadClick}
            className="w-full min-h-[250px] sm:min-h-[300px] rounded-2xl bg-gradient-to-br from-teal-50/80 via-white to-emerald-50/70 dark:from-zinc-900 dark:via-[#09090B] dark:to-teal-950/30 border-2 border-teal-200 dark:border-zinc-700 hover:border-teal-400 dark:hover:border-teal-500/60 active:scale-[0.99] transition-all flex flex-col items-center justify-center gap-2 cursor-pointer select-none touch-manipulation shadow-inner"
          >
            <span className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-zinc-50">
              {status === 'idle' ? `Click Here to Start (${duration}s)` : 'KEEP CLICKING!'}
            </span>
            <span className="text-sm font-medium text-teal-700 dark:text-teal-400">
              {status === 'idle' ? 'Timer begins on your very first click' : `${clicks} clicks registered`}
            </span>
          </button>
        )}
      </div>
    </ToolPageLayout>
  )
}
