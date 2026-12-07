import { useState, useMemo, useEffect } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import WordContent from '../components/WordContent'
import LocalizedWordContent from '../components/LocalizedWordContent'
import { hasContent } from '../data/contentStore'
import { ROUTE_BY_ID } from '../data/routes'
import { useI18n } from '../i18n/I18nContext'
import { playClickSound } from '../utils/sound'
import { copyToClipboard } from '../utils/helpers'

const STORAGE_KEY = 'word_counter_draft_v1'

const LIMIT_PRESETS = [
  { id: 'none', labelKey: 'wordLimitNone', max: 0, unit: 'chars' },
  { id: 'meta', labelKey: 'wordLimitMeta', max: 160, unit: 'chars' },
  { id: 'x', labelKey: 'wordLimitX', max: 280, unit: 'chars' },
  { id: 'essay', labelKey: 'wordLimitEssay', max: 500, unit: 'words' },
]

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'with', 'this', 'from', 'are', 'was', 'were',
  'have', 'has', 'had', 'not', 'but', 'you', 'your', 'our', 'can', 'will',
  'all', 'one', 'out', 'about', 'into', 'over', 'then', 'than', 'its', 'they',
  'them', 'their', 'what', 'when', 'where', 'which', 'who', 'how', 'more',
])

function formatDuration(minutesFloat, secUnit, minUnit) {
  if (minutesFloat <= 0) return `0${secUnit}`
  const totalSeconds = Math.round(minutesFloat * 60)
  if (totalSeconds < 60) return `${totalSeconds}${secUnit}`
  const mins = Math.floor(totalSeconds / 60)
  const secs = totalSeconds % 60
  return secs > 0 ? `${mins}${minUnit} ${secs}${secUnit}` : `${mins}${minUnit}`
}

function WordCounterInner() {
  const { lang, t } = useI18n()
  const secUnit = t('wordSecUnit')
  const minUnit = t('wordMinUnit')
  const [text, setText] = useState('')
  const [limitId, setLimitId] = useState('none')
  const [copied, setCopied] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [clearedBackup, setClearedBackup] = useState('')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setText(saved)
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, text)
    } catch {
      // ignore
    }
  }, [text, hydrated])

  const stats = useMemo(() => {
    const trimmed = text.trim()
    const wordsList = trimmed ? trimmed.split(/\s+/).filter(Boolean) : []
    const words = wordsList.length
    const chars = text.length
    const charsNoSpaces = text.replace(/\s/g, '').length
    const isJa = lang === 'ja'
    const sentenceRegex = isJa ? /[.!?؟۔。！？]+/ : /[.!?؟۔]+/
    const sentences = trimmed
      ? trimmed.split(sentenceRegex).map((s) => s.trim()).filter(Boolean).length
      : 0
    const paragraphs = trimmed
      ? trimmed.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).length
      : 0
    const hasJapanese = isJa && /[\u3040-\u30FF\u4E00-\u9FFF]/.test(trimmed)
    const readingMinutes = hasJapanese ? charsNoSpaces / 500 : words / 225
    const speakingMinutes = hasJapanese ? charsNoSpaces / 300 : words / 135

    // Top keyword frequency (words >= 3 chars excluding stop words)
    const freq = {}
    for (const raw of wordsList) {
      const clean = raw.toLowerCase().replace(/^[^a-z0-9\u0600-\u06FF]+|[^a-z0-9\u0600-\u06FF]+$/gi, '')
      if (clean.length < 3 || STOP_WORDS.has(clean)) continue
      freq[clean] = (freq[clean] || 0) + 1
    }
    const topKeywords = Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word,
        count,
        pct: words > 0 ? Math.round((count / words) * 100) : 0,
      }))

    return {
      words,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTime: formatDuration(readingMinutes, secUnit, minUnit),
      speakingTime: formatDuration(speakingMinutes, secUnit, minUnit),
      topKeywords,
    }
  }, [text, lang, secUnit, minUnit])

  const activeLimit = LIMIT_PRESETS.find((l) => l.id === limitId) || LIMIT_PRESETS[0]
  const currentForLimit = activeLimit.unit === 'words' ? stats.words : stats.chars
  const limitPct = activeLimit.max > 0 ? Math.min(100, Math.round((currentForLimit / activeLimit.max) * 100)) : 0
  const overLimit = activeLimit.max > 0 && currentForLimit > activeLimit.max

  const transformText = (mode) => {
    if (!text) return
    if (mode === 'upper') setText(text.toUpperCase())
    else if (mode === 'lower') setText(text.toLowerCase())
    else if (mode === 'title') {
      setText(text.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
    } else if (mode === 'clean') {
      setText(text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim())
    }
    if (soundOn) playClickSound('up')
  }

  const handleCopy = async () => {
    if (!text) return
    const ok = await copyToClipboard(text)
    if (ok) {
      setCopied(true)
      if (soundOn) playClickSound('up')
      setTimeout(() => setCopied(false), 1800)
    }
  }

  const handleDownloadTxt = () => {
    if (!text) return
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = t('wordExportFile').replace('{n}', stats.words)
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-4 sm:p-6 space-y-5">
      {/* Live Primary Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t('wordWords'), value: stats.words.toLocaleString(), accent: 'text-blue-600 dark:text-blue-400' },
          { label: t('wordChars'), value: stats.chars.toLocaleString(), accent: 'text-slate-900 dark:text-zinc-50' },
          { label: t('wordNoSpaces'), value: stats.charsNoSpaces.toLocaleString(), accent: 'text-slate-900 dark:text-zinc-50' },
          { label: t('wordSentences'), value: stats.sentences.toLocaleString(), accent: 'text-emerald-600 dark:text-emerald-400' },
        ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/70 border border-[#E2E8F0] dark:border-zinc-800 px-4 py-3 text-center"
            >
              <div className={`text-2xl sm:text-3xl font-extrabold tabular-nums leading-tight ${item.accent}`}>
                {item.value}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Limit Preset Bar & Text Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-3 border-b border-[#E2E8F0] dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-1.5">
            {LIMIT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setLimitId(preset.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                  limitId === preset.id
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'
                }`}
              >
                {t(preset.labelKey)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => transformText('upper')}
              disabled={!text}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 disabled:opacity-40 active:scale-95 transition-all"
              title={t('wordUpperTitle')}
            >
              AA
            </button>
            <button
              type="button"
              onClick={() => transformText('lower')}
              disabled={!text}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 disabled:opacity-40 active:scale-95 transition-all"
              title={t('wordLowerTitle')}
            >
              aa
            </button>
            <button
              type="button"
              onClick={() => transformText('title')}
              disabled={!text}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 disabled:opacity-40 active:scale-95 transition-all"
              title={t('wordTitleCaseTitle')}
            >
              Aa
            </button>
            <button
              type="button"
              onClick={() => transformText('clean')}
              disabled={!text}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 disabled:opacity-40 active:scale-95 transition-all"
            >
              {t('wordTrimSpaces')}
            </button>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300"
              aria-label={t('wordToggleSound')}
              title={t('wordToggleSound')}
            >
              {soundOn ? '🔊' : '🔇'}
            </button>
          </div>
        </div>

        {/* Undo Clear Banner */}
        {clearedBackup && !text && (
          <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 flex items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
            <span>{t('wordTextCleared')}</span>
            <button
              type="button"
              onClick={() => {
                setText(clearedBackup)
                setClearedBackup('')
              }}
              className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold"
            >
              ↶ {t('wordUndoClear')}
            </button>
          </div>
        )}

        {/* Target Limit Progress Bar */}
        {activeLimit.max > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium tabular-nums">
              <span className="text-slate-500 dark:text-zinc-400">{t(activeLimit.labelKey)}</span>
              <span className={overLimit ? 'text-rose-600 dark:text-rose-400 font-semibold' : 'text-slate-700 dark:text-zinc-300'}>
                {currentForLimit.toLocaleString()} / {activeLimit.max.toLocaleString()} ({overLimit ? t('wordOverLimit').replace('{n}', currentForLimit - activeLimit.max) : t('wordLeftLimit').replace('{n}', activeLimit.max - currentForLimit)})
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  overLimit ? 'bg-rose-500' : limitPct >= 85 ? 'bg-amber-500' : 'bg-blue-600'
                }`}
                style={{ width: `${limitPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Text Editor Area */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={9}
          placeholder={t('wordPlaceholder')}
          className="w-full rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 p-4 text-sm sm:text-base text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500 resize-y leading-relaxed"
        />

        {/* Bottom Stats, Actions & Top Keywords */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-500 dark:text-zinc-400 tabular-nums">
            <span>{t('wordParagraphs')}: <strong className="text-slate-800 dark:text-zinc-200">{stats.paragraphs}</strong></span>
            <span>{t('wordReading')}: <strong className="text-slate-800 dark:text-zinc-200">{stats.readingTime}</strong></span>
            <span>{t('wordSpeaking')}: <strong className="text-slate-800 dark:text-zinc-200">{stats.speakingTime}</strong></span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              disabled={!text}
              className="h-9 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-semibold active:scale-95 transition-all"
            >
              {copied ? t('wordCopied') : t('wordCopyText')}
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              disabled={!text}
              className="h-9 px-3.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold disabled:opacity-40 active:scale-95 transition-all"
            >
              {t('wordExportTxt')}
            </button>
            <button
              type="button"
              onClick={() => {
                setClearedBackup(text)
                setText('')
                if (soundOn) playClickSound('reset')
              }}
              disabled={!text}
              className="h-9 px-3.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 dark:hover:border-rose-500/30 text-slate-600 dark:text-zinc-300 hover:text-rose-600 dark:hover:text-rose-400 text-xs font-semibold disabled:opacity-40 active:scale-95 transition-all"
            >
              {t('wordClear')}
            </button>
          </div>
        </div>

        {/* Keyword Density Chips */}
        {stats.topKeywords.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0] dark:border-zinc-800">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2">
              {t('wordTopKeywords')}
            </div>
            <div className="flex flex-wrap gap-2">
              {stats.topKeywords.map((kw) => (
                <span
                  key={kw.word}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800 text-xs tabular-nums"
                >
                  <span className="font-semibold text-slate-800 dark:text-zinc-200">{kw.word}</span>
                  <span className="text-slate-400 dark:text-zinc-500">
                    {kw.count}× ({kw.pct}%)
                  </span>
                </span>
              ))}
            </div>
          </div>
        )}
    </div>
  )
}

export default function WordCounterPage({ routeId = 'word-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['word-counter']
  const isEnglish = route.id === 'word-counter'
  const hasLocalized = hasContent('wordContent', route.lang)
  return (
    <ToolPageLayout route={route} hideRelatedTools>
      <WordCounterInner />
      {isEnglish ? <WordContent /> : hasLocalized ? <LocalizedWordContent lang={route.lang} /> : null}
    </ToolPageLayout>
  )
}

