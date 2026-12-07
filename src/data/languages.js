// Single source of truth for languages and for which localized tool pages exist.
// Used by: Navbar (switcher), Footer, routes.js (generated routes + hreflang), App.jsx (generated routes),
// LocalizedHomeContent and localized tool articles (links to the same-language page when it exists).
//
// To publish a new localized tool page: add the language code to LOCALIZED_TOOL_PAGES[toolId] AFTER the
// translation is finished and reviewed. Nothing else needs to be edited for links,
// hreflang, the language switcher or the sitemap.

export const LANGUAGES = [
  { code: 'en', short: 'EN', nativeName: 'English', dir: 'ltr', enabled: true, homePath: '/' },
  { code: 'es', short: 'ES', nativeName: 'Español', dir: 'ltr', enabled: true, homePath: '/es' },
  { code: 'pt', short: 'PT', nativeName: 'Português', dir: 'ltr', enabled: true, homePath: '/pt' },
  { code: 'ar', short: 'AR', nativeName: 'العربية', dir: 'rtl', enabled: true, homePath: '/ar' },
  { code: 'tr', short: 'TR', nativeName: 'Türkçe', dir: 'ltr', enabled: true, homePath: '/tr' },
  { code: 'id', short: 'ID', nativeName: 'Bahasa Indonesia', dir: 'ltr', enabled: true, homePath: '/id' },
  { code: 'ja', short: 'JA', nativeName: '日本語', dir: 'ltr', enabled: true, homePath: '/ja' },
]

// Localized tool pages that are finished AND tested. They get routes, hreflang, sitemap entries,
// switcher targets and localized internal links. Each one needs src/data/<tool>Content/<lang>.js (article)
// plus its title/description entry in src/data/<tool>Content/meta.js (loaded on demand via src/data/contentStore.js).
export const LOCALIZED_TOOL_PAGES = {
  'tasbih-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'word-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'click-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'tally-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  stopwatch: ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'countdown-timer': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'random-number': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'cps-test': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'score-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'people-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'rep-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'habit-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'spacebar-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'auto-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
  'multi-counter': ['es', 'pt', 'tr', 'id', 'ja', 'ar'],
}

export function hasLocalizedToolPage(toolId, lang) {
  return (LOCALIZED_TOOL_PAGES[toolId] || []).includes(lang)
}

// English tool ids are also the URL slugs ('tasbih-counter' -> /tasbih-counter), except the home page.
export function englishToolPath(toolId) {
  return toolId === 'home' ? '/' : `/${toolId}`
}

// Same-language page if it exists, otherwise the English page (never a 404).
export function localizedToolPath(toolId, lang = 'en') {
  if (lang === 'en') return englishToolPath(toolId)
  if (toolId === 'home') return `/${lang}`
  return hasLocalizedToolPage(toolId, lang) ? `/${lang}/${toolId}` : englishToolPath(toolId)
}

// hreflang set for a tool page: English + every finished language.
export function buildToolAlternates(toolId) {
  const alternates = { en: englishToolPath(toolId) }
  for (const { code } of LANGUAGES) {
    if (code !== 'en' && hasLocalizedToolPage(toolId, code)) alternates[code] = `/${code}/${toolId}`
  }
  return alternates
}

