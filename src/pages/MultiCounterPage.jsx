import { useState, useEffect, useMemo } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import MultiContent from '../components/MultiContent'
import LocalizedMultiContent from '../components/LocalizedMultiContent'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound, triggerVibration } from '../utils/sound'

const STORAGE_KEY = 'multi_counter_grid_v1'
const PREFS_KEY = 'multi_counter_prefs_v1'
const CARD_COLORS = ['#2563eb', '#059669', '#4f46e5', '#db2777', '#d97706', '#0891b2', '#7c3aed', '#dc2626']

function buildDefaultCards(t) {
  return [
    { id: 'm-1', name: t('mcDefaultItemA'), value: 0, step: 1, color: '#2563eb' },
    { id: 'm-2', name: t('mcDefaultItemB'), value: 0, step: 1, color: '#059669' },
    { id: 'm-3', name: t('mcDefaultItemC'), value: 0, step: 1, color: '#4f46e5' },
    { id: 'm-4', name: t('mcDefaultItemD'), value: 0, step: 1, color: '#d97706' },
  ]
}

export default function MultiCounterPage({ routeId = 'multi-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['multi-counter']
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <MultiCounterInner />
    </ToolPageLayout>
  )
}

function MultiCounterInner() {
  const { lang, t } = useI18n()
  const [cards, setCards] = useState(() => buildDefaultCards(t))
  const [sortBy, setSortBy] = useState('default') // 'default' | 'highest' | 'name'
  const [soundOn, setSoundOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (Array.isArray(saved) && saved.length > 0) setCards(saved)
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null')
      if (prefs && typeof prefs === 'object') {
        if (['default', 'highest', 'name'].includes(prefs.sortBy)) setSortBy(prefs.sortBy)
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cards))
      localStorage.setItem(PREFS_KEY, JSON.stringify({ sortBy, soundOn }))
    } catch {
      // ignore
    }
  }, [cards, sortBy, soundOn, hydrated])

  const grandTotal = cards.reduce((sum, c) => sum + (Number(c.value) || 0), 0)

  const displayedCards = useMemo(() => {
    const copy = [...cards]
    if (sortBy === 'highest') return copy.sort((a, b) => (b.value || 0) - (a.value || 0))
    if (sortBy === 'name') return copy.sort((a, b) => String(a.name).localeCompare(String(b.name)))
    return copy
  }, [cards, sortBy])

  const updateCard = (id, updater) => {
    setCards((prev) => prev.map((c) => (c.id === id ? updater(c) : c)))
  }

  const addCard = () => {
    if (cards.length >= 12) return
    const nextIdx = cards.length + 1
    setCards((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        name: t('mcCounterN', { n: nextIdx }),
        value: 0,
        step: 1,
        color: CARD_COLORS[(nextIdx - 1) % CARD_COLORS.length],
      },
    ])
  }

  const removeCard = (id) => {
    if (cards.length <= 2) return
    setCards((prev) => prev.filter((c) => c.id !== id))
  }

  const resetAll = () => {
    if (!window.confirm(t('mcResetConfirm'))) return
    setCards((prev) => prev.map((c) => ({ ...c, value: 0 })))
    if (soundOn) playClickSound('reset')
  }

  const exportCsv = () => {
    const lines = [
      t('mcCsvHeader'),
      ...cards.map((c) => {
        const pct = grandTotal > 0 ? ((c.value / grandTotal) * 100).toFixed(1) : '0.0'
        return `"${c.name.replace(/"/g, '""')}",${c.value},${c.step || 1},${pct}%`
      }),
      `"${t('mcGrandTotalWord').replace(/"/g, '""')}",${grandTotal},-,100%`,
    ]
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `multi_counters_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <div className="space-y-5">
        {/* Grand Total Summary Bar */}
        <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {t('mcGrandTotalCount', { n: cards.length })}
            </div>
            <div
              dir="ltr"
              className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums mt-0.5 inline-block"
            >
              {grandTotal.toLocaleString()}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Sort Switcher */}
            <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold">
              {[
                { id: 'default', label: t('mcSortOrder') },
                { id: 'highest', label: t('mcSortHighest') },
                { id: 'name', label: t('mcSortAZ') },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortBy(opt.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg transition-colors ${
                    sortBy === opt.id
                      ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={addCard}
              disabled={cards.length >= 12}
              className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs sm:text-sm font-semibold shadow-sm active:scale-95 transition-all"
            >
              {t('mcAddBtn', { n: cards.length })}
            </button>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="h-10 px-3 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs sm:text-sm font-semibold border border-[#E2E8F0] dark:border-zinc-800"
              title={t('mcToggleSound')}
              aria-label={t('mcToggleSound')}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs sm:text-sm font-semibold border border-[#E2E8F0] dark:border-zinc-800"
            >
              {t('mcCsvBtn')}
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="h-10 px-3.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs sm:text-sm font-semibold border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 dark:hover:border-rose-500/30"
            >
              {t('mcResetAll')}
            </button>
          </div>
        </div>

        {/* Counter Cards Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${cards.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-4`}>
          {displayedCards.map((card) => {
            const rawPct = grandTotal > 0 ? Math.round((card.value / grandTotal) * 100) : 0
            const pct = Math.min(100, Math.max(0, rawPct))
            return (
              <div
                key={card.id}
                className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-5 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                style={{ borderTopWidth: '3px', borderTopColor: card.color }}
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={card.name}
                    onChange={(e) => updateCard(card.id, (c) => ({ ...c, name: e.target.value }))}
                    className="bg-transparent text-slate-900 dark:text-zinc-100 font-bold text-base focus:outline-none focus:bg-slate-50 dark:focus:bg-zinc-900 px-2 py-1 rounded-lg w-full"
                    aria-label={t('mcCounterNameAria')}
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    <input
                      type="color"
                      value={card.color}
                      onChange={(e) => updateCard(card.id, (c) => ({ ...c, color: e.target.value }))}
                      className="w-9 h-9 rounded-lg cursor-pointer bg-transparent border border-[#E2E8F0] dark:border-zinc-700"
                      title={t('mcCardColorTitle')}
                    />
                    {cards.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeCard(card.id)}
                        className="text-slate-500 hover:text-rose-600 dark:text-zinc-400 dark:hover:text-rose-400 w-9 h-9 flex items-center justify-center rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 text-sm transition-colors"
                        aria-label={t('mcRemoveCounter')}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                <div className="text-center py-1 space-y-2">
                  <div
                    dir="ltr"
                    className="text-6xl font-extrabold tabular-nums leading-none"
                    style={{ color: card.color }}
                  >
                    {card.value.toLocaleString()}
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
                      {t('mcPctOfTotal', { pct })}
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden max-w-[180px] mx-auto">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: card.color }}
                      />
                    </div>
                  </div>
                </div>

                {/* Per-Card Quick Step Pills */}
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-xs font-medium text-slate-500 dark:text-zinc-400 me-1">{t('mcStepPrefix')}</span>
                  {[1, 5, 10].map((st) => (
                    <button
                      key={st}
                      type="button"
                      dir="ltr"
                      onClick={() => updateCard(card.id, (c) => ({ ...c, step: st }))}
                      style={(card.step || 1) === st ? { backgroundColor: card.color } : undefined}
                      className={`min-h-[32px] min-w-[38px] px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                        (card.step || 1) === st
                          ? 'text-white border-transparent'
                          : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      +{st}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    dir="ltr"
                    onClick={() => {
                      updateCard(card.id, (c) => ({ ...c, value: c.value - (c.step || 1) }))
                      if (soundOn) playClickSound('down')
                      triggerVibration(8)
                    }}
                    className="h-12 w-14 rounded-xl bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-slate-300 dark:border-zinc-700 hover:border-rose-300 text-2xl text-slate-700 dark:text-zinc-200 hover:text-rose-600 active:scale-95 transition-all"
                    aria-label={t('mcSubtract')}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    dir="ltr"
                    onClick={() => {
                      updateCard(card.id, (c) => ({ ...c, value: c.value + (c.step || 1) }))
                      if (soundOn) playClickSound('up')
                      triggerVibration(12)
                    }}
                    style={{ backgroundColor: card.color }}
                    className="flex-1 h-12 rounded-xl text-2xl font-bold text-white shadow-sm hover:brightness-110 active:scale-95 transition-all"
                    aria-label={t('mcAdd')}
                  >
                    +{card.step || 1}
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCard(card.id, (c) => ({ ...c, value: 0 }))}
                    className="h-12 px-3.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-600 dark:text-zinc-300"
                    title={t('mcResetCardTitle')}
                  >
                    0
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {lang === 'en' ? <MultiContent /> : <LocalizedMultiContent lang={lang} />}
    </>
  )
}
