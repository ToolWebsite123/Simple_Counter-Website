import { useState, useEffect, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import ScoreContent from '../components/ScoreContent'
import LocalizedScoreContent from '../components/LocalizedScoreContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, triggerVibration } from '../utils/sound'

const STORAGE_KEY = 'score_counter_v1'
const EXTRA_COLORS = ['#059669', '#d97706', '#7c3aed', '#0891b2']

const SPORT_PRESETS = [
  { id: 'basketball', labelKey: 'scPresetBasketball', increments: [1, 2, 3] },
  { id: 'cricket', labelKey: 'scPresetCricket', increments: [1, 4, 6] },
  { id: 'classic', labelKey: 'scPresetClassic', increments: [1, 5, 10] },
]

function formatMatchClock(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export default function ScoreCounterPage({ routeId = 'score-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['score-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <ScoreCounterInner />
    </ToolPageLayout>
  )
}

function ScoreCounterInner() {
  const { lang, t } = useI18n()
  const [teams, setTeams] = useState(() => [
    { id: 't1', name: t('scHomeTeam'), score: 0, color: '#2563eb' },
    { id: 't2', name: t('scAwayTeam'), score: 0, color: '#dc2626' },
  ])
  const [round, setRound] = useState(1)
  const [sportId, setSportId] = useState('basketball')
  const [scoreHistory, setScoreHistory] = useState([])
  const [clockSec, setClockSec] = useState(0)
  const [clockRunning, setClockRunning] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  const teamsRef = useRef(teams)
  teamsRef.current = teams
  const historyRef = useRef(scoreHistory)
  historyRef.current = scoreHistory

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved?.teams?.length >= 2) {
        setTeams(saved.teams)
        teamsRef.current = saved.teams
        setRound(saved.round || 1)
        if (saved.sportId) setSportId(saved.sportId)
        if (typeof saved.clockSec === 'number' && saved.clockSec >= 0) setClockSec(saved.clockSec)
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ teams, round, sportId, clockSec, soundOn }))
    } catch {
      // ignore
    }
  }, [hydrated, teams, round, sportId, clockSec, soundOn])

  useEffect(() => {
    if (!clockRunning) return
    const id = setInterval(() => setClockSec((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [clockRunning])

  const activeSport = SPORT_PRESETS.find((s) => s.id === sportId) || SPORT_PRESETS[0]

  const addPoints = (id, pts) => {
    const target = teamsRef.current.find((t) => t.id === id)
    if (!target) return
    const nextScore = Math.max(0, target.score + pts)
    if (nextScore !== target.score) {
      setScoreHistory((h) => [...h.slice(-29), { id, prevScore: target.score }])
      setTeams((prev) => prev.map((t) => (t.id === id ? { ...t, score: nextScore } : t)))
    }
    if (soundOn) playClickSound(pts >= 0 ? 'up' : 'down')
    triggerVibration(12)
  }

  const handleUndoPoint = () => {
    const currHist = historyRef.current
    if (currHist.length === 0) return
    const last = currHist[currHist.length - 1]
    setScoreHistory(currHist.slice(0, -1))
    setTeams((tList) => tList.map((t) => (t.id === last.id ? { ...t, score: last.prevScore } : t)))
    if (soundOn) playClickSound('down')
  }

  const swapSides = () => {
    setTeams((prev) => [...prev].reverse())
  }

  const addTeam = () => {
    if (teams.length >= 6) return
    setTeams((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        name: t('scTeamN', { n: prev.length + 1 }),
        score: 0,
        color: EXTRA_COLORS[(prev.length - 2) % EXTRA_COLORS.length],
      },
    ])
  }

  const resetMatch = () => {
    if (!window.confirm(t('scResetConfirm'))) return
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })))
    setRound(1)
    setScoreHistory([])
    setClockRunning(false)
    setClockSec(0)
    if (soundOn) playClickSound('reset')
  }

  const maxScore = Math.max(...teams.map((t) => t.score))
  const leaders = maxScore > 0 ? teams.filter((t) => t.score === maxScore) : []

  return (
    <>
      <div className="space-y-5">
        {/* Match Control Bar + Built-in Match Clock + Sport Presets */}
        <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm px-5 py-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              {/* Round */}
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">{t('scRound')}</span>
                <button
                  type="button"
                  onClick={() => setRound((r) => Math.max(1, r - 1))}
                  className="w-11 h-11 sm:w-8 sm:h-8 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold flex items-center justify-center"
                  aria-label={t('scPrevRound')}
                >
                  −
                </button>
                <span className="text-base font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums w-7 text-center">{round}</span>
                <button
                  type="button"
                  onClick={() => setRound((r) => r + 1)}
                  className="w-11 h-11 sm:w-8 sm:h-8 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 font-bold flex items-center justify-center"
                  aria-label={t('scNextRound')}
                >
                  +
                </button>
              </div>

              {/* Match Clock */}
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800">
                <span dir="ltr" className="font-mono font-bold text-sm text-slate-900 dark:text-zinc-100 tabular-nums">
                  {formatMatchClock(clockSec)}
                </span>
                <button
                  type="button"
                  onClick={() => setClockRunning((r) => !r)}
                  className={`min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-2.5 sm:px-2 py-0.5 rounded-md text-[11px] font-semibold text-white ${
                    clockRunning ? 'bg-amber-600 hover:bg-amber-700' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {clockRunning ? t('scClockPause') : t('scClockStart')}
                </button>
                {clockSec > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setClockRunning(false)
                      setClockSec(0)
                    }}
                    className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 inline-flex items-center justify-center text-[11px] font-semibold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100 px-1"
                    title={t('scResetClock')}
                  >
                    ↺
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSoundOn((s) => !s)}
                className="min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-2.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
                title={t('swToggleSound')}
                aria-label={t('swToggleSound')}
              >
                {soundOn ? '🔊' : '🔇'}
              </button>
              <button
                type="button"
                onClick={handleUndoPoint}
                disabled={scoreHistory.length === 0}
                className="min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 disabled:opacity-35 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              >
                {t('scUndo')}
              </button>
              <button
                type="button"
                onClick={swapSides}
                className="min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              >
                {t('scSwap')}
              </button>
              {teams.length < 6 && (
                <button
                  type="button"
                  onClick={addTeam}
                  className="min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-xs text-white font-semibold shadow-sm"
                >
                  {t('scAddTeam')}
                </button>
              )}
              <button
                type="button"
                onClick={resetMatch}
                className="min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 text-xs font-semibold text-rose-600 dark:text-rose-400"
              >
                {t('scReset')}
              </button>
            </div>
          </div>

          {/* Sport Increment Presets */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#E2E8F0] dark:border-zinc-800">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 me-1">
              {t('scPointPreset')}
            </span>
            {SPORT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSportId(preset.id)}
                className={`min-h-[44px] sm:min-h-0 px-3 sm:px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  sportId === preset.id
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                {t(preset.labelKey)}{' '}
                <span dir="ltr" className="inline-block">
                  ({preset.increments.map((n) => `+${n}`).join('/')})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Team Scoreboards */}
        <div className={`grid grid-cols-1 ${teams.length === 2 ? 'md:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-5`}>
          {teams.map((team) => {
            const isLeader = leaders.length === 1 && leaders[0].id === team.id
            return (
              <div
                key={team.id}
                className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 flex flex-col items-center gap-5 shadow-sm relative"
                style={{ borderTopWidth: '4px', borderTopColor: team.color }}
              >
                {isLeader && (
                  <span className="absolute top-3 end-4 text-xs px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 font-semibold">
                    {t('scLeading')}
                  </span>
                )}

                <div className="flex items-center gap-2 w-full justify-center">
                  <input
                    type="color"
                    value={team.color}
                    onChange={(e) =>
                      setTeams((prev) => prev.map((tm) => (tm.id === team.id ? { ...tm, color: e.target.value } : tm)))
                    }
                    className="w-11 h-11 sm:w-7 sm:h-7 rounded-lg cursor-pointer bg-transparent border border-[#E2E8F0] dark:border-zinc-700 shrink-0"
                  />
                  <input
                    type="text"
                    value={team.name}
                    onChange={(e) =>
                      setTeams((prev) => prev.map((tm) => (tm.id === team.id ? { ...tm, name: e.target.value } : tm)))
                    }
                    className="bg-transparent text-center text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-100 focus:outline-none focus:bg-slate-50 dark:focus:bg-zinc-900 px-2 py-1 rounded-lg max-w-[200px]"
                  />
                  {teams.length > 2 && (
                    <button
                      type="button"
                      onClick={() => {
                        setTeams((prev) => prev.filter((tm) => tm.id !== team.id))
                        setScoreHistory((h) => h.filter((entry) => entry.id !== team.id))
                      }}
                      className="text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-sm transition-colors"
                      aria-label={t('scRemoveTeam')}
                    >
                      ✕
                    </button>
                  )}
                </div>

                <div className="text-8xl sm:text-9xl font-extrabold tabular-nums leading-none" style={{ color: team.color }}>
                  <span key={team.score} className={`inline-block ${team.score !== 0 ? 'animate-digit-up' : ''}`}>
                    {team.score}
                  </span>
                </div>

                <div dir="ltr" className="grid grid-cols-4 gap-2 w-full">
                  <button
                    type="button"
                    onClick={() => addPoints(team.id, -1)}
                    className="min-h-[46px] py-2.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-slate-300 dark:border-zinc-700 hover:border-rose-300 text-base font-bold text-slate-700 dark:text-zinc-200 hover:text-rose-600 active:scale-95 transition-all"
                  >
                    −1
                  </button>
                  {activeSport.increments.map((pts) => (
                    <button
                      key={pts}
                      type="button"
                      onClick={() => addPoints(team.id, pts)}
                      style={{ backgroundColor: team.color }}
                      className="min-h-[46px] py-2.5 rounded-xl text-base font-bold text-white shadow-sm hover:brightness-110 active:scale-95 transition-all"
                    >
                      +{pts}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {lang === 'en' ? <ScoreContent /> : <LocalizedScoreContent lang={lang} />}
    </>
  )
}
