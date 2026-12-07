import { Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ErrorBoundary from './components/ErrorBoundary'
import { trackPageView } from './utils/analytics'
import { LOCALIZED_TOOL_PAGES } from './data/languages'
import { getRouteByPath } from './data/routes'
import { lazyPage } from './utils/lazyPage'

// Every page is its own JS chunk: a visitor downloads only the page they open.
// See utils/lazyPage.jsx for how this stays compatible with prerendering and hydration.
const HomePage = lazyPage(() => import('./pages/HomePage'), 'src/pages/HomePage.jsx')
const TallyCounterPage = lazyPage(() => import('./pages/TallyCounterPage'), 'src/pages/TallyCounterPage.jsx')
const ClickCounterPage = lazyPage(() => import('./pages/ClickCounterPage'), 'src/pages/ClickCounterPage.jsx')
const TasbihCounterPage = lazyPage(() => import('./pages/TasbihCounterPage'), 'src/pages/TasbihCounterPage.jsx')
const AutoCounterPage = lazyPage(() => import('./pages/AutoCounterPage'), 'src/pages/AutoCounterPage.jsx')
const MultiCounterPage = lazyPage(() => import('./pages/MultiCounterPage'), 'src/pages/MultiCounterPage.jsx')
const PeopleCounterPage = lazyPage(() => import('./pages/PeopleCounterPage'), 'src/pages/PeopleCounterPage.jsx')
const ScoreCounterPage = lazyPage(() => import('./pages/ScoreCounterPage'), 'src/pages/ScoreCounterPage.jsx')
const CpsTestPage = lazyPage(() => import('./pages/CpsTestPage'), 'src/pages/CpsTestPage.jsx')
const SpacebarCounterPage = lazyPage(() => import('./pages/SpacebarCounterPage'), 'src/pages/SpacebarCounterPage.jsx')
const RepCounterPage = lazyPage(() => import('./pages/RepCounterPage'), 'src/pages/RepCounterPage.jsx')
const HabitCounterPage = lazyPage(() => import('./pages/HabitCounterPage'), 'src/pages/HabitCounterPage.jsx')
const CountdownTimerPage = lazyPage(() => import('./pages/CountdownTimerPage'), 'src/pages/CountdownTimerPage.jsx')
const StopwatchPage = lazyPage(() => import('./pages/StopwatchPage'), 'src/pages/StopwatchPage.jsx')
const WordCounterPage = lazyPage(() => import('./pages/WordCounterPage'), 'src/pages/WordCounterPage.jsx')
const RandomNumberPage = lazyPage(() => import('./pages/RandomNumberPage'), 'src/pages/RandomNumberPage.jsx')
const EmbedPage = lazyPage(() => import('./pages/EmbedPage'), 'src/pages/EmbedPage.jsx')
const AboutPage = lazyPage(() => import('./pages/AboutPage'), 'src/pages/AboutPage.jsx')
const PrivacyPage = lazyPage(() => import('./pages/PrivacyPage'), 'src/pages/PrivacyPage.jsx')
const TermsPage = lazyPage(() => import('./pages/TermsPage'), 'src/pages/TermsPage.jsx')
const ContactPage = lazyPage(() => import('./pages/ContactPage'), 'src/pages/ContactPage.jsx')
const NotFoundPage = lazyPage(() => import('./pages/NotFoundPage'), 'src/pages/NotFoundPage.jsx')

function RouteEffects() {
  const { pathname, search } = useLocation()
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      trackPageView(`${pathname}${search}`)
    }
  }, [pathname, search])
  return null
}

const TOOL_COMPONENTS = {
  'tasbih-counter': TasbihCounterPage,
  'word-counter': WordCounterPage,
  'click-counter': ClickCounterPage,
  stopwatch: StopwatchPage,
  'countdown-timer': CountdownTimerPage,
  'random-number': RandomNumberPage,
  'tally-counter': TallyCounterPage,
  'cps-test': CpsTestPage,
  'score-counter': ScoreCounterPage,
  'people-counter': PeopleCounterPage,
  'rep-counter': RepCounterPage,
  'habit-counter': HabitCounterPage,
  'spacebar-counter': SpacebarCounterPage,
  'auto-counter': AutoCounterPage,
  'multi-counter': MultiCounterPage,
}

const STATIC_PAGES = {
  about: AboutPage,
  privacy: PrivacyPage,
  terms: TermsPage,
  contact: ContactPage,
}

const ALL_PAGES = [HomePage, EmbedPage, NotFoundPage, ...Object.values(TOOL_COMPONENTS), ...Object.values(STATIC_PAGES)]

// Used by the prerender script: load every page before rendering to HTML.
export function preloadAllPages() {
  return Promise.all(ALL_PAGES.map((Page) => Page.preload()))
}

function pageForPath(pathname) {
  if (pathname === '/embed') return EmbedPage
  const route = getRouteByPath(pathname)
  if (!route) return /^\/ur(\/|$)/.test(pathname) ? HomePage : NotFoundPage
  if (route.id === 'home' || /^[a-z]{2}-home$/.test(route.id)) return HomePage
  if (STATIC_PAGES[route.id]) return STATIC_PAGES[route.id]
  const toolId = route.lang === 'en' ? route.id : route.id.slice(route.lang.length + 1)
  return TOOL_COMPONENTS[toolId] || NotFoundPage
}

// Used by main.jsx: load the page for the current URL before hydrating.
export function preloadPageForPath(pathname) {
  return pageForPath(pathname).preload()
}

// Used by the prerender script to add <link rel="modulepreload"> for the page's own chunk.
export function pageFileForPath(pathname) {
  return pageForPath(pathname).file
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <RouteEffects />
        <Suspense fallback={null}>
        <Routes>
        {/* Wave 1 — Core English Tools */}
        <Route path="/" element={<HomePage routeId="home" />} />
        <Route path="/tally-counter" element={<TallyCounterPage routeId="tally-counter" />} />
        <Route path="/click-counter" element={<ClickCounterPage />} />
        <Route path="/tasbih-counter" element={<TasbihCounterPage routeId="tasbih-counter" />} />

        {/* Wave 2 — Smart & Speed Tools */}
        <Route path="/auto-counter" element={<AutoCounterPage />} />
        <Route path="/multi-counter" element={<MultiCounterPage />} />
        <Route path="/people-counter" element={<PeopleCounterPage />} />
        <Route path="/score-counter" element={<ScoreCounterPage />} />
        <Route path="/cps-test" element={<CpsTestPage />} />

        {/* Wave 3 — Niche Tools & Timers */}
        <Route path="/spacebar-counter" element={<SpacebarCounterPage />} />
        <Route path="/rep-counter" element={<RepCounterPage />} />
        <Route path="/habit-counter" element={<HabitCounterPage />} />
        <Route path="/countdown-timer" element={<CountdownTimerPage />} />
        <Route path="/stopwatch" element={<StopwatchPage />} />
        <Route path="/word-counter" element={<WordCounterPage />} />
        <Route path="/random-number" element={<RandomNumberPage />} />

        {/* Retired Urdu routes -> permanent redirect equivalents */}
        <Route path="/ur" element={<Navigate to="/" replace />} />
        <Route path="/ur/" element={<Navigate to="/" replace />} />
        <Route path="/ur/tasbih-counter" element={<Navigate to="/tasbih-counter" replace />} />
        <Route path="/ur/tally-counter" element={<Navigate to="/tally-counter" replace />} />
        <Route path="/ur/*" element={<Navigate to="/" replace />} />

        {/* Localized Home Routes (canonical without trailing slash; React Router matches /es and /es/, Vercel redirects /es/ -> /es) */}
        <Route path="/es" element={<HomePage routeId="es-home" />} />
        <Route path="/pt" element={<HomePage routeId="pt-home" />} />
        <Route path="/tr" element={<HomePage routeId="tr-home" />} />
        <Route path="/id" element={<HomePage routeId="id-home" />} />
        <Route path="/ja" element={<HomePage routeId="ja-home" />} />

        {/* Phase 4 — Arabic (/ar) RTL Route */}
        <Route path="/ar" element={<HomePage routeId="ar-home" />} />

        {/* Generated Localized Tool Routes (single config in src/data/languages.js) */}
        {Object.entries(LOCALIZED_TOOL_PAGES).flatMap(([toolId, langs]) => {
          const PageComp = TOOL_COMPONENTS[toolId]
          if (!PageComp) return []
          return langs.map((code) => (
            <Route
              key={`${code}-${toolId}`}
              path={`/${code}/${toolId}`}
              element={<PageComp routeId={`${code}-${toolId}`} />}
            />
          ))
        })}

        {/* Embed Widget */}
        <Route path="/embed" element={<EmbedPage />} />

        {/* Trust & Legal Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
        </Suspense>
    </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
