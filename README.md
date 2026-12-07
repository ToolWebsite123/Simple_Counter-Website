# Number-Counter.com

A fast, prerendered (SSG), offline-capable PWA multi-tool counting hub built with React 18, Vite 5, React Router, and Tailwind CSS.

## Tool Pages

- **Wave 1 (Core):** `/` (Number Counter), `/tally-counter`, `/click-counter`, `/tasbih-counter`
- **Wave 2 (Smart & Speed):** `/auto-counter`, `/multi-counter`, `/people-counter`, `/score-counter`, `/cps-test`
- **Wave 3 (Fitness, Timers & Utilities):** `/spacebar-counter`, `/rep-counter`, `/habit-counter`, `/countdown-timer`, `/stopwatch`, `/word-counter`, `/random-number`
- **Localized Pages:** `/es`, `/pt`, `/ar` (RTL), `/tr`, `/id`, `/ja` home pages plus every tool at `/<lang>/<tool>` (e.g. `/es/tally-counter`)
- **Embed & Trust:** `/embed`, `/about`, `/privacy`, `/contact`

## Key Features

- Build-time SSG prerendering (`scripts/prerender.mjs`) with unique `<title>`, meta description, canonical, OG PNG images, `hreflang`, and JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `BreadcrumbList`)
- Auto-generated `sitemap.xml` with multilingual `xhtml:link` alternates
- Keyboard shortcuts (`Space`/`↑`/`→`/`+`, `↓`/`←`/`−`, `U`/`Ctrl+Z`, `Ctrl+Y`, `F`, `R`) + `Ctrl+K` quick tool command palette
- Custom Start Value, Step, Target/Limits alerts (Web Audio chime + vibration + flash + confetti), 50-step Undo/Redo, 10 color themes + persistent Light/Dark mode, Font Size control, Fullscreen Zen Mode
- History & Stats with local-timezone Daily/Weekly activity charts, 24-hour heatmap, Counts Per Minute (CPM), and CSV / Excel / PDF exports
- Zero-login URL Share Links (editable & read-only across `/` and `/tally-counter`), Embeddable `<iframe>` widget with limits & mute toggle, Screen Wake Lock, Web Speech API Voice Counting, and offline PWA + Install App prompt

## Development, Quality & Build

```bash
cd frontend
npm install
npm run dev       # Local development server
npm run lint      # Static code quality, Tailwind class, import & i18n checks
npm test          # Run unit & smoke tests (Node test runner)
npm run build     # Client build + SSR bundle + SSG prerender + sitemap.xml
npm run preview   # Preview prerendered production build locally
```

See [ROADMAP.md](./ROADMAP.md) for the full product roadmap.
