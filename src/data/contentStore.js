// On-demand loading of translated articles (tool pages and localized home pages).
//
// Each src/data/<folder>/<lang>.js file becomes its own small JS chunk, so a visitor downloads only
// the article of the page they open instead of all languages for all tools.
//
// Hydration contract: the prerender script awaits preloadAllContent() before rendering, and main.jsx
// awaits preloadContentForPath() before hydrating, so the first client render sees the same content
// as the prerendered HTML. On client-side navigation, useLocalizedContent() loads the article and
// re-renders when it arrives.
import { useEffect, useReducer } from 'react'
import { TOOL_CONTENT_DIRS } from './localizedTools'

const loaders = import.meta.glob(['./*Content/*.js', '!./*Content/meta.js', '!./homeContent/index.js'])

const cache = {}

function keyFor(folder, lang) {
  return `./${folder}/${lang}.js`
}

function pickExport(mod) {
  return Object.values(mod).find((v) => v && typeof v === 'object') || null
}

export function getContent(folder, lang) {
  return cache[keyFor(folder, lang)] || null
}

export function hasContent(folder, lang) {
  return Boolean(loaders[keyFor(folder, lang)])
}

export function loadContent(folder, lang) {
  const key = keyFor(folder, lang)
  if (cache[key]) return Promise.resolve(cache[key])
  const loader = loaders[key]
  if (!loader) return Promise.resolve(null)
  return loader().then((mod) => {
    cache[key] = pickExport(mod)
    return cache[key]
  })
}

export function preloadAllContent() {
  return Promise.all(
    Object.keys(loaders).map((key) => {
      const [, folder, lang] = /^\.\/([^/]+)\/([^/]+)\.js$/.exec(key)
      return loadContent(folder, lang)
    })
  )
}

// /es -> home article, /es/tally-counter -> tally article. English pages need nothing.
export function contentForPath(pathname) {
  const parts = String(pathname || '/').split('/').filter(Boolean)
  if (parts.length === 1 && /^[a-z]{2}$/.test(parts[0])) return { folder: 'homeContent', lang: parts[0] }
  if (parts.length === 2 && /^[a-z]{2}$/.test(parts[0]) && TOOL_CONTENT_DIRS[parts[1]]) {
    return { folder: TOOL_CONTENT_DIRS[parts[1]], lang: parts[0] }
  }
  return null
}

export function preloadContentForPath(pathname) {
  const target = contentForPath(pathname)
  return target ? loadContent(target.folder, target.lang) : Promise.resolve(null)
}

// Returns the article, or null while it loads during client-side navigation.
export function useLocalizedContent(folder, lang) {
  const [, rerender] = useReducer((x) => x + 1, 0)
  const content = getContent(folder, lang)
  useEffect(() => {
    if (!content && hasContent(folder, lang)) {
      let alive = true
      loadContent(folder, lang).then(() => alive && rerender())
      return () => {
        alive = false
      }
    }
  }, [folder, lang, content])
  return content
}
