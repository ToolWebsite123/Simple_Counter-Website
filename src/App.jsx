import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import ErrorBoundary from './components/ErrorBoundary'
import { trackPageView } from './utils/analytics'

// Wave 1 Core Tool Pages
import HomePage from './pages/HomePage'
import TallyCounterPage from './pages/TallyCounterPage'
import ClickCounterPage from './pages/ClickCounterPage'
import TasbihCounterPage from './pages/TasbihCounterPage'

// Wave 2 Advanced Tool Pages
import AutoCounterPage from './pages/AutoCounterPage'
import MultiCounterPage from './pages/MultiCounterPage'
import PeopleCounterPage from './pages/PeopleCounterPage'
import ScoreCounterPage from './pages/ScoreCounterPage'
import CpsTestPage from './pages/CpsTestPage'

// Wave 3 Niche Tools & Timers
import SpacebarCounterPage from './pages/SpacebarCounterPage'
import RepCounterPage from './pages/RepCounterPage'
import HabitCounterPage from './pages/HabitCounterPage'
import CountdownTimerPage from './pages/CountdownTimerPage'
import StopwatchPage from './pages/StopwatchPage'
import WordCounterPage from './pages/WordCounterPage'
import RandomNumberPage from './pages/RandomNumberPage'

// Embed & Trust Pages
import EmbedPage from './pages/EmbedPage'
import AboutPage from './pages/AboutPage'
import PrivacyPage from './pages/PrivacyPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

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

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <RouteEffects />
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

        {/* Phase 4 — Urdu (/ur/) RTL Routes */}
        <Route path="/ur" element={<HomePage routeId="ur-home" />} />
        <Route path="/ur/" element={<HomePage routeId="ur-home" />} />
        <Route path="/ur/tasbih-counter" element={<TasbihCounterPage routeId="ur-tasbih" />} />
        <Route path="/ur/tally-counter" element={<TallyCounterPage routeId="ur-tally" />} />

        {/* Phase 4 — Arabic (/ar/) RTL Routes */}
        <Route path="/ar" element={<HomePage routeId="ar-home" />} />
        <Route path="/ar/" element={<HomePage routeId="ar-home" />} />
        <Route path="/ar/tasbih-counter" element={<TasbihCounterPage routeId="ar-tasbih" />} />
        <Route path="/ar/tally-counter" element={<TallyCounterPage routeId="ar-tally" />} />

        {/* Embed Widget */}
        <Route path="/embed" element={<EmbedPage />} />

        {/* Trust & AdSense Pages */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
