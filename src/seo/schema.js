import { SITE_URL, SITE_NAME } from '../data/routes'

export function buildCanonical(path) {
  if (!path || path === '/') return `${SITE_URL}/`
  if (path.endsWith('/')) return `${SITE_URL}${path}`
  return `${SITE_URL}${path}`
}

export function buildJsonLd(route) {
  if (!route || route.noSchema || route.type === 'embed' || route.type === 'not-found') return []

  const url = buildCanonical(route.path)
  const schemas = []

  // Organization & WebSite on homepage
  if (route.path === '/') {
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
      inLanguage: ['en', 'ur', 'ar'],
    })
  }

  // SoftwareApplication on every tool page
  if (route.type === 'tool') {
    const isHome = route.path === '/'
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
      ...(isHome ? { isAccessibleForFree: true } : {}),
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: isHome
        ? [
            'Count up and down with custom whole-number steps',
            'Set a starting number, minimum limit, and target goal alerts',
            'Create, switch, and organize multiple counters saved in browser storage',
            'Keyboard shortcuts, synthesized sound packs, and fullscreen mode',
            'Activity history, checkpoints, CSV/Excel/PDF export, and JSON backup',
            'Editable or read-only snapshot share links, PNG cards, and offline PWA support',
          ]
        : [
            'Free online counting up and down',
            'Custom start, target limits, and step increment',
            'Keyboard shortcuts and fullscreen Zen mode',
            'Offline PWA support and localStorage persistence',
            'History statistics, charts, CSV/Excel/PDF export',
            'Zero-login URL share link and embeddable widget',
          ],
    })
  }

  // BreadcrumbList on non-root pages (skip single-item Home-only breadcrumb on English homepage '/')
  if (route.path !== '/') {
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: route.lang === 'ur' ? 'ہوم' : route.lang === 'ar' ? 'الرئيسية' : 'Home',
        item: route.lang === 'ur' ? `${SITE_URL}/ur/` : route.lang === 'ar' ? `${SITE_URL}/ar/` : `${SITE_URL}/`,
      },
    ]

    if (route.path !== '/ur/' && route.path !== '/ar/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: route.h1,
        item: url,
      })
    }

    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    })
  }

  return schemas
}

