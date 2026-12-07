import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function prerenderPreviewPlugin() {
  return {
    name: 'prerender-preview-static',
    configurePreviewServer(server) {
      const distDir = path.resolve(process.cwd(), 'dist')
      server.middlewares.use((req, res, next) => {
        if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) return next()

        const urlPath = decodeURIComponent(req.url.split('?')[0])

        // Mirror hosting 301 redirects for retired Urdu routes
        if (/^\/ur(?:\/.*)?$/.test(urlPath)) {
          const normalized = urlPath.replace(/\/+$/, '')
          const target =
            normalized === '/ur/tally-counter'
              ? '/tally-counter'
              : normalized === '/ur/tasbih-counter'
              ? '/tasbih-counter'
              : '/'
          res.statusCode = 301
          res.setHeader('Location', target)
          res.end()
          return
        }

        // Let exact existing static assets (JS, CSS, PNG, XML, JSON, SVG, etc.) pass through
        const exactFile = path.join(distDir, urlPath)
        if (urlPath !== '/' && fs.existsSync(exactFile) && fs.statSync(exactFile).isFile()) {
          return next()
        }

        // Serve exact prerendered HTML: index.html, <path>.html, or <path>/index.html
        const clean = urlPath.replace(/^\/+|\/+$/g, '')
        const candidates = !clean
          ? [path.join(distDir, 'index.html')]
          : [path.join(distDir, `${clean}.html`), path.join(distDir, clean, 'index.html')]

        for (const file of candidates) {
          if (fs.existsSync(file) && fs.statSync(file).isFile()) {
            res.statusCode = 200
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(fs.readFileSync(file))
            return
          }
        }

        // Serve real HTTP 404 for unknown routes (no 200 SPA soft-404!)
        const notFoundFile = path.join(distDir, '404.html')
        if (fs.existsSync(notFoundFile)) {
          res.statusCode = 404
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(fs.readFileSync(notFoundFile))
          return
        }

        next()
      })
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), prerenderPreviewPlugin()],
  build: isSsrBuild
    ? undefined
    : {
        manifest: true,
        rollupOptions: {
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                if (id.includes('react-router')) return 'router-vendor'
                if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor'
                return 'vendor'
              }
              if (id.includes('src/data/dhikrPresets')) return 'dhikr-data'
              if (
                id.includes('src/components/CounterHistory') ||
                id.includes('src/components/CounterList') ||
                id.includes('src/components/ShareModal') ||
                id.includes('src/components/EmbedModal') ||
                id.includes('src/utils/exportUtils')
              ) {
                return 'counter-tools'
              }
            },
          },
        },
      },
}))
