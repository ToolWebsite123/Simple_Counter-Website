import { lazy } from 'react'

// A code-split page that still renders synchronously once its chunk is loaded.
//
// - Prerender (SSR) calls preload() on every page first, so renderToString never suspends.
// - main.jsx calls preload() for the current URL before hydrateRoot, so the first client render
//   uses the real component and matches the prerendered HTML.
// - On client-side navigation to a page not loaded yet, React.lazy suspends inside the <Suspense>
//   in App.jsx; React Router runs navigations in a transition, so the old page stays on screen.
// `file` is the page's source path; the prerender script uses it to preload the page's chunk.
export function lazyPage(loader, file) {
  let Loaded = null
  let pending = null

  const preload = () => {
    if (Loaded) return Promise.resolve(Loaded)
    if (!pending) {
      pending = loader().then((mod) => {
        Loaded = mod.default
        return Loaded
      })
    }
    return pending
  }

  const Lazy = lazy(() => preload().then((Component) => ({ default: Component })))

  function Page(props) {
    return Loaded ? <Loaded {...props} /> : <Lazy {...props} />
  }
  Page.preload = preload
  Page.file = file
  return Page
}
