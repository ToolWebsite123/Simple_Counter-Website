import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'
import { ROUTES, SITE_URL, SITE_NAME } from './data/routes.js'
import { buildCanonical, buildJsonLd } from './seo/schema.js'

export function render(url) {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  )
}

export { ROUTES, SITE_URL, SITE_NAME, buildCanonical, buildJsonLd }

