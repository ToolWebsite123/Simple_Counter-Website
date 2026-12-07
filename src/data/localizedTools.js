// Registry of translated tool pages.
//
// - Route meta (title, description, h1...) lives in src/data/<tool>Content/meta.js and is loaded eagerly,
//   because the router, navbar and sitemap need it on every page. It is small.
// - The article for one tool in one language lives in src/data/<tool>Content/<lang>.js and is loaded
//   on demand (see src/data/contentStore.js), so a visitor only downloads the article they are reading.
//
// A language only becomes a live page after it is added to LOCALIZED_TOOL_PAGES in languages.js.
import { META as TASBIH_META } from './tasbihContent/meta'
import { META as WORD_META } from './wordContent/meta'
import { META as CLICK_META } from './clickContent/meta'
import { META as TALLY_META } from './tallyContent/meta'
import { META as STOPWATCH_META } from './stopwatchContent/meta'
import { META as COUNTDOWN_META } from './countdownContent/meta'
import { META as RANDOM_META } from './randomContent/meta'
import { META as CPS_META } from './cpsContent/meta'
import { META as SCORE_META } from './scoreContent/meta'
import { META as PEOPLE_META } from './peopleContent/meta'
import { META as REP_META } from './repContent/meta'
import { META as HABIT_META } from './habitContent/meta'
import { META as SPACEBAR_META } from './spacebarContent/meta'
import { META as AUTO_META } from './autoContent/meta'
import { META as MULTI_META } from './multiContent/meta'

// toolId -> folder under src/data holding meta.js and one article file per language.
export const TOOL_CONTENT_DIRS = {
  'tasbih-counter': 'tasbihContent',
  'word-counter': 'wordContent',
  'click-counter': 'clickContent',
  'tally-counter': 'tallyContent',
  stopwatch: 'stopwatchContent',
  'countdown-timer': 'countdownContent',
  'random-number': 'randomContent',
  'cps-test': 'cpsContent',
  'score-counter': 'scoreContent',
  'people-counter': 'peopleContent',
  'rep-counter': 'repContent',
  'habit-counter': 'habitContent',
  'spacebar-counter': 'spacebarContent',
  'auto-counter': 'autoContent',
  'multi-counter': 'multiContent',
}

// toolId -> { lang -> meta }. routes.js builds /<lang>/<toolId> routes (with hreflang) from this.
export const LOCALIZED_TOOL_META = {
  'tasbih-counter': TASBIH_META,
  'word-counter': WORD_META,
  'click-counter': CLICK_META,
  'tally-counter': TALLY_META,
  stopwatch: STOPWATCH_META,
  'countdown-timer': COUNTDOWN_META,
  'random-number': RANDOM_META,
  'cps-test': CPS_META,
  'score-counter': SCORE_META,
  'people-counter': PEOPLE_META,
  'rep-counter': REP_META,
  'habit-counter': HABIT_META,
  'spacebar-counter': SPACEBAR_META,
  'auto-counter': AUTO_META,
  'multi-counter': MULTI_META,
}
