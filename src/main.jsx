import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App, { preloadPageForPath } from './App.jsx'
import './index.css'
import { initAnalytics } from './utils/analytics'
import { preloadContentForPath } from './data/contentStore'

const rootEl = document.getElementById('root')
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// Load this page's code and translated article first, so hydration matches the prerendered HTML.
Promise.all([preloadContentForPath(window.location.pathname), preloadPageForPath(window.location.pathname)])
  .catch(() => null)
  .then(() => {
    if (rootEl.hasChildNodes() && !rootEl.innerHTML.includes('<!--app-html-->')) {
      ReactDOM.hydrateRoot(rootEl, app)
    } else {
      ReactDOM.createRoot(rootEl).render(app)
    }
  })

// Initialize optional analytics (only loads when env vars are set)
initAnalytics()

// Register PWA Service Worker in production
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})
  })
}
