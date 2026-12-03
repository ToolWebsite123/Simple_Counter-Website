// Privacy-friendly optional analytics loader supporting GA4 or Plausible.
// Set VITE_GA_MEASUREMENT_ID or VITE_PLAUSIBLE_DOMAIN in .env to enable.

let initialized = false

export function initAnalytics() {
  if (initialized || typeof window === 'undefined' || typeof document === 'undefined') return
  initialized = true

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
  const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN

  if (gaId) {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`
    document.head.appendChild(script)

    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', gaId, { anonymize_ip: true, send_page_view: false })
  }

  if (plausibleDomain) {
    const script = document.createElement('script')
    script.defer = true
    script.setAttribute('data-domain', plausibleDomain)
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)
  }
}

export function trackPageView(path) {
  if (typeof window === 'undefined') return
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID
  try {
    if (gaId && typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: path || window.location.pathname,
        page_location: window.location.href,
        page_title: document.title,
      })
    }
  } catch {
    // ignore analytics errors
  }
}

export function trackEvent(eventName, props = {}) {
  if (typeof window === 'undefined') return
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, props)
    }
    if (typeof window.plausible === 'function') {
      window.plausible(eventName, { props })
    }
  } catch {
    // Never break counter interaction because of analytics
  }
}
