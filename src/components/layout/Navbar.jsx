import { useState, useEffect, useRef, useMemo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ENGLISH_TOOLS, getRouteByPath } from '../../data/routes'
import { LANGUAGES, localizedToolPath } from '../../data/languages'
import { useI18n } from '../../i18n/I18nContext'
import { useTheme } from '../../context/ThemeContext'
import { translateCategory, getToolLabel, getToolShortDesc } from '../../i18n/translations'
import BrandLogo from './BrandLogo'

// Top-level navbar menus. "Counters" merges the Core and Smart groups (8 tools); the others map 1:1.
const NAV_MENUS = [
  { key: 'counters', labelKey: 'counters', sections: ['Core Counters', 'Smart Counters'] },
  { key: 'speed', labelKey: 'categorySpeed', sections: ['Speed & Fitness'] },
  { key: 'timers', labelKey: 'categoryTimers', sections: ['Timers'] },
  { key: 'utilities', labelKey: 'categoryUtilities', sections: ['Utilities'] },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const hoverTimer = useRef(null)
  useEffect(() => () => clearTimeout(hoverTimer.current), [])
  const [langOpen, setLangOpen] = useState(false)
  const [mobileLangOpen, setMobileLangOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [installPrompt, setInstallPrompt] = useState(null)

  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { lang, t } = useI18n()
  const { isDark, toggleDark } = useTheme()

  const toolsMenuRef = useRef(null) // wraps all desktop category menus
  const langMenuRef = useRef(null)
  const langButtonRef = useRef(null)
  const mobileLangButtonRef = useRef(null)
  const searchInputRef = useRef(null)

  const currentRoute = getRouteByPath(pathname)
  const alternates = currentRoute?.alternates || {}
  const activeLanguage = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0]
  const homePath = activeLanguage.enabled ? activeLanguage.homePath : '/'

  useEffect(() => {
    setMenuOpen(false)
    setOpenMenu(null)
    setLangOpen(false)
    setMobileLangOpen(false)
    setSearchOpen(false)
    setSearchQuery('')
  }, [pathname])

  // Global outside-click + Escape + Ctrl/Cmd+K shortcut
  useEffect(() => {
    const handlePointerDown = (event) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(event.target)) {
        setOpenMenu(null)
      }
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((prev) => !prev)
        setOpenMenu(null)
        setLangOpen(false)
        setMenuOpen(false)
        return
      }
      if (event.key === 'Escape') {
        if (langOpen) {
          setLangOpen(false)
          langButtonRef.current?.focus()
          return
        }
        if (mobileLangOpen) {
          setMobileLangOpen(false)
          mobileLangButtonRef.current?.focus()
          return
        }
        setOpenMenu(null)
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
  }, [langOpen, mobileLangOpen])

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
    return ENGLISH_TOOLS.filter((tool) => {
      const locLabel = getToolLabel(tool, lang).toLowerCase()
      const locDesc = getToolShortDesc(tool, lang).toLowerCase()
      return (
        locLabel.includes(q) ||
        locDesc.includes(q) ||
        tool.navLabel.toLowerCase().includes(q) ||
        tool.h1.toLowerCase().includes(q) ||
        (tool.category || '').toLowerCase().includes(q) ||
        (tool.shortDesc || '').toLowerCase().includes(q)
      )
    })
  }, [searchQuery, lang])

  useEffect(() => {
    setActiveIdx(0)
  }, [searchQuery])

  const menus = NAV_MENUS.map((menu) => ({
    ...menu,
    sections: menu.sections.map((category) => ({
      category,
      items: ENGLISH_TOOLS.filter((tool) => tool.category === category),
    })),
  }))

  const getLanguagePath = (item) => alternates[item.code] || item.homePath

  const handleLangMenuKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const menuEl = event.currentTarget
    const items = Array.from(menuEl.querySelectorAll('a[role="menuitem"]'))
    if (items.length === 0) return
    event.preventDefault()
    const currentIndex = items.indexOf(document.activeElement)
    const nextIndex =
      event.key === 'ArrowDown'
        ? currentIndex < 0
          ? 0
          : (currentIndex + 1) % items.length
        : currentIndex <= 0
        ? items.length - 1
        : currentIndex - 1
    items[nextIndex]?.focus()
  }

  const renderLanguageItems = (onSelect) =>
    LANGUAGES.map((item) => {
      const selected = item.enabled && lang === item.code

      if (!item.enabled) {
        return (
          <div
            key={item.code}
            role="menuitem"
            aria-disabled="true"
            className="w-full px-2.5 py-2 rounded-xl text-sm flex items-center justify-between gap-2 text-slate-400 dark:text-zinc-500 cursor-not-allowed select-none"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md tracking-wide bg-slate-100/80 dark:bg-zinc-800/70 text-slate-400 dark:text-zinc-500 shrink-0">
                {item.short}
              </span>
              <span
                lang={item.code}
                dir={item.dir}
                className={item.dir === 'rtl' ? 'font-arabic text-[15px] leading-snug' : 'truncate'}
              >
                {item.nativeName}
              </span>
            </span>
            <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800/80 text-slate-500 dark:text-zinc-400 whitespace-nowrap shrink-0">
              {t('comingSoon')}
            </span>
          </div>
        )
      }

      return (
        <Link
          key={item.code}
          to={getLanguagePath(item)}
          hrefLang={item.code}
          role="menuitem"
          aria-current={selected ? 'true' : undefined}
          onClick={onSelect}
          className={`w-full px-2.5 py-2 rounded-xl text-sm flex items-center justify-between gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
            selected
              ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 font-semibold'
              : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/80 hover:text-slate-900 dark:hover:text-zinc-50 font-medium'
          }`}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md tracking-wide shrink-0 ${
                selected
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400'
              }`}
            >
              {item.short}
            </span>
            <span
              lang={item.code}
              dir={item.dir}
              className={item.dir === 'rtl' ? 'font-arabic text-[15px] leading-snug' : 'truncate'}
            >
              {item.nativeName}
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
    })

  const isActive = (p) => {
    const a = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const b = p === '/' ? '/' : p.replace(/\/+$/, '')
    return a === b
  }

  const isMenuActive = (menu) =>
    menu.sections.some((section) => section.items.some((tool) => isActive(localizedToolPath(tool.id, lang))))

  // Desktop menus open on click, and on hover for mouse users (with a short close delay).
  const hoverOpen = (key) => {
    clearTimeout(hoverTimer.current)
    setOpenMenu(key)
    setLangOpen(false)
  }
  const hoverClose = () => {
    clearTimeout(hoverTimer.current)
    hoverTimer.current = setTimeout(() => setOpenMenu(null), 140)
  }

  const renderToolLink = (tool, { onSelect, withDesc = true } = {}) => {
    const toolPath = localizedToolPath(tool.id, lang)
    const active = isActive(toolPath)
    return (
      <Link
        key={tool.id}
        to={toolPath}
        role="menuitem"
        aria-current={active ? 'page' : undefined}
        onClick={onSelect}
        className={`group block px-3 py-2 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
          active ? 'bg-blue-50 dark:bg-blue-500/15' : 'hover:bg-slate-50 dark:hover:bg-zinc-800/80'
        }`}
      >
        <span
          className={`flex items-center gap-2 text-sm ${
            active
              ? 'text-blue-700 dark:text-blue-300 font-semibold'
              : 'text-slate-800 dark:text-zinc-100 font-medium group-hover:text-blue-700 dark:group-hover:text-blue-300'
          }`}
        >
          <span className="truncate">{getToolLabel(tool, lang)}</span>
          {active && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" aria-hidden="true" />}
        </span>
        {withDesc && (
          <span className="mt-0.5 block text-xs leading-snug text-slate-500 dark:text-zinc-400 line-clamp-2">
            {getToolShortDesc(tool, lang)}
          </span>
        )}
      </Link>
    )
  }

  const handleSearchKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((i) => (filteredTools.length ? (i + 1) % filteredTools.length : 0))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((i) => (filteredTools.length ? (i - 1 + filteredTools.length) % filteredTools.length : 0))
    } else if (e.key === 'Enter' && filteredTools[activeIdx]) {
      e.preventDefault()
      navigate(localizedToolPath(filteredTools[activeIdx].id, lang))
      setSearchOpen(false)
    }
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#09090B]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-zinc-800/90 transition-colors duration-200">
        <div className="max-w-6xl mx-auto px-2.5 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Brand Image Logo */}
          <Link
            to={homePath}
            className="inline-flex items-center min-w-0 shrink min-h-[44px] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
            aria-label={t('homeLinkAria')}
          >
            <BrandLogo />
          </Link>

          {/* Center: Desktop category menus. Panels stay in the HTML (hidden when closed) so every tool link is crawlable. */}
          <nav className="hidden lg:flex items-center gap-1" aria-label={t('navPrimaryAria')} ref={toolsMenuRef}>
            {menus.map((menu) => {
              const open = openMenu === menu.key
              const wide = menu.sections.length > 1
              return (
                <div
                  key={menu.key}
                  className="relative"
                  onMouseEnter={(e) => e.nativeEvent.pointerType !== 'touch' && hoverOpen(menu.key)}
                  onMouseLeave={hoverClose}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu((prev) => (prev === menu.key ? null : menu.key))
                      setLangOpen(false)
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-sm whitespace-nowrap inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                      open || isMenuActive(menu)
                        ? 'bg-slate-100 dark:bg-zinc-800 text-slate-900 dark:text-zinc-50 font-semibold'
                        : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-100 hover:bg-slate-100/70 dark:hover:bg-zinc-800/60 font-medium'
                    }`}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    aria-controls={`nav-menu-${menu.key}`}
                  >
                    <span>{t(menu.labelKey)}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* pt-2 bridges the gap so the menu does not close while the pointer moves down to it */}
                  <div
                    id={`nav-menu-${menu.key}`}
                    hidden={!open}
                    className={`absolute start-0 top-full pt-2 z-50 ${wide ? 'w-[560px]' : 'w-[300px]'}`}
                  >
                    <div
                      role="menu"
                      aria-label={t(menu.labelKey)}
                      className="animate-popover-in rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-2.5"
                    >
                      <div className={wide ? 'grid grid-cols-2 gap-x-2' : ''}>
                        {menu.sections.map((section) => (
                          <div key={section.category}>
                            {wide && (
                              <p className="px-3 pt-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                                {translateCategory(section.category, t)}
                              </p>
                            )}
                            <div className="space-y-0.5">
                              {section.items.map((tool) => renderToolLink(tool, { onSelect: () => setOpenMenu(null) }))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          {/* Right: PWA Install + Quick Tool Search (Ctrl+K) + Global Dark Mode + Language Dropdown + Mobile Hamburger */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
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
                setOpenMenu(null)
                setLangOpen(false)
              }}
              className="w-9 sm:w-auto h-9 px-0 sm:px-2.5 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-200 inline-flex items-center justify-center gap-2 text-xs font-medium transition-colors shrink-0"
              aria-label={t('quickSearchAria')}
              title={t('quickSearchTitle')}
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
              className="group w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-600 dark:text-zinc-300 flex items-center justify-center transition-all active:scale-95 shrink-0"
              aria-label={isDark ? t('switchToLight') : t('switchToDark')}
              aria-pressed={isDark}
              title={isDark ? t('switchToLight') : t('switchToDark')}
            >
              {isDark ? (
                <svg className="w-4 h-4 shrink-0 text-amber-400 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <div
              className="relative hidden lg:block"
              ref={langMenuRef}
              onBlur={(e) => {
                if (langOpen && !e.currentTarget.contains(e.relatedTarget)) {
                  setLangOpen(false)
                }
              }}
            >
              <button
                ref={langButtonRef}
                type="button"
                onClick={() => {
                  setLangOpen((prev) => !prev)
                  setOpenMenu(null)
                }}
                className={`inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-lg border text-sm font-medium transition-all whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
                  langOpen
                    ? 'bg-white dark:bg-zinc-900 border-blue-400 dark:border-blue-500 text-slate-900 dark:text-zinc-50 ring-2 ring-blue-500/15'
                    : 'bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
                }`}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label={t('changeLanguageAria')}
              >
                <svg
                  className="w-4 h-4 shrink-0 text-slate-500 dark:text-zinc-400"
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
                <span>{activeLanguage.short}</span>
                <svg
                  className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 shrink-0 ${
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
                  aria-label={t('changeLanguageAria')}
                  onKeyDown={handleLangMenuKeyDown}
                  className="animate-popover-in absolute end-0 mt-2 w-64 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-xl shadow-slate-900/10 dark:shadow-black/50 p-1.5 z-50"
                >
                  <p className="px-2.5 pt-1 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    {t('languages')}
                  </p>
                  <div className="space-y-0.5">
                    {renderLanguageItems(() => setLangOpen(false))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => {
                  if (prev) setMobileLangOpen(false)
                  return !prev
                })
                setLangOpen(false)
                setOpenMenu(null)
              }}
              className={`lg:hidden w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                menuOpen
                  ? 'bg-slate-100 dark:bg-zinc-800 border-slate-300 dark:border-zinc-700 text-slate-900 dark:text-zinc-50'
                  : 'bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200'
              }`}
              aria-label={menuOpen ? t('closeNavMenuAria') : t('openNavMenuAria')}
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
          className="animate-backdrop-in fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false)
          }}
        >
          <div className="animate-modal-in w-full max-w-lg rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-2xl overflow-hidden">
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
                placeholder={t('quickSearchPlaceholder')}
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400"
                aria-label={t('close')}
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
              {filteredTools.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500 dark:text-zinc-400">
                  {t('noMatchingTools')}
                </div>
              ) : (
                filteredTools.map((tool, idx) => (
                  <button
                    key={tool.id}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      navigate(localizedToolPath(tool.id, lang))
                      setSearchOpen(false)
                    }}
                    className={`w-full text-start px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                      idx === activeIdx
                        ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300'
                        : 'text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold truncate">{getToolLabel(tool, lang)}</div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                        {getToolShortDesc(tool, lang)}
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 shrink-0">
                      {translateCategory(tool.category, t)}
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
            className="animate-backdrop-in fixed inset-x-0 top-14 bottom-0 bg-slate-900/25 dark:bg-black/60 backdrop-blur-[2px] z-30 lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            aria-label={t('mobileNavAria')}
            className="animate-mobile-nav-in fixed inset-x-0 top-14 z-40 lg:hidden border-b border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-[#111113] shadow-xl max-h-[calc(100vh-3.5rem)] overflow-y-auto"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 space-y-5">
              {menus.map((menu) => (
                <div key={menu.key}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-2">
                    {t(menu.labelKey)}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {menu.sections
                      .flatMap((section) => section.items)
                      .map((tool) => {
                        const toolPath = localizedToolPath(tool.id, lang)
                        return (
                          <Link
                            key={tool.id}
                            to={toolPath}
                            onClick={() => setMenuOpen(false)}
                            aria-current={isActive(toolPath) ? 'page' : undefined}
                            className={`px-3 py-2.5 min-h-[44px] rounded-xl text-[13px] sm:text-sm border flex items-center justify-between gap-1.5 transition-colors ${
                              isActive(toolPath)
                                ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-semibold'
                                : 'bg-white dark:bg-zinc-900/70 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-slate-50 dark:hover:bg-zinc-800 font-medium'
                            }`}
                          >
                            <span className="truncate">{getToolLabel(tool, lang)}</span>
                            {isActive(toolPath) && (
                              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" />
                            )}
                          </Link>
                        )
                      })}
                  </div>
                </div>
              ))}

              <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 space-y-2">
                <button
                  ref={mobileLangButtonRef}
                  type="button"
                  onClick={() => setMobileLangOpen((prev) => !prev)}
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-[#E2E8F0] dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-sm font-medium text-slate-700 dark:text-zinc-200 flex items-center justify-between gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
                  aria-haspopup="menu"
                  aria-expanded={mobileLangOpen}
                  aria-label={t('changeLanguageAria')}
                >
                  <span className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4 shrink-0 text-slate-500 dark:text-zinc-400"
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
                    <span>{t('languages')}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300">
                      {activeLanguage.short}
                    </span>
                    <svg
                      className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                        mobileLangOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>

                {mobileLangOpen && (
                  <div
                    role="menu"
                    aria-label={t('changeLanguageAria')}
                    onKeyDown={handleLangMenuKeyDown}
                    className="rounded-xl bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 p-1.5 space-y-0.5"
                  >
                    {renderLanguageItems(() => {
                      setMobileLangOpen(false)
                      setMenuOpen(false)
                    })}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('about')}
                  </Link>
                  <Link to="/privacy" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('privacy')}
                  </Link>
                  <Link to="/terms" onClick={() => setMenuOpen(false)} className="hover:text-blue-600 dark:hover:text-blue-400 py-1">
                    {t('terms')}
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
