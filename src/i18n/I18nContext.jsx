import { createContext, useContext } from 'react'
import { TRANSLATIONS } from './translations'

const I18nContext = createContext({
  lang: 'en',
  dir: 'ltr',
  t: (key) => TRANSLATIONS.en[key] || key,
})

export function I18nProvider({ lang = 'en', dir = 'ltr', children }) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
  const t = (key) => dict[key] ?? TRANSLATIONS.en[key] ?? key

  return (
    <I18nContext.Provider value={{ lang, dir, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  return useContext(I18nContext)
}

