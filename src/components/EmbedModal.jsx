import { useState, useMemo, useEffect } from 'react'
import { SITE_URL } from '../data/routes'
import { trackEvent } from '../utils/analytics'
import { copyToClipboard } from '../utils/helpers'
import { useI18n } from '../i18n/I18nContext'
import { localizeCounterName } from '../i18n/translations'

function sanitizeDim(val, fallback) {
  const clean = String(val || '').trim().replace(/[^0-9%px]/gi, '')
  return clean || fallback
}

export default function EmbedModal({ counter, onClose }) {
  const { lang, t } = useI18n()
  const [width, setWidth] = useState('360')
  const [height, setHeight] = useState('280')
  const [copyStatus, setCopyStatus] = useState('idle') // 'idle' | 'copied' | 'failed'

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const displayName = localizeCounterName(counter.name || t('defaultCounterName'), lang)

  const embedPath = useMemo(() => {
    const params = new URLSearchParams({
      name: displayName,
      start: String(counter.value ?? 0),
      step: String(counter.settings?.step ?? 1),
      accent: counter.settings?.accentColor || '#2563eb',
      bg: counter.settings?.backgroundColor || '#ffffff',
    })
    if (lang && lang !== 'en') {
      params.set('lang', lang)
    }
    if (counter.settings?.limitsEnabled) {
      params.set('limits', '1')
      params.set('min', String(counter.settings?.minValue ?? 0))
      params.set('max', String(counter.settings?.maxValue ?? 100))
    }
    return `/embed?${params.toString()}`
  }, [counter, displayName, lang])

  const iframeCode = useMemo(() => {
    const fullUrl = `${SITE_URL}${embedPath}`
    const safeW = sanitizeDim(width, '360')
    const safeH = sanitizeDim(height, '280')
    const safeTitle = displayName.replace(/["<>]/g, '')
    const homeHref = lang && lang !== 'en' ? `${SITE_URL}/${lang}` : `${SITE_URL}/`
    return `<iframe src="${fullUrl}" width="${safeW}" height="${safeH}" style="border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;" loading="lazy" title="${safeTitle}"></iframe>\n<p style="font-size:12px;margin-top:4px;">${t('poweredBy')} <a href="${homeHref}" target="_blank" rel="nofollow noopener">Number-Counter.com</a></p>`
  }, [embedPath, width, height, displayName, lang, t])

  const handleCopy = async () => {
    const ok = await copyToClipboard(iframeCode)
    if (ok) {
      setCopyStatus('copied')
      trackEvent('embed_copy')
    } else {
      setCopyStatus('failed')
    }
    setTimeout(() => setCopyStatus('idle'), 2400)
  }

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="animate-modal-in w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">{t('embedCounter')}</h2>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{t('embedSubtitle')}</p>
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

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">{t('widthLabel')}</label>
            <input
              type="text"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">{t('heightLabel')}</label>
            <input
              type="text"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
            />
          </div>
        </div>

        {/* Live Preview */}
        <div className="rounded-2xl border border-[#E2E8F0] dark:border-zinc-800 bg-[#F8FAFC] dark:bg-zinc-950 p-3 flex justify-center overflow-hidden">
          <iframe
            src={embedPath}
            title={t('embedPreviewTitle')}
            style={{ width: '100%', maxWidth: '380px', height: '230px', border: '1px solid #e2e8f0', borderRadius: '14px' }}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">{t('htmlEmbedCodeLabel')}</label>
          <textarea
            readOnly
            rows={4}
            value={iframeCode}
            onFocus={(e) => e.target.select()}
            className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-xs text-blue-700 dark:text-blue-300 font-mono focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full min-h-[44px] py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm transition-colors"
        >
          {copyStatus === 'copied'
            ? t('embedCopied')
            : copyStatus === 'failed'
            ? t('copyFailedCode')
            : t('copyEmbedCode')}
        </button>
      </div>
    </div>
  )
}
