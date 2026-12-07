import { useEffect } from 'react'
import { SITE_URL, SITE_NAME } from '../data/routes'
import { buildCanonical, buildJsonLd } from './schema'

function setMeta(attr, key, content) {
  if (typeof document === 'undefined' || !content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function removeMeta(attr, key) {
  if (typeof document === 'undefined') return
  document.head.querySelectorAll(`meta[${attr}="${key}"]`).forEach((n) => n.remove())
}

function setLink(rel, href, extra = {}) {
  if (typeof document === 'undefined' || !href) return
  const selectorParts = [`link[rel="${rel}"]`]
  if (extra.hreflang) selectorParts.push(`[hreflang="${extra.hreflang}"]`)
  let el = document.head.querySelector(selectorParts.join(''))
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v))
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function useDocumentHead(route) {
  useEffect(() => {
    if (!route || typeof document === 'undefined') return

    const hasCanonical = Boolean(route.path) && !route.noCanonical
    const canonical = hasCanonical ? buildCanonical(route.path) : null
    const ogImg = `${SITE_URL}${route.ogImage || '/og/number-counter.png'}`

    document.title = route.title
    document.documentElement.lang = route.lang || 'en'
    document.documentElement.dir = route.dir || 'ltr'

    setMeta('name', 'title', route.title)
    if (route.description) {
      setMeta('name', 'description', route.description)
    }

    if (route.noindex) {
      setMeta('name', 'robots', 'noindex, follow')
    } else {
      removeMeta('name', 'robots')
    }

    const ogLocales = { en: 'en_US', ar: 'ar_SA', es: 'es_US', pt: 'pt_BR', tr: 'tr_TR', id: 'id_ID', ja: 'ja_JP' }
    const ogLocale = ogLocales[route.lang] || 'en_US'
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:locale', ogLocale)
    setMeta('property', 'og:title', route.title)
    if (route.description) setMeta('property', 'og:description', route.description)
    setMeta('property', 'og:image', ogImg)
    setMeta('property', 'og:image:alt', route.title)

    // Load Noto Naskh Arabic only when visiting Arabic or Tasbih routes
    const needsArabicFont = route.lang === 'ar' || route.id === 'tasbih-counter' || (route.path || '').endsWith('/tasbih-counter')
    if (needsArabicFont && !document.head.querySelector('link[data-arabic-font="true"]')) {
      const fontLink = document.createElement('link')
      fontLink.rel = 'stylesheet'
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&display=swap'
      fontLink.setAttribute('data-arabic-font', 'true')
      document.head.appendChild(fontLink)
    }
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', route.title)
    if (route.description) setMeta('name', 'twitter:description', route.description)
    setMeta('name', 'twitter:image', ogImg)

    if (canonical) {
      setLink('canonical', canonical)
      setMeta('property', 'og:url', canonical)
      setMeta('name', 'twitter:url', canonical)
    } else {
      document.head.querySelectorAll('link[rel="canonical"]').forEach((n) => n.remove())
      removeMeta('property', 'og:url')
      removeMeta('name', 'twitter:url')
    }

    // Remove previous hreflang tags and re-add only if route defines alternates
    document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((n) => n.remove())
    if (hasCanonical && route.alternates) {
      Object.entries(route.alternates).forEach(([lang, altPath]) => {
        setLink('alternate', buildCanonical(altPath), { hreflang: lang })
      })
      if (route.alternates.en) {
        setLink('alternate', buildCanonical(route.alternates.en), { hreflang: 'x-default' })
      }
    }

    // Replace all JSON-LD scripts (leaving 0 when route.noSchema is true)
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove())
    if (!route.noSchema) {
      const schemas = buildJsonLd(route)
      schemas.forEach((schema) => {
        const script = document.createElement('script')
        script.type = 'application/ld+json'
        script.setAttribute('data-seo-schema', 'true')
        script.textContent = JSON.stringify(schema)
        document.head.appendChild(script)
      })
    }
  }, [route])
}
