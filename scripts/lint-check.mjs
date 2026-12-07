import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { TRANSLATIONS } from '../src/i18n/translations.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const srcDir = path.join(rootDir, 'src')

function walk(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walk(full))
    else if (/\.(js|jsx|mjs)$/.test(entry.name)) results.push(full)
  }
  return results
}

const files = walk(srcDir)
const errors = []

const FORBIDDEN_PATTERNS = [
  { regex: /\bdebugger\b/, message: 'Leftover debugger statement' },
  { regex: /\bbackdrop-blur-xs\b/, message: 'Invalid Tailwind v3 class: backdrop-blur-xs' },
  { regex: /\bsm:w-84\b|\bw-84\b/, message: 'Invalid Tailwind v3 class: w-84' },
  { regex: /\bsm:w-68\b|\bsm:h-68\b|\bw-68\b|\bh-68\b/, message: 'Invalid Tailwind v3 class: w-68/h-68' },
]

let allNonTranslationSource = ''

for (const file of files) {
  const content = fs.readFileSync(file, 'utf-8')
  const rel = path.relative(rootDir, file)
  if (!rel.endsWith('translations.js')) {
    allNonTranslationSource += '\n' + content
  } else {
    // Include helper functions (e.g. translateCategory) after TRANSLATIONS object
    const helperIdx = content.indexOf('export function ')
    if (helperIdx !== -1) {
      allNonTranslationSource += '\n' + content.slice(helperIdx)
    }
  }

  const lines = content.split('\n')
  lines.forEach((line, idx) => {
    for (const rule of FORBIDDEN_PATTERNS) {
      if (rule.regex.test(line)) {
        errors.push(`${rel}:${idx + 1} — ${rule.message}`)
      }
    }
  })

  // Verify relative imports resolve to real files
  const importRegex = /from\s+['"](\.[^'"]+)['"]/g
  let match
  while ((match = importRegex.exec(content)) !== null) {
    const specifier = match[1]
    const base = path.resolve(path.dirname(file), specifier)
    const candidates = [base, `${base}.js`, `${base}.jsx`, path.join(base, 'index.js'), path.join(base, 'index.jsx')]
    if (!candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())) {
      errors.push(`${rel} — Unresolved relative import "${specifier}"`)
    }
  }
}

// Verify every translation key in en exists in all other enabled locales and is referenced in src
const enKeys = Object.keys(TRANSLATIONS.en)
const otherLangs = Object.keys(TRANSLATIONS).filter((l) => l !== 'en')
for (const key of enKeys) {
  for (const lang of otherLangs) {
    if (!(key in TRANSLATIONS[lang])) errors.push(`translations.js — Missing "${lang}" key: ${key}`)
  }
  const usedRe = new RegExp(`['"]${key}['"]|\\.${key}\\b`)
  if (!usedRe.test(allNonTranslationSource)) {
    errors.push(`translations.js — Unused translation key: ${key}`)
  }
}

if (errors.length > 0) {
  console.error('Lint check failed:\n' + errors.map((e) => `  - ${e}`).join('\n'))
  process.exit(1)
}

console.log(`Lint check passed across ${files.length} source files (${enKeys.length} i18n keys verified).`)

