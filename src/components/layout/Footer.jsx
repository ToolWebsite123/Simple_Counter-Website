import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getRouteByPath } from '../../data/routes'
import { LANGUAGES } from '../../data/languages'
import { useI18n } from '../../i18n/I18nContext'
import BrandLogo from './BrandLogo'

const COMPANY_LINKS = [
  { path: '/about', labelKey: 'about' },
  { path: '/privacy', labelKey: 'privacy' },
  { path: '/terms', labelKey: 'terms' },
  { path: '/contact', labelKey: 'contact' },
]

const normalizePath = (p) => (p === '/' ? '/' : (p || '/').replace(/\/+$/, '') || '/')

const GlobeIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
      d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.25 0 3.75-4.03 3.75-9S14.25 3 12 3m0 18c-2.25 0-3.75-4.03-3.75-9S9.75 3 12 3M3.6 9h16.8M3.6 15h16.8"
    />
  </svg>
)

// Compact language picker that opens upward. The options are real links (kept in the HTML while hidden).
function FooterLanguagePicker() {
  const { lang, t } = useI18n()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  const alternates = getRouteByPath(pathname)?.alternates || {}
  const active = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0]

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="footer-language-menu"
        aria-label={t('changeLanguageAria')}
        className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-sm font-medium text-slate-700 dark:text-zinc-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
      >
        <GlobeIcon className="w-4 h-4 text-slate-500 dark:text-zinc-400 shrink-0" />
        <span lang={active.code} dir={active.dir} className={active.dir === 'rtl' ? 'font-arabic' : ''}>
          {active.nativeName}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id="footer-language-menu"
        role="menu"
        aria-label={t('languages')}
        hidden={!open}
        className="absolute bottom-full end-0 mb-2 w-56 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-1.5 z-50"
      >
        {LANGUAGES.map((item) => {
          const selected = item.code === lang
          return (
            <Link
              key={item.code}
              to={alternates[item.code] || item.homePath}
              hrefLang={item.code}
              role="menuitem"
              aria-current={selected ? 'true' : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                selected
                  ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                  : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/80 font-medium'
              }`}
            >
              <span lang={item.code} dir={item.dir} className={item.dir === 'rtl' ? 'font-arabic' : ''}>
                {item.nativeName}
              </span>
              <span dir="ltr" className="text-[10px] font-bold tracking-wide text-slate-400 dark:text-zinc-500">
                {item.short}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default function Footer() {
  const { lang, t } = useI18n()
  const { pathname } = useLocation()
  const homePath = lang === 'en' ? '/' : `/${lang}`
  const current = normalizePath(pathname)

  return (
    <footer className="mt-20 border-t border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-[#111113] text-slate-600 dark:text-zinc-400 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <Link
            to={homePath}
            className="inline-flex self-center md:self-auto items-center rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            aria-label={t('homeLinkAria')}
          >
            <BrandLogo size="sm" />
          </Link>

          <nav aria-label={t('footerCompany')}>
            <ul className="flex flex-wrap items-center justify-center gap-x-1 gap-y-1 text-sm">
              {COMPANY_LINKS.map((item, idx) => {
                const active = current === item.path
                return (
                  <li key={item.path} className="flex items-center">
                    {idx > 0 && (
                      <span className="hidden sm:inline text-slate-300 dark:text-zinc-700 select-none" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <Link
                      to={item.path}
                      aria-current={active ? 'page' : undefined}
                      className={`px-2.5 py-2 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                        active
                          ? 'text-blue-600 dark:text-blue-400 font-semibold'
                          : 'text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium'
                      }`}
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="self-center md:self-auto">
            <FooterLanguagePicker />
          </div>
        </div>

        <p className="mt-5 pt-5 border-t border-slate-100 dark:border-zinc-800/80 text-center md:text-start text-xs text-slate-500 dark:text-zinc-400">
          <span dir="ltr">© {new Date().getFullYear()} Number-Counter.com</span>
        </p>
      </div>
    </footer>
  )
}
