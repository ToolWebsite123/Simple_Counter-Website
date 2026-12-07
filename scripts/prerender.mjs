import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.resolve(rootDir, 'dist')
const ssrDir = path.resolve(rootDir, 'dist-ssr')
const publicDir = path.resolve(rootDir, 'public')

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildHeadTags(route, { SITE_URL, SITE_NAME, buildCanonical, buildJsonLd }) {
  const hasCanonical = Boolean(route.path) && !route.noCanonical
  const canonical = hasCanonical ? buildCanonical(route.path) : null
  const ogImg = `${SITE_URL}${route.ogImage || '/og/number-counter.png'}`

  const lines = [
    `<title>${escapeHtml(route.title)}</title>`,
    `<meta name="title" content="${escapeHtml(route.title)}" />`,
    `<meta name="description" content="${escapeHtml(route.description)}" />`,
  ]

  if (route.noindex) {
    lines.push('<meta name="robots" content="noindex, follow" />')
  }

  if (canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`)
  }

  const ogLocales = { en: 'en_US', ar: 'ar_SA', es: 'es_US', pt: 'pt_BR', tr: 'tr_TR', id: 'id_ID', ja: 'ja_JP' }
  const ogLocale = ogLocales[route.lang] || 'en_US'
  const needsArabicFont = route.lang === 'ar' || route.id === 'tasbih-counter' || (route.path || '').endsWith('/tasbih-counter')
  const arabicFontHref = 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;700&display=swap'

  lines.push(
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="${ogLocale}" />`,
    ...(canonical ? [`<meta property="og:url" content="${escapeHtml(canonical)}" />`] : []),
    `<meta property="og:title" content="${escapeHtml(route.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImg)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(route.title)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    ...(canonical ? [`<meta name="twitter:url" content="${escapeHtml(canonical)}" />`] : []),
    `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImg)}" />`
  )

  if (needsArabicFont) {
    lines.push(
      `<link rel="preload" as="style" href="${arabicFontHref}" />`,
      `<link rel="stylesheet" data-arabic-font="true" href="${arabicFontHref}" media="print" onload="this.media='all'" />`,
      `<noscript><link rel="stylesheet" href="${arabicFontHref}" /></noscript>`
    )
  }

  if (hasCanonical && route.alternates) {
    for (const [lang, altPath] of Object.entries(route.alternates)) {
      lines.push(`<link rel="alternate" hreflang="${escapeHtml(lang)}" href="${escapeHtml(buildCanonical(altPath))}" />`)
    }
    if (route.alternates.en) {
      lines.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(buildCanonical(route.alternates.en))}" />`)
    }
  }

  if (!route.noSchema) {
    const schemas = buildJsonLd(route)
    for (const schema of schemas) {
      lines.push(`<script type="application/ld+json" data-seo-schema="true">${JSON.stringify(schema)}</script>`)
    }
  }

  return lines.join('\n  ')
}

function buildSitemapXml(routes, { buildCanonical }) {
  const defaultLastmod = '2026-12-06'
  const urls = routes
    .filter((r) => !r.noindex)
    .map((route) => {
      const loc = buildCanonical(route.path)
      const lastmod = route.lastmod || defaultLastmod
      const priority =
        route.path === '/'
          ? '1.0'
          : route.wave === 1 && route.type === 'tool'
          ? '0.9'
          : route.type === 'tool'
          ? '0.8'
          : '0.5'

      const xhtmlLinks = route.alternates
        ? Object.entries(route.alternates)
            .map(
              ([lang, altPath]) =>
                `    <xhtml:link rel="alternate" hreflang="${escapeHtml(lang)}" href="${escapeHtml(buildCanonical(altPath))}" />`
            )
            .concat(
              route.alternates.en
                ? `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(buildCanonical(route.alternates.en))}" />`
                : []
            )
            .join('\n')
        : ''

      return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${escapeHtml(lastmod)}</lastmod>
    <changefreq>${route.type === 'tool' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${priority}</priority>${xhtmlLinks ? '\n' + xhtmlLinks : ''}
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}

// <link rel="modulepreload"> for a page's own code-split chunks (and their imports), so the browser
// fetches them in parallel with the main bundle instead of after it. Skips files the template already preloads.
function modulePreloadTags(srcFiles, manifest, template) {
  const seen = new Set()
  const visit = (key) => {
    const entry = manifest[key]
    if (!entry || seen.has(entry.file)) return
    seen.add(entry.file)
    for (const imp of entry.imports || []) visit(imp)
  }
  srcFiles.forEach(visit)
  return [...seen]
    .filter((file) => !template.includes(`/${file}`))
    .map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`)
    .join('\n  ')
}

function renderTemplate(template, route, appHtml, helpers, preloadTags = '') {
  const headTags = buildHeadTags(route, helpers) + (preloadTags ? `\n  ${preloadTags}` : '')
  return template
    .replace(
      /<html[^>]*>/i,
      `<html lang="${escapeHtml(route.lang || 'en')}" dir="${escapeHtml(route.dir || 'ltr')}">`
    )
    .replace(
      /<!--app-head-start-->[\s\S]*?<!--app-head-end-->/,
      `<!--app-head-start-->\n  ${headTags}\n  <!--app-head-end-->`
    )
    .replace('<!--app-html-->', appHtml)
}

async function run() {
  const templatePath = path.resolve(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')

  const serverEntryPath = path.resolve(ssrDir, 'entry-server.js')
  const serverModule = await import(pathToFileURL(serverEntryPath).href)
  const { render, ROUTES, SITE_URL, SITE_NAME, buildCanonical, buildJsonLd, preloadAllContent, preloadAllPages, pageFileForPath, contentForPath } = serverModule
  // Translated articles are code-split; load them all before rendering so every page is complete.
  // Pages are code-split too.
  await Promise.all([preloadAllContent(), preloadAllPages()])
  const manifest = JSON.parse(fs.readFileSync(path.resolve(distDir, '.vite/manifest.json'), 'utf-8'))
  const preloadLinks = (routePath) => {
    const content = contentForPath(routePath)
    const files = [pageFileForPath(routePath), content && `src/data/${content.folder}/${content.lang}.js`]
    return modulePreloadTags(files.filter(Boolean), manifest, template)
  }
  const helpers = { SITE_URL, SITE_NAME, buildCanonical, buildJsonLd }

  const routesToPrerender = [
    ...ROUTES,
    {
      id: 'embed',
      path: '/embed',
      lang: 'en',
      dir: 'ltr',
      type: 'embed',
      noindex: true,
      noCanonical: true,
      noSchema: true,
      title: 'Embeddable Counter Widget – Number-Counter.com',
      description: 'Embeddable lightweight counter widget powered by Number-Counter.com.',
      ogImage: '/og/number-counter.png',
    },
  ]

  let count = 0
  for (const route of routesToPrerender) {
    const appHtml = render(route.path)
    const html = renderTemplate(template, route, appHtml, helpers, preloadLinks(route.path))

    const isDirIndex = route.path === '/' || route.path.endsWith('/')
    const cleanPath = route.path.replace(/^\/+|\/+$/g, '')
    const outFile = !cleanPath
      ? path.resolve(distDir, 'index.html')
      : isDirIndex
      ? path.resolve(distDir, cleanPath, 'index.html')
      : path.resolve(distDir, `${cleanPath}.html`)

    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, html, 'utf-8')
    count++
  }

  // Prerender dedicated dist/404.html (real HTTP 404 page with noindex, no canonical, no JSON-LD)
  const notFoundMeta = {
    id: 'not-found',
    path: null,
    lang: 'en',
    dir: 'ltr',
    type: 'not-found',
    noindex: true,
    noCanonical: true,
    noSchema: true,
    title: 'Page Not Found | Number-Counter.com',
    description: 'This page could not be found on Number-Counter.com. Pick one of our free online counting tools below.',
    ogImage: '/og/number-counter.png',
  }
  const notFoundHtml = renderTemplate(template, notFoundMeta, render('/404-not-found'), helpers, preloadLinks('/404-not-found'))
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8')
  count++

  // Generate sitemap.xml in both dist/ and public/ (23 indexable URLs only; excludes /embed and 404.html)
  const sitemapXml = buildSitemapXml(ROUTES, { buildCanonical })
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')
  fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8')

  // The build manifest is only needed here; do not deploy it
  fs.rmSync(path.resolve(distDir, '.vite'), { recursive: true, force: true })

  // Clean up temporary SSR build output
  fs.rmSync(ssrDir, { recursive: true, force: true })

  console.log(`Prerendered ${count} static files (including dist/404.html) and generated sitemap.xml (${ROUTES.length} URLs).`)
}

run().catch((err) => {
  console.error('Prerender failed:', err)
  process.exit(1)
})
