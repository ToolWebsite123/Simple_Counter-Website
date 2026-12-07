import { useEffect } from 'react'

/**
 * SSR-safe progressive scroll-reveal observer.
 *
 * - During SSR and initial paint, elements have NO `data-reveal` attribute, so
 *   they render 100% visible (crawlable, zero LCP delay, zero CLS).
 * - After hydration (and on route changes), sections that start below the
 *   viewport fold are marked `data-reveal="pending"` and smoothly revealed to
 *   `data-reveal="visible"` as they scroll into view.
 * - Respects `prefers-reduced-motion: reduce` and includes a safety fallback
 *   so no element can ever remain hidden.
 */
export function useScrollReveal(containerRef, routeKey) {
  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    const root = containerRef.current
    const targets = Array.from(
      root.querySelectorAll('article > div, article > section, [data-reveal-section]')
    )

    if (targets.length === 0) return

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.removeAttribute('data-reveal'))
      return
    }

    const foldY = window.innerHeight * 0.94
    const toObserve = []

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top > foldY) {
        el.setAttribute('data-reveal', 'pending')
        toObserve.push(el)
      } else {
        el.removeAttribute('data-reveal')
      }
    })

    if (toObserve.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -28px 0px',
      }
    )

    toObserve.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      toObserve.forEach((el) => {
        if (el.getAttribute('data-reveal') === 'pending') {
          el.setAttribute('data-reveal', 'visible')
        }
      })
    }
  }, [containerRef, routeKey])
}

