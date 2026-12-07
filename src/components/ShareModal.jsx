import { useState, useMemo, useEffect } from 'react'
import { buildShareUrl } from '../utils/shareState'
import { trackEvent } from '../utils/analytics'
import { copyToClipboard } from '../utils/helpers'
import { useI18n } from '../i18n/I18nContext'
import { NUMBER_LOCALES, localizeCounterName } from '../i18n/translations'

export default function ShareModal({ counter, onClose }) {
  const { lang, t, formatNumber } = useI18n()
  const [readonly, setReadonly] = useState(false)
  const [cardTheme, setCardTheme] = useState('light') // 'light' | 'dark'
  const [copyStatus, setCopyStatus] = useState('idle') // 'idle' | 'copied' | 'failed'
  const [downloaded, setDownloaded] = useState(false)

  const shareUrl = useMemo(
    () => buildShareUrl(counter, { readonly }),
    [counter, readonly]
  )

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const handleCopy = async () => {
    const ok = await copyToClipboard(shareUrl)
    if (ok) {
      setCopyStatus('copied')
      trackEvent('share', { mode: readonly ? 'readonly' : 'editable' })
    } else {
      setCopyStatus('failed')
    }
    setTimeout(() => setCopyStatus('idle'), 2200)
  }

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${counter.name}: ${formatNumber(counter.value)}`,
          text: `${counter.name}: ${formatNumber(counter.value)}`,
          url: shareUrl,
        })
        trackEvent('share', { mode: 'native' })
      } catch {
        // user dismissed
      }
    }
  }

  const handleDownloadPngCard = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 960
    canvas.height = 540
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const accent = counter.settings?.accentColor || '#2563eb'
    const limitsOn = Boolean(counter.settings?.limitsEnabled)
    const maxVal = Number(counter.settings?.maxValue ?? 100)
    const minVal = Number(counter.settings?.minValue ?? 0)
    const pct = limitsOn && maxVal > minVal ? Math.min(100, Math.max(0, Math.round(((counter.value - minVal) / (maxVal - minVal)) * 100))) : null

    const darkCard = cardTheme === 'dark'

    // Background
    ctx.fillStyle = darkCard ? '#09090b' : '#f8fafc'
    ctx.fillRect(0, 0, 960, 540)

    // Inner Card
    ctx.fillStyle = darkCard ? '#111113' : '#ffffff'
    ctx.strokeStyle = darkCard ? '#27272a' : '#e2e8f0'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(40, 40, 880, 460, 28)
    ctx.fill()
    ctx.stroke()

    // Top Accent Strip inside card
    ctx.fillStyle = accent
    ctx.beginPath()
    ctx.roundRect(40, 40, 880, 10, [28, 28, 0, 0])
    ctx.fill()

    // Brand Eyebrow
    ctx.fillStyle = darkCard ? '#a1a1aa' : '#64748b'
    ctx.font = '600 18px Inter, system-ui, sans-serif'
    ctx.fillText('NUMBER-COUNTER.COM', 84, 106)

    // Date on right
    const dateStr = new Date().toLocaleDateString(NUMBER_LOCALES[lang] || undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    ctx.textAlign = 'right'
    ctx.fillText(dateStr, 876, 106)
    ctx.textAlign = 'left'

    // Counter Name
    ctx.fillStyle = darkCard ? '#fafafa' : '#0f172a'
    ctx.font = '700 34px Inter, system-ui, sans-serif'
    const displayName = localizeCounterName(counter.name || t('defaultCounterName'), lang)
    ctx.fillText(String(displayName).slice(0, 32), 84, 162)

    // Giant Count Value (auto-scales down for long numbers so text never clips)
    const formattedVal = formatNumber(counter.value || 0)
    const numFontSize = formattedVal.length >= 12 ? 78 : formattedVal.length >= 9 ? 104 : 144
    ctx.fillStyle = darkCard && accent.toLowerCase() === '#2563eb' ? '#60a5fa' : accent
    ctx.font = `800 ${numFontSize}px Inter, system-ui, sans-serif`
    ctx.fillText(formattedVal, 84, 336)

    // Optional Progress Bar
    if (limitsOn && pct !== null) {
      ctx.fillStyle = darkCard ? '#27272a' : '#e2e8f0'
      ctx.beginPath()
      ctx.roundRect(84, 378, 792, 14, 7)
      ctx.fill()

      ctx.fillStyle = pct >= 100 ? '#10b981' : accent
      ctx.beginPath()
      ctx.roundRect(84, 378, Math.max(14, Math.round(792 * (pct / 100))), 14, 7)
      ctx.fill()

      ctx.fillStyle = darkCard ? '#d4d4d8' : '#475569'
      ctx.font = '600 20px Inter, system-ui, sans-serif'
      ctx.fillText(`${t('target')}: ${formatNumber(maxVal)} · ${pct}% ${t('shareCompleteLabel')}`, 84, 428)
    } else {
      ctx.fillStyle = darkCard ? '#a1a1aa' : '#64748b'
      ctx.font = '500 20px Inter, system-ui, sans-serif'
      ctx.fillText(`${t('step')}: +${counter.settings?.step || 1}  ·  ${t('shareCardFooter')}`, 84, 424)
    }

    // Footer URL
    ctx.fillStyle = darkCard ? '#71717a' : '#94a3b8'
    ctx.font = '500 17px Inter, system-ui, sans-serif'
    ctx.fillText('https://www.number-counter.com', 84, 466)

    const link = document.createElement('a')
    const slug = String(counter.name || 'counter').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    link.download = `${slug}-${counter.value}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()

    setDownloaded(true)
    trackEvent('share', { mode: 'png_card' })
    setTimeout(() => setDownloaded(false), 2200)
  }

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="animate-modal-in w-full max-w-lg rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">{t('shareCounter')}</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
              {t('shareSubtitle')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 flex items-center justify-center transition-colors"
            aria-label={t('close')}
          >
            ✕
          </button>
        </div>

        {/* Mode Switch */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800">
          <button
            type="button"
            onClick={() => { setReadonly(false); setCopyStatus('idle') }}
            className={`py-2 rounded-lg text-sm font-semibold transition-all ${
              !readonly
                ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
            }`}
          >
            {t('editableLink')}
          </button>
          <button
            type="button"
            onClick={() => { setReadonly(true); setCopyStatus('idle') }}
            className={`py-2 rounded-lg text-sm font-semibold transition-all ${
              readonly
                ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100'
            }`}
          >
            {t('readOnlyLink')}
          </button>
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-xs text-slate-700 dark:text-zinc-300 break-all font-mono select-all">
          {shareUrl}
        </div>

        {/* PNG Card Theme Option */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
          <span className="font-medium">{t('pngCardStyle')}</span>
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setCardTheme('light')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                cardTheme === 'light' ? 'bg-white dark:bg-zinc-800 text-slate-900 dark:text-zinc-100 shadow-sm' : 'text-slate-500'
              }`}
            >
              {t('lightLabel')}
            </button>
            <button
              type="button"
              onClick={() => setCardTheme('dark')}
              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                cardTheme === 'dark' ? 'bg-zinc-900 text-white shadow-sm' : 'text-slate-500'
              }`}
            >
              {t('darkLabel')}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 min-h-[44px] py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm active:scale-95 transition-all"
          >
            {copyStatus === 'copied'
              ? t('linkCopied')
              : copyStatus === 'failed'
              ? t('copyFailedUrl')
              : t('copyShareLink')}
          </button>
          <button
            type="button"
            onClick={handleDownloadPngCard}
            className="min-h-[44px] py-2.5 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-800 dark:text-zinc-100 text-sm font-semibold active:scale-95 transition-all"
          >
            {downloaded ? t('savedPng') : t('pngCardBtn')}
          </button>
          {typeof navigator !== 'undefined' && navigator.share && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="min-h-[44px] py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-800 dark:text-zinc-100 text-sm font-medium transition-colors"
            >
              {t('nativeShareBtn')}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
