import { createContext, useContext } from 'react'
import { TRANSLATIONS, formatLocaleNumber } from './translations'

function interpolate(str, params) {
  if (!params || typeof str !== 'string') return str
  let out = str
  for (const [k, v] of Object.entries(params)) {
    out = out.replaceAll(`{${k}}`, String(v))
  }
  return out
}

const I18nContext = createContext({
  lang: 'en',
  dir: 'ltr',
  t: (key, params) => interpolate(TRANSLATIONS.en[key] || key, params),
  formatNumber: (val) => formatLocaleNumber(val, 'en'),
})

export function I18nProvider({ lang = 'en', dir = 'ltr', children }) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
  const t = (key, params) => interpolate(dict[key] ?? TRANSLATIONS.en[key] ?? key, params)
  const formatNumber = (val) => formatLocaleNumber(val, lang)

  return (
    <I18nContext.Provider value={{ lang, dir, t, formatNumber }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}
