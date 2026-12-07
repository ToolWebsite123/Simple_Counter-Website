import { useState, useEffect, useCallback } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import RandomNumberContent from '../components/RandomNumberContent'
import LocalizedRandomNumberContent from '../components/LocalizedRandomNumberContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, triggerVibration } from '../utils/sound'
import { copyToClipboard } from '../utils/helpers'

const STORAGE_KEY = 'random_number_history_v1'
const PREFS_KEY = 'random_number_prefs_v1'

const RANGE_PRESETS = [
  { key: 'rnPresetCoin', min: 0, max: 1 },
  { key: 'rnPresetDice', min: 1, max: 6 },
  { label: '1 – 10', min: 1, max: 10 },
  { label: '1 – 100', min: 1, max: 100 },
  { label: '1 – 1000', min: 1, max: 1000 },
]

export default function RandomNumberPage({ routeId = 'random-number' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['random-number']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <RandomNumberInner />
    </ToolPageLayout>
  )
}

function RandomNumberInner() {
  const { lang, t } = useI18n()
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [minDraft, setMinDraft] = useState('1')
  const [maxDraft, setMaxDraft] = useState('100')
  const [quantity, setQuantity] = useState(1)
  const [noDuplicates, setNoDuplicates] = useState(true)
  const [sortResults, setSortResults] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [results, setResults] = useState([42])
  const [history, setHistory] = useState([])
  const [rolling, setRolling] = useState(false)
  const [copied, setCopied] = useState(false)
  const [warningInfo, setWarningInfo] = useState(null)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(saved)) setHistory(saved.slice(0, 20))

      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null')
      if (prefs && typeof prefs === 'object') {
        if (typeof prefs.min === 'number' && Number.isFinite(prefs.min)) {
          setMin(prefs.min)
          setMinDraft(String(prefs.min))
        }
        if (typeof prefs.max === 'number' && Number.isFinite(prefs.max)) {
          setMax(prefs.max)
          setMaxDraft(String(prefs.max))
        }
        if (typeof prefs.quantity === 'number' && prefs.quantity >= 1) setQuantity(Math.min(50, prefs.quantity))
        if (typeof prefs.noDuplicates === 'boolean') setNoDuplicates(prefs.noDuplicates)
        if (typeof prefs.sortResults === 'boolean') setSortResults(prefs.sortResults)
        if (typeof prefs.soundOn === 'boolean') setSoundOn(prefs.soundOn)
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
        PREFS_KEY,
        JSON.stringify({ min, max, quantity, noDuplicates, sortResults, soundOn })
      )
    } catch {
      // ignore
    }
  }, [hydrated, min, max, quantity, noDuplicates, sortResults, soundOn])

  const generate = useCallback(() => {
    const lo = Math.min(Number(min) || 0, Number(max) || 0)
    const hi = Math.max(Number(min) || 0, Number(max) || 0)
    const rangeSize = hi - lo + 1
    const requestedCount = Math.max(1, Math.min(50, parseInt(quantity, 10) || 1))

    let actualCount = requestedCount
    if (noDuplicates && requestedCount > rangeSize) {
      actualCount = rangeSize
      setWarningInfo({ rangeSize, lo, hi })
    } else {
      setWarningInfo(null)
    }

    setRolling(true)
    if (soundOn) playClickSound('up')
    triggerVibration(14)

    setTimeout(() => {
      let generated = []
      if (noDuplicates) {
        const picked = new Set()
        while (picked.size < actualCount) {
          picked.add(Math.floor(Math.random() * rangeSize) + lo)
        }
        generated = Array.from(picked)
      } else {
        for (let i = 0; i < actualCount; i++) {
          generated.push(Math.floor(Math.random() * rangeSize) + lo)
        }
      }

      if (sortResults) {
        generated.sort((a, b) => a - b)
      }

      setResults(generated)
      setRolling(false)

      const entry = {
        id: `${Date.now()}`,
        values: generated,
        range: `${lo}–${hi}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      }
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 20)
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          // ignore
        }
        return next
      })
    }, 140)
  }, [min, max, quantity, noDuplicates, sortResults, soundOn])

  // Keyboard shortcut: Space or Enter generates (respecting focused buttons/inputs)
  useEffect(() => {
    const onKey = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return
      if (e.key === 'Enter' && ['BUTTON', 'A'].includes(e.target?.tagName)) return
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault()
        generate()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [generate])

  const handleCopy = async () => {
    const ok = await copyToClipboard(results.join(', '))
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const warningText = warningInfo
    ? warningInfo.rangeSize === 1
      ? t('rnUniqueWarnOne', { lo: warningInfo.lo, hi: warningInfo.hi })
      : t('rnUniqueWarn', { count: warningInfo.rangeSize, lo: warningInfo.lo, hi: warningInfo.hi })
    : ''

  return (
    <>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-4 sm:p-6 space-y-5">
        {/* Quick Range Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E2E8F0] dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {RANGE_PRESETS.map((p) => {
              const active = Number(min) === p.min && Number(max) === p.max
              const presetLabel = p.key ? t(p.key) : p.label
              return (
                <button
                  key={p.key || p.label}
                  type="button"
                  onClick={() => {
                    setMin(p.min)
                    setMax(p.max)
                    setMinDraft(String(p.min))
                    setMaxDraft(String(p.max))
                    setWarningInfo(null)
                  }}
                  dir={p.key ? undefined : 'ltr'}
                  className={`min-h-[34px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'
                  }`}
                >
                  {presetLabel}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="min-h-[34px] min-w-[36px] px-2.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
              aria-label={t('swToggleSound')}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[34px] px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 active:scale-95 transition-all"
            >
              {copied ? t('rnCopied') : t('rnCopyResult')}
            </button>
          </div>
        </div>

        {warningText && (
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 text-xs font-medium text-amber-800 dark:text-amber-200">
            ⚠ {warningText}
          </div>
        )}

        {/* Display Stage */}
        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#09090B]/70 border border-[#E2E8F0] dark:border-zinc-800 py-8 px-4 text-center">
          {results.length === 1 ? (
            <div
              dir="ltr"
              className={`text-7xl sm:text-8xl md:text-[6.5rem] font-extrabold tracking-tight leading-none tabular-nums text-blue-600 dark:text-blue-400 transition-all duration-200 ${
                rolling ? 'scale-95 opacity-60' : 'scale-100 opacity-100'
              }`}
              aria-live="polite"
            >
              <span key={rolling ? 'rolling' : results[0]} className={`inline-block ${!rolling ? 'animate-digit-up' : ''}`}>
                {results[0].toLocaleString()}
              </span>
            </div>
          ) : (
            <div
              dir="ltr"
              className={`flex flex-wrap items-center justify-center gap-2.5 max-w-2xl mx-auto transition-opacity ${
                rolling ? 'opacity-50' : 'opacity-100'
              }`}
              aria-live="polite"
            >
              {results.map((val, i) => (
                <span
                  key={`${val}-${i}`}
                  className="px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800 text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 tabular-nums shadow-sm"
                >
                  {val.toLocaleString()}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={generate}
              className="h-12 px-8 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold shadow-md shadow-blue-600/20 active:scale-95 transition-all inline-flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{quantity > 1 ? t('rnGenerateMany', { n: quantity }) : t('rnGenerateOne')}</span>
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-500 dark:text-zinc-400">
              <kbd className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-[10px] font-mono font-medium text-slate-600 dark:text-zinc-300">
                {t('spaceKey')}
              </kbd>
              <span>/</span>
              <kbd className="px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-[10px] font-mono font-medium text-slate-600 dark:text-zinc-300">
                {t('rnEnterKey')}
              </kbd>
              <span>{t('rnToRoll')}</span>
            </span>
          </div>
        </div>

        {/* Range & Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-1.5">{t('rnMinimum')}</label>
            <input
              type="number"
              value={minDraft}
              onChange={(e) => {
                setMinDraft(e.target.value)
                const parsed = parseInt(e.target.value, 10)
                if (Number.isFinite(parsed)) setMin(parsed)
              }}
              onBlur={() => {
                const parsed = parseInt(minDraft, 10)
                if (!Number.isFinite(parsed)) setMinDraft(String(min))
              }}
              className="w-full h-10 px-3 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-1.5">{t('rnMaximum')}</label>
            <input
              type="number"
              value={maxDraft}
              onChange={(e) => {
                setMaxDraft(e.target.value)
                const parsed = parseInt(e.target.value, 10)
                if (Number.isFinite(parsed)) setMax(parsed)
              }}
              onBlur={() => {
                const parsed = parseInt(maxDraft, 10)
                if (!Number.isFinite(parsed)) setMaxDraft(String(max))
              }}
              className="w-full h-10 px-3 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 p-3.5">
            <label className="block text-xs font-semibold text-slate-500 dark:text-zinc-400 mb-1.5">{t('rnQuantity')}</label>
            <input
              type="number"
              min="1"
              max="50"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1)))}
              className="w-full h-10 px-3 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 font-semibold text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-slate-700 dark:text-zinc-300">
          <label className="inline-flex items-center gap-2 min-h-[32px] cursor-pointer">
            <input
              type="checkbox"
              checked={noDuplicates}
              onChange={(e) => setNoDuplicates(e.target.checked)}
              className="w-6 h-6 accent-blue-600 cursor-pointer"
            />
            <span>{t('rnNoDuplicates')}</span>
          </label>
          <label className="inline-flex items-center gap-2 min-h-[32px] cursor-pointer">
            <input
              type="checkbox"
              checked={sortResults}
              onChange={(e) => setSortResults(e.target.checked)}
              className="w-6 h-6 accent-blue-600 cursor-pointer"
            />
            <span>{t('rnSortResults')}</span>
          </label>
        </div>

        {/* Recent Roll History */}
        {history.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                {t('rnRecentRolls', { n: history.length })}
              </span>
              <button
                type="button"
                onClick={() => {
                  setHistory([])
                  try {
                    localStorage.removeItem(STORAGE_KEY)
                  } catch {
                    // ignore
                  }
                }}
                className="min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 dark:text-zinc-400 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 transition-colors"
              >
                {t('rnClearHistory')}
              </button>
            </div>
            <div className="max-h-44 overflow-y-auto space-y-1.5">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 text-xs tabular-nums"
                >
                  <span dir="ltr" className="font-bold text-slate-900 dark:text-zinc-100 truncate">
                    {item.values.join(', ')}
                  </span>
                  <span dir="ltr" className="text-slate-400 dark:text-zinc-500 shrink-0">
                    [{item.range}] · {item.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lang === 'en' ? <RandomNumberContent /> : <LocalizedRandomNumberContent lang={lang} />}
    </>
  )
}
