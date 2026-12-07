import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { encodeCounterShare, decodeCounterShare } from '../src/utils/shareState.js'
import { getLocalDateKey, getLocalDateKeyOffset } from '../src/utils/helpers.js'
import { isLightColor, THEMES } from '../src/data/themes.js'
import { TRANSLATIONS, translateCategory } from '../src/i18n/translations.js'
import { DHIKR_PRESETS, DHIKR_CATEGORIES } from '../src/data/dhikrPresets.js'
import { DHIKR_MEANINGS, getDhikrMeaning } from '../src/data/dhikrMeanings.js'
import { ensureCounterStructure } from '../src/hooks/useCounters.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

test('shareState encodes and decodes ASCII and Urdu/Arabic counters accurately', () => {
  const sample = {
    name: 'تسبیح فاطمہ Counter',
    value: 33,
    settings: {
      step: 5,
      startValue: -10,
      limitsEnabled: true,
      minValue: -10,
      maxValue: 99,
      accentColor: '#059669',
      backgroundColor: '#ecfdf5',
    },
  }

  const roToken = encodeCounterShare(sample, { readonly: true })
  const roDecoded = decodeCounterShare(roToken)
  assert.equal(roDecoded.name, sample.name)
  assert.equal(roDecoded.value, 33)
  assert.equal(roDecoded.readonly, true)
  assert.equal(roDecoded.settings.step, 5)
  assert.equal(roDecoded.settings.startValue, -10)
  assert.equal(roDecoded.settings.limitsEnabled, true)
  assert.equal(roDecoded.settings.minValue, -10)
  assert.equal(roDecoded.settings.maxValue, 99)

  const edToken = encodeCounterShare(sample, { readonly: false })
  const edDecoded = decodeCounterShare(edToken)
  assert.equal(edDecoded.readonly, false)
  assert.equal(decodeCounterShare('!!!invalid-token!!!'), null)
  assert.equal(decodeCounterShare(''), null)
})

test('getLocalDateKey uses local calendar date instead of UTC shift', () => {
  const localMidnight = new Date(2026, 10, 28, 0, 15, 0) // Nov 28, 2026 00:15 local
  assert.equal(getLocalDateKey(localMidnight), '2026-11-28')
  assert.equal(getLocalDateKeyOffset(0, localMidnight), '2026-11-28')
  assert.equal(getLocalDateKeyOffset(1, localMidnight), '2026-11-27')
  assert.equal(getLocalDateKey('invalid-date'), '')
})

test('isLightColor classifies light, dark, shorthand hex, and fallback safely', () => {
  assert.equal(isLightColor('#ffffff'), true)
  assert.equal(isLightColor('#fff'), true)
  assert.equal(isLightColor('#0f172a'), false)
  assert.equal(isLightColor('#000'), false)
  assert.equal(isLightColor('not-a-color'), true)
  assert.ok(THEMES.length >= 10)
})

test('ensureCounterStructure normalizes corrupted or partial counter payloads', () => {
  const c = ensureCounterStructure({
    name: '',
    value: Number.NaN,
    settings: { step: 0, startValue: 'bad', minValue: -5, maxValue: 0 },
    history: Array.from({ length: 600 }, (_, i) => ({ id: i })),
    undoStack: Array.from({ length: 80 }, (_, i) => i),
  })
  assert.equal(c.name, 'Counter')
  assert.equal(c.value, 0)
  assert.equal(c.settings.step, 1)
  assert.equal(c.settings.startValue, 0)
  assert.equal(c.settings.minValue, -5)
  assert.equal(c.settings.maxValue, 0)
  assert.equal(c.history.length, 500)
  assert.equal(c.undoStack.length, 50)
})

test('i18n translations have exact key parity across all locales', () => {
  const enKeys = Object.keys(TRANSLATIONS.en).sort()
  for (const lang of Object.keys(TRANSLATIONS)) {
    if (lang === 'en') continue
    const langKeys = Object.keys(TRANSLATIONS[lang]).sort()
    assert.deepEqual(langKeys, enKeys, `Key mismatch for locale "${lang}"`)
  }
  assert.equal(translateCategory('Core Counters', (k) => TRANSLATIONS.ar[k]), TRANSLATIONS.ar.categoryCore)
})

test('DHIKR_PRESETS contains valid unique presets matching declared categories', () => {
  assert.equal(DHIKR_PRESETS.length, 54)
  const validCategories = new Set(DHIKR_CATEGORIES.map((c) => c.id))
  const seenIds = new Set()
  for (const item of DHIKR_PRESETS) {
    assert.ok(item.id && !seenIds.has(item.id), `Duplicate or missing dhikr id: ${item.id}`)
    seenIds.add(item.id)
    assert.ok(validCategories.has(item.category), `Invalid category for ${item.id}: ${item.category}`)
    assert.ok(item.arabic && item.transliteration && item.urdu, `Missing text for ${item.id}`)
    assert.ok(item.defaultTarget > 0, `Invalid defaultTarget for ${item.id}`)
    assert.ok(getDhikrMeaning(item, 'en'), `Missing English meaning for ${item.id}`)
    assert.equal(getDhikrMeaning(item, 'ar'), '', `Arabic preset should not render a separate Urdu/translation line for ${item.id}`)
    for (const loc of ['es', 'pt', 'tr', 'id', 'ja']) {
      assert.ok(DHIKR_MEANINGS[item.id]?.[loc], `Missing ${loc} meaning for ${item.id}`)
    }
  }
})

test('prerendered dist output (when present) has valid HTML without unreplaced placeholders', () => {
  const distDir = path.join(rootDir, 'dist')
  if (!fs.existsSync(distDir)) return

  const keyFiles = ['index.html', 'tally-counter.html', 'tasbih-counter.html', 'embed.html', '404.html']
  for (const rel of keyFiles) {
    const full = path.join(distDir, rel)
    assert.ok(fs.existsSync(full), `Missing prerendered file: ${rel}`)
    const html = fs.readFileSync(full, 'utf-8')
    assert.equal(html.includes('<!--app-html-->'), false, `Unreplaced <!--app-html--> in ${rel}`)
  }
})

