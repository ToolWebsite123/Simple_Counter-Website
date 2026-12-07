import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { isLightColor } from '../data/themes'
import { playClickSound, playTargetChime } from '../utils/sound'
import { SITE_URL } from '../data/routes'
import { useDocumentHead } from '../seo/useDocumentHead'
import { TRANSLATIONS, formatLocaleNumber } from '../i18n/translations'

export const EMBED_ROUTE = {
  id: 'embed',
  path: null,
  lang: 'en',
  dir: 'ltr',
  type: 'embed',
  noindex: true,
  noCanonical: true,
  noSchema: true,
  title: 'Embeddable Counter Widget – Number-Counter.com',
  description: 'Embeddable lightweight counter widget powered by Number-Counter.com.',
}

export default function EmbedPage() {
  useDocumentHead(EMBED_ROUTE)

  const [params] = useSearchParams()
  const rawLang = params.get('lang') || 'en'
  const lang = TRANSLATIONS[rawLang] ? rawLang : 'en'
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
  const dir = lang === 'ar' ? 'rtl' : 'ltr'
  const t = (key) => dict[key] ?? TRANSLATIONS.en[key] ?? key

  const name = params.get('name') || t('defaultCounterName')
  const start = parseInt(params.get('start') || '0', 10) || 0
  const step = Math.max(1, parseInt(params.get('step') || '1', 10) || 1)
  const accent = params.get('accent') || '#2563eb'
  const bg = params.get('bg') || '#ffffff'
  const limitsEnabled = params.get('limits') === '1'
  const minVal = parseInt(params.get('min') || '0', 10) || 0
  const rawMax = parseInt(params.get('max') || '100', 10)
  const maxVal = Number.isFinite(rawMax) && rawMax > minVal ? rawMax : minVal + 100
  const light = isLightColor(bg)
  const homeHref = lang === 'en' ? `${SITE_URL}/` : `${SITE_URL}/${lang}`

  const [value, setValue] = useState(start)
  const [soundOn, setSoundOn] = useState(true)

  const atMin = limitsEnabled && value <= minVal
  const atMax = limitsEnabled && value >= maxVal

  const handleDecrement = () => {
    if (atMin) return
    const next = limitsEnabled ? Math.max(minVal, value - step) : value - step
    setValue(next)
    if (soundOn) playClickSound('down')
  }

  const handleIncrement = () => {
    if (atMax) return
    const next = limitsEnabled ? Math.min(maxVal, value + step) : value + step
    setValue(next)
    if (soundOn) {
      if (limitsEnabled && next === maxVal && value < maxVal) {
        playTargetChime()
      } else {
        playClickSound('up')
      }
    }
  }

  return (
    <div
      dir={dir}
      style={{ backgroundColor: bg }}
      className={`min-h-screen w-full flex flex-col items-center justify-between p-4 select-none ${
        light ? 'text-slate-900' : 'text-white'
      }`}
    >
      <div className="w-full flex items-center justify-between gap-2">
        <div className="text-xs font-semibold opacity-75 truncate">{name}</div>
        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          className={`w-7 h-7 rounded-lg text-xs border flex items-center justify-center shrink-0 ${
            light ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-white/10 border-white/15 text-white'
          }`}
          aria-label={soundOn ? t('muteSound') : t('unmuteSound')}
          title={soundOn ? t('muteSound') : t('unmuteSound')}
        >
          {soundOn ? '🔊' : '🔇'}
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 my-2">
        <div className="text-6xl font-extrabold tabular-nums leading-none" style={{ color: accent }}>
          {formatLocaleNumber(value, lang)}
        </div>

        {limitsEnabled && (
          <div className="text-[11px] font-medium opacity-75 tabular-nums">
            {atMax
              ? `✓ ${t('targetReached')} (${formatLocaleNumber(maxVal, lang)})`
              : `${formatLocaleNumber(minVal, lang)} – ${formatLocaleNumber(maxVal, lang)}`}
          </div>
        )}

        <div dir="ltr" className="flex items-center gap-3">
          <button
            type="button"
            disabled={atMin}
            onClick={handleDecrement}
            className={`w-12 h-12 rounded-full text-2xl border flex items-center justify-center active:scale-95 disabled:opacity-35 ${
              light ? 'bg-slate-100 border-slate-200 text-slate-800' : 'bg-white/10 border-white/15 text-white'
            }`}
            aria-label={t('decrement')}
          >
            −
          </button>
          <button
            type="button"
            disabled={atMax}
            onClick={handleIncrement}
            style={{ backgroundColor: accent }}
            className="w-16 h-16 rounded-full text-3xl text-white flex items-center justify-center shadow-lg active:scale-95 disabled:opacity-40"
            aria-label={t('increment')}
          >
            +
          </button>
          <button
            type="button"
            onClick={() => {
              setValue(start)
              if (soundOn) playClickSound('reset')
            }}
            className={`w-12 h-12 rounded-full text-xs font-semibold border flex items-center justify-center active:scale-95 ${
              light ? 'bg-slate-100 border-slate-200 text-slate-700' : 'bg-white/10 border-white/15 text-white'
            }`}
            aria-label={t('reset')}
          >
            ↺
          </button>
        </div>
      </div>

      <div className="text-[11px] opacity-70">
        {t('poweredBy')}{' '}
        <a
          href={homeHref}
          target="_blank"
          rel="nofollow noopener"
          className="hover:opacity-100 underline"
        >
          Number-Counter.com
        </a>
      </div>
    </div>
  )
}
