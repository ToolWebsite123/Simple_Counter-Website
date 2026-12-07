import { SITE_URL, SITE_NAME } from '../data/routes'
import { TOOL_CONTENT_DIRS } from '../data/localizedTools'
import { getContent } from '../data/contentStore'
import { TRANSLATIONS } from '../i18n/translations'
import { HOME_FAQS } from '../data/homeFaqs'
import { TALLY_FAQS } from '../data/tallyFaqs'
import { CLICK_FAQS } from '../data/clickFaqs'
import { CPS_FAQS } from '../data/cpsFaqs'
import { TASBIH_FAQS } from '../data/tasbihFaqs'
import { AUTO_FAQS } from '../data/autoFaqs'
import { MULTI_FAQS } from '../data/multiFaqs'
import { PEOPLE_FAQS } from '../data/peopleFaqs'
import { SCORE_FAQS } from '../data/scoreFaqs'
import { SPACEBAR_FAQS } from '../data/spacebarFaqs'
import { REP_FAQS } from '../data/repFaqs'
import { HABIT_FAQS } from '../data/habitFaqs'
import { COUNTDOWN_FAQS } from '../data/countdownFaqs'
import { STOPWATCH_FAQS } from '../data/stopwatchFaqs'
import { WORD_FAQS } from '../data/wordFaqs'
import { RANDOM_NUMBER_FAQS } from '../data/randomNumberFaqs'

// English page path -> the FAQs shown on that page (FAQPage JSON-LD must match the visible FAQs).
const ENGLISH_FAQS = {
  '/': HOME_FAQS,
  '/tally-counter': TALLY_FAQS,
  '/click-counter': CLICK_FAQS,
  '/cps-test': CPS_FAQS,
  '/tasbih-counter': TASBIH_FAQS,
  '/auto-counter': AUTO_FAQS,
  '/multi-counter': MULTI_FAQS,
  '/people-counter': PEOPLE_FAQS,
  '/score-counter': SCORE_FAQS,
  '/spacebar-counter': SPACEBAR_FAQS,
  '/rep-counter': REP_FAQS,
  '/habit-counter': HABIT_FAQS,
  '/countdown-timer': COUNTDOWN_FAQS,
  '/stopwatch': STOPWATCH_FAQS,
  '/word-counter': WORD_FAQS,
  '/random-number': RANDOM_NUMBER_FAQS,
}

// What each tool actually does (SoftwareApplication.featureList). Only used on English pages.
const FEATURES = {
  home: [
    'Count up and down with custom whole-number steps',
    'Set a starting number, minimum limit, and target goal alerts',
    'Create, switch, and organize multiple counters saved in browser storage',
    'Keyboard shortcuts, synthesized sound packs, and fullscreen mode',
    'Activity history, checkpoints, CSV/Excel/PDF export, and JSON backup',
    'Editable or read-only snapshot share links, PNG cards, and offline PWA support',
  ],
  'tally-counter': [
    'Tap anywhere on a large tally zone to add one',
    'Multiple tally tabs with quick switching',
    'Custom step, target alerts, undo and redo',
    'Keyboard shortcuts and fullscreen mode',
    'History with CSV/Excel/PDF export and share links',
  ],
  'click-counter': [
    'Count clicks or taps and subtract mistakes',
    'Live clicks per second (CPS) and peak speed',
    'Undo, reset, and keyboard shortcuts',
    'CSV export of your count history',
  ],
  'tasbih-counter': [
    'Digital tasbeeh with 33, 99, and 100 round targets',
    'Arabic dhikr presets with transliteration and meaning',
    'Ring and bead views with vibration and sound',
    'Rounds and lifetime totals saved on your device',
  ],
  'auto-counter': [
    'Automatic counting at a custom speed from 0.1s to 60s',
    'Count up or down with a custom start and step',
    'Auto-stop at a target value',
  ],
  'multi-counter': [
    'Run 2 to 12 counters side by side',
    'Live grand total across all counters',
    'Custom names and colors, saved layout, CSV export',
  ],
  'people-counter': [
    'Separate In and Out buttons',
    'Live occupancy with a maximum capacity alert',
    'Peak count and session totals',
  ],
  'score-counter': [
    'Scoreboard for two or more teams',
    '+1, +2, +3 and sport presets',
    'Round tracker, game clock, and side swap',
  ],
  'cps-test': [
    'Click speed test in 1, 5, 10, and 60 second modes',
    'Clicks per second result with rank tiers',
    'Downloadable result card image',
  ],
  'spacebar-counter': [
    'Spacebar speed test in 1, 5, 10, and 30 second modes',
    'Free mode for unlimited counting',
    'Hits per second and personal best',
  ],
  'rep-counter': [
    'Count workout reps by tap or Space key',
    'Sets finish at your target rep count',
    'Automatic rest timer between sets',
  ],
  'habit-counter': [
    'Track several daily habits with a daily goal',
    'Streak counter and 14-day history',
    'Private: data stays in your browser',
  ],
  'countdown-timer': [
    'One-tap presets from 1 to 45 minutes or any custom time',
    'Circular progress ring and alarm at zero',
    'Fullscreen mode and +1 minute button',
  ],
  stopwatch: [
    'Stopwatch in hundredths of a second',
    'Lap splits with fastest, slowest, and average lap',
    'Keyboard shortcuts and CSV export',
  ],
  'word-counter': [
    'Count words, characters, sentences, and paragraphs',
    'Reading and speaking time',
    'Character limit presets and keyword density',
    'Text case tools',
  ],
  'random-number': [
    'Random numbers in any range',
    'Up to 50 numbers with optional no repeats',
    'Dice and coin presets with roll history',
  ],
}

export function buildCanonical(path) {
  if (!path || path === '/') return `${SITE_URL}/`
  const normalized = path.replace(/\/+$/, '')
  return `${SITE_URL}${normalized}`
}

function faqPage(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

// /es -> home content, /es/<tool> -> tool content (articles must be preloaded, see contentStore.js)
function localizedFaqs(path) {
  const home = /^\/([a-z]{2})$/.exec(path)
  if (home) return getContent('homeContent', home[1])?.faqs
  const tool = /^\/([a-z]{2})\/([a-z0-9-]+)$/.exec(path)
  if (tool && TOOL_CONTENT_DIRS[tool[2]]) return getContent(TOOL_CONTENT_DIRS[tool[2]], tool[1])?.faqs
  return null
}

export function buildJsonLd(route) {
  if (!route || route.noSchema || route.type === 'embed' || route.type === 'not-found') return []

  const path = route.path || ''
  const url = buildCanonical(path)
  const isHome = path === '/'
  const isLocalizedHome = /^\/[a-z]{2}$/.test(path)
  const schemas = []

  // Organization & WebSite on homepage
  if (isHome) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icons/icon-512.png`,
    })

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      inLanguage: ['en', 'ar', 'es', 'pt', 'tr', 'id', 'ja'],
    })
  }

  // FAQPage (exact match with the FAQs visible on the page)
  const faqs = ENGLISH_FAQS[path] || localizedFaqs(path)
  if (faqs?.length) schemas.push(faqPage(faqs))

  // SoftwareApplication on every tool page
  if (route.type === 'tool') {
    const featureList = route.lang === 'en' ? FEATURES[route.id] : null
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: route.h1,
      url,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Any (Web, iOS, Android, Windows, macOS)',
      inLanguage: route.lang || 'en',
      description: route.description,
      image: `${SITE_URL}${route.ogImage || '/og/number-counter.png'}`,
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      ...(featureList ? { featureList } : {}),
    })
  }

  // BreadcrumbList on inner pages (a home page, English or localized, has no breadcrumb)
  if (!isHome && !isLocalizedHome) {
    const lang = route.lang || 'en'
    const homeName = TRANSLATIONS[lang]?.home || 'Home'
    const homeUrl = lang === 'en' ? `${SITE_URL}/` : `${SITE_URL}/${lang}`
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: homeName, item: homeUrl },
        { '@type': 'ListItem', position: 2, name: route.h1, item: url },
      ],
    })
  }

  return schemas
}
