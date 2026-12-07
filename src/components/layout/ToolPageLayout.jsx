import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import RelatedTools from './RelatedTools'
import { I18nProvider } from '../../i18n/I18nContext'
import { TRANSLATIONS } from '../../i18n/translations'
import { useDocumentHead } from '../../seo/useDocumentHead'
import { useScrollReveal } from '../../hooks/useScrollReveal'

export default function ToolPageLayout({ route, children, showChrome = true, hideRelatedTools = false }) {
  useDocumentHead(route)
  const mainRef = useRef(null)
  useScrollReveal(mainRef, route?.id || route?.path || 'page')

  const lang = route?.lang || 'en'
  const dir = route?.dir || 'ltr'
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en
  const homePath = lang === 'en' ? '/' : `/${lang}`
  const homeLabel = dict.home || 'Home'
  const isHome = route?.path === '/' || /^\/[a-z]{2}\/$/.test(route?.path || '')
  const isToolPage = route?.type === 'tool'
  const heroBadge = dict.heroBadge
  const breadcrumbAria = dict.breadcrumbAria || 'Breadcrumb'

  // Split LTR multi-word headings so the primary accent word gets a crisp Linear/Apple gradient highlight
  const renderStyledHeading = (text) => {
    if (!text || dir === 'rtl') return text
    const trimmed = text.trim()
    if (trimmed.includes('(')) {
      const idx = trimmed.indexOf('(')
      const mainPart = trimmed.slice(0, idx).trim()
      const subPart = trimmed.slice(idx).trim()
      return (
        <>
          <span>{mainPart} </span>
          <span className="hero-gradient-word bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 dark:from-blue-400 dark:via-indigo-300 dark:to-blue-400 bg-clip-text text-transparent font-extrabold">
            {subPart}
          </span>
        </>
      )
    }
    const parts = trimmed.split(/\s+/)
    if (parts.length < 2) {
      return (
        <span className="hero-gradient-word bg-gradient-to-r from-slate-950 via-blue-700 to-indigo-600 dark:from-white dark:via-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
          {trimmed}
        </span>
      )
    }
    const lastWord = parts.pop()
    return (
      <>
        <span>{parts.join(' ')} </span>
        <span className="hero-gradient-word bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-600 dark:from-blue-400 dark:via-indigo-300 dark:to-blue-400 bg-clip-text text-transparent">
          {lastWord}
        </span>
      </>
    )
  }

  return (
    <I18nProvider lang={lang} dir={dir}>
      <div
        className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#09090B] text-slate-900 dark:text-zinc-50 transition-colors duration-200"
        dir={dir}
      >
        {showChrome && <Navbar />}

        <main ref={mainRef} className="flex-1 relative">
          {/* Subtle Ambient Hero Aura (purely decorative, zero layout impact) */}
          {isToolPage && (
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 overflow-hidden" aria-hidden="true">
              <div className="hero-ambient-aura absolute left-1/2 -top-12 w-[min(920px,130vw)] h-64 rounded-full blur-2xl" />
            </div>
          )}

          {/* Bold Editorial Hero Header */}
          {route && (
            <section
              key={route.id || route.path}
              className={`relative z-10 max-w-5xl mx-auto px-4 sm:px-6 ${
                isToolPage
                  ? 'pt-3.5 sm:pt-4 pb-3 sm:pb-3.5 text-center'
                  : 'pt-6 sm:pt-8 pb-4 text-start'
              }`}
            >
              {isToolPage ? (
                <div className="max-w-3xl mx-auto flex flex-col items-center">
                  {/* Compact Eyebrow Pill */}
                  {isHome ? (
                    <span className="animate-hero-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] text-[11px] font-semibold tracking-wide text-slate-600 dark:text-zinc-300 mb-1.5">
                      <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                      </span>
                      <span>{heroBadge}</span>
                    </span>
                  ) : (
                    <nav
                      aria-label={breadcrumbAria}
                      className="animate-hero-badge inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] text-[11px] text-slate-500 dark:text-zinc-400 mb-1.5"
                    >
                      <Link to={homePath} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                        {homeLabel}
                      </Link>
                      <svg
                        className="w-3 h-3 text-slate-300 dark:text-zinc-600 rtl:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span className="text-slate-900 dark:text-zinc-200 font-semibold">
                        {route.h1}
                      </span>
                    </nav>
                  )}

                  {/* Bold Display Heading */}
                  <h1
                    className={`animate-hero-title text-3xl sm:text-4xl md:text-[42px] font-black text-slate-950 dark:text-white ${
                      dir === 'rtl'
                        ? 'leading-snug tracking-normal'
                        : 'leading-[1.08] tracking-[-0.035em]'
                    }`}
                  >
                    {renderStyledHeading(route.h1)}
                  </h1>

                  {route.subtitle && (
                    <p className="animate-hero-sub mt-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-zinc-400 max-w-2xl leading-snug">
                      {route.subtitle}
                    </p>
                  )}
                </div>
              ) : (
                <div className="max-w-3xl">
                  <nav aria-label={breadcrumbAria} className="animate-hero-badge text-xs sm:text-sm text-slate-500 dark:text-zinc-400 mb-2 flex items-center gap-2">
                    <Link to={homePath} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-medium">
                      {homeLabel}
                    </Link>
                    <span aria-hidden="true" className="text-slate-300 dark:text-zinc-700">/</span>
                    <span className="text-slate-800 dark:text-zinc-200 font-medium">{route.h1}</span>
                  </nav>
                  <h1 className="animate-hero-title text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
                    {route.h1}
                  </h1>
                  {route.subtitle && (
                    <p className="animate-hero-sub mt-2 text-sm text-slate-500 dark:text-zinc-400 max-w-2xl leading-relaxed">
                      {route.subtitle}
                    </p>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Primary Interactive Tool Slot */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 motion-content-scope">
            {children}
          </div>

          {/* Related Tools Grid */}
          {!hideRelatedTools && route?.related && <RelatedTools relatedIds={route.related} />}
        </main>

        {showChrome && <Footer />}
      </div>
    </I18nProvider>
  )
}
