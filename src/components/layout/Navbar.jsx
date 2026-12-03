import { useState, useEffect, useRef, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ENGLISH_TOOLS, getRouteByPath } from '../../data/routes'
import { useI18n } from '../../i18n/I18nContext'
import { useTheme } from '../../context/ThemeContext'
import { translateCategory } from '../../i18n/translations'
import BrandLogo from './BrandLogo'

const PRIMARY_TOOL_IDS = ['home', 'tally-counter', 'click-counter', 'tasbih-counter']
const MORE_TOOL_CATEGORIES = ['Smart Counters', 'Speed & Fitness', 'Timers', 'Utilities']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [toolsOpen, setToolsOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [installPrompt, setInstallPrompt] = useState(null)

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { lang, t } = useI18n()
  const { isDark, toggleDark } = useTheme()

  const toolsMenuRef = useRef(null)
  const langMenuRef = useRef(null)
  const searchInputRef = useRef(null)

  const currentRoute = getRouteByPath(pathname)
  const alternates = currentRoute?.alternates || { en: '/', ur: '/ur/', ar: '/ar/' }
  const homePath = lang === 'ur' ? '/ur/' : lang === 'ar' ? '/ar/' : '/'

  useEffect(() => {
    setMenuOpen(false)
    setToolsOpen(false)
    setLangOpen(false)
    setSearchOpen(false)
    setSearchQuery('')
  }, [pathname])

  // Global outside-click + Escape + Ctrl/Cmd+K shortcut
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(event.target)) {
        setToolsOpen(false)
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
        setToolsOpen(false)
        setLangOpen(false)
        setMenuOpen(false)
        return
      }
      if (event.key === 'Escape') {
        setToolsOpen(false)
        setLangOpen(false)
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // Capture PWA beforeinstallprompt so users can install app from Navbar
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onBeforeInstall = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    const onInstalled = () => setInstallPrompt(null)
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const handleInstallApp = async () => {
    if (!installPrompt) return
    try {
      await installPrompt.prompt()
      const choice = await installPrompt.userChoice
      if (choice?.outcome === 'accepted') {
        setInstallPrompt(null)
      }
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    if (!menuOpen && !searchOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (searchOpen) {
      setActiveIdx(0)
      setTimeout(() => searchInputRef.current?.focus(), 20)
    }
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [menuOpen, searchOpen])

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return ENGLISH_TOOLS
    return ENGLISH_TOOLS.filter(
      (tool) =>
        tool.navLabel.toLowerCase().includes(q) ||
        tool.h1.toLowerCase().includes(q) ||
        (tool.category || '').toLowerCase().includes(q) ||
        (tool.shortDesc || '').toLowerCase().includes(q)
    )
  }, [searchQuery])

  useEffect(() => {
    setActiveIdx(0)
  }, [searchQuery])

  const primaryLinks =
    lang === 'ur'
      ? [
          { id: 'ur-home', path: '/ur/', label: 'نمبر کاؤنٹر' },
          { id: 'ur-tally', path: '/ur/tally-counter', label: 'ٹیلی کاؤنٹر' },
          { id: 'ur-tasbih', path: '/ur/tasbih-counter', label: 'تسبیح کاؤنٹر' },
          { id: 'multi-counter', path: '/multi-counter', label: 'Multi-Counter' },
        ]
      : lang === 'ar'
      ? [
          { id: 'ar-home', path: '/ar/', label: 'عداد الأرقام' },
          { id: 'ar-tally', path: '/ar/tally-counter', label: 'عداد نقرات' },
          { id: 'ar-tasbih', path: '/ar/tasbih-counter', label: 'مسبحة إلكترونية' },
          { id: 'multi-counter', path: '/multi-counter', label: 'Multi-Counter' },
        ]
      : ENGLISH_TOOLS.filter((r) => PRIMARY_TOOL_IDS.includes(r.id)).map((r) => ({
          id: r.id,
          path: r.path,
          label: r.navLabel,
        }))

  const moreTools = ENGLISH_TOOLS.filter((r) => !PRIMARY_TOOL_IDS.includes(r.id))
  const groupedMoreTools = MORE_TOOL_CATEGORIES.map((category) => ({
    category,
    items: moreTools.filter((tool) => tool.category === category),
  })).filter((group) => group.items.length > 0)

  const languages = [
    { code: 'en', short: 'EN', label: 'English', triggerLabel: 'EN', path: alternates.en || '/', isArabicScript: false },
    { code: 'ur', short: 'UR', label: 'اردو', triggerLabel: 'اردو', path: alternates.ur || '/ur/', isArabicScript: true },
    { code: 'ar', short: 'AR', label: 'العربية', triggerLabel: 'عربي', path: alternates.ar || '/ar/', isArabicScript: true },
  ]
  const activeLanguage = languages.find((item) => item.code === lang) || languages[0]

  const isActive = (p) => {
    const a = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const b = p === '/' ? '/' : p.replace(/\/+$/, '')
    return a === b
  }

  const isMoreToolActive = moreTools.some((tool) => isActive(tool.path))
  const coreSectionLabel =
    lang === 'ur' ? 'بنیادی کاؤنٹرز' : lang === 'ar' ? 'العدادات الأساسية' : 'Core Counters'

  const handleSearchKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => (filteredTools.length ? (i + 1) % filteredTools.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => (filteredTools.length ? (i - 1 + filteredTools.length) % filteredTools.length : 0))
    } else if (e.key === 'Enter' && filteredTools[activeIdx]) {
      e.preventDefault()
      navigate(filteredTools[activeIdx].path)
      setSearchOpen(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#09090B]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-zinc-800/90 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Left: Brand Image Logo */}
          <Link
            to={homePath}
            className="inline-flex items-center shrink-0 min-h-[44px] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            aria-label="Number Counter Home"
          >
            <BrandLogo />
          </Link>

          {/* Center: Desktop Primary Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {primaryLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                  isActive(item.path)
                    ? 'bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 font-semibold'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-100/70 dark:hover:bg-zinc-800/60 font-medium'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* More Tools Dropdown */}
            <div className="relative" ref={toolsMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setToolsOpen((prev) => !prev)
                  setLangOpen(false)
                }}
                className={`px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap inline-flex items-center gap-1.5 transition-colors ${
                  toolsOpen || isMoreToolActive
                    ? 'bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 font-semibold'
                    : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-100/70 dark:hover:bg-zinc-800/60 font-medium'
                }`}
                aria-haspopup="menu"
                aria-expanded={toolsOpen}
              >
                <span>{t('moreTools')}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${toolsOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {toolsOpen && (
                <div
                  role="menu"
                  className="absolute end-0 mt-2.5 w-[410px] rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-3 z-50 space-y-3"
                >
                  {groupedMoreTools.map((group) => (
                    <div key={group.category}>
                      <p className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                        {translateCategory(group.category, t)}
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {group.items.map((tool) => (
                          <Link
                            key={tool.id}
                            to={tool.path}
                            role="menuitem"
                            onClick={() => setToolsOpen(false)}
                            className={`px-3 py-2 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 ${
                              isActive(tool.path)
                                ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                                : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-zinc-50 font-medium'
                            }`}
                          >
                            <span className="truncate">{tool.navLabel}</span>
                            {isActive(tool.path) && (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right: PWA Install + Quick Tool Search (Ctrl+K) + Global Dark Mode + Language Dropdown + Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {installPrompt && (
              <button
                type="button"
                onClick={handleInstallApp}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors whitespace-nowrap"
                title={t('installApp')}
              >
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
                </svg>
                <span>{t('installApp')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setSearchOpen(true)
                setToolsOpen(false)
                setLangOpen(false)
              }}
              className="h-9 px-2.5 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200 inline-flex items-center gap-2 text-xs font-medium transition-colors"
              aria-label="Quick search tools (Ctrl+K)"
              title="Quick Search Tools (Ctrl+K)"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
              </svg>
              <kbd className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-[10px] font-mono text-slate-500 dark:text-zinc-400">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleDark}
              className="w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 flex items-center justify-center transition-colors shrink-0"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? (
                <svg className="w-4 h-4 shrink-0 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setLangOpen((prev) => !prev)
                  setToolsOpen(false)
                }}
                className={`inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                  langOpen
                    ? 'bg-white dark:bg-zinc-900 border-blue-400 dark:border-blue-500 text-slate-900 dark:text-zinc-50 ring-2 ring-blue-500/15'
                    : 'bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
                }`}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label={t('languages')}
              >
                <svg
                  className="w-4 h-4 shrink-0 text-slate-400 dark:text-zinc-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M12 21a9 9 0 100-18 9 9 0 000 18zm0 0c2.25 0 3.75-4.03 3.75-9S14.25 3 12 3m0 18c-2.25 0-3.75-4.03-3.75-9S9.75 3 12 3M3.6 9h16.8M3.6 15h16.8"
                  />
                </svg>
                <span className={activeLanguage.isArabicScript ? 'font-arabic leading-none' : ''}>
                  {activeLanguage.triggerLabel}
                </span>
                <svg
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {langOpen && (
                <div
                  role="menu"
                  aria-label={t('languages')}
                  className="absolute end-0 mt-2 w-48 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-1.5 z-50"
                >
                  <p className="px-2.5 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    {t('languages')}
                  </p>
                  <div className="space-y-0.5">
                    {languages.map((item) => {
                      const selected = lang === item.code
                      return (
                        <Link
                          key={item.code}
                          to={item.path}
                          hrefLang={item.code}
                          role="menuitem"
                          onClick={() => setLangOpen(false)}
                          className={`w-full px-2.5 py-2 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors ${
                            selected
                              ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
                              : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-zinc-50 font-medium'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md tracking-wide ${
                                selected
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400'
                              }`}
                            >
                              {item.short}
                            </span>
                            <span className={item.isArabicScript ? 'font-arabic text-[15px]' : ''}>
                              {item.label}
                            </span>
                          </span>
                          {selected && (
                            <svg
                              className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              aria-hidden="true"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev)
                setLangOpen(false)
                setToolsOpen(false)
              }}
              className={`lg:hidden w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                menuOpen
                  ? 'bg-slate-100 dark:bg-zinc-800 border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-50'
                  : 'bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
              }`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Command Palette Quick Tool Search Modal (Ctrl+K) */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false)
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#E2E8F0] dark:border-zinc-800">
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search any tool (Tasbih, Word Counter, Random, Stopwatch...)"
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
              {filteredTools.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500 dark:text-zinc-400">
                  No matching tools found.
                </div>
              ) : (
                filteredTools.map((tool, idx) => (
                  <button
                    key={tool.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      navigate(tool.path)
                      setSearchOpen(false)
                    }}
                    className={`w-full text-start px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                      idx === activeIdx
                        ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                        : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{tool.navLabel}</div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                        {tool.shortDesc}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 shrink-0">
                      {tool.category}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Backdrop + Drawer */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-x-0 top-14 bottom-0 bg-slate-900/25 dark:bg-black/60 backdrop-blur-[2px] z-30 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="fixed inset-x-0 top-14 z-40 lg:hidden border-b border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-[#111113] shadow-xl max-h-[calc(100vh-3.5rem)] overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 space-y-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2">
                  {coreSectionLabel}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {primaryLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMenuOpen(false)}
                      className={`px-3 py-2.5 min-h-[44px] rounded-xl text-[13px] sm:text-sm border flex items-center justify-between gap-1.5 transition-colors ${
                        isActive(item.path)
                          ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-semibold'
                          : 'bg-slate-50/80 dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 font-medium'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                      {isActive(item.path) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                      )}
                    </Link>
                  ))}
                </div>
              </div>

              {groupedMoreTools.map((group) => (
                <div key={group.category}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2">
                    {translateCategory(group.category, t)}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {group.items.map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.path}
                        onClick={() => setMenuOpen(false)}
                        className={`px-3 py-2.5 min-h-[44px] rounded-xl text-[13px] sm:text-sm border flex items-center justify-between gap-1.5 transition-colors ${
                          isActive(tool.path)
                            ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-semibold'
                            : 'bg-white dark:bg-zinc-900/70 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 font-medium'
                        }`}
                      >
                        <span className="truncate">{tool.navLabel}</span>
                        {isActive(tool.path) && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('about')}
                  </Link>
                  <Link to="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('privacy')}
                  </Link>
                  <Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('contact')}
                  </Link>
                </div>
                {installPrompt && (
                  <button
                    type="button"
                    onClick={() => {
                      handleInstallApp()
                      setMenuOpen(false)
                    }}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                  >
                    ↓ {t('installApp')}
                  </button>
                )}
              </div>
            </div>
          </nav>
        </>
      )}
    </>
  )
}
