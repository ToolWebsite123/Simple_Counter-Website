import { Link } from 'react-router-dom'
import { RANDOM_NUMBER_FAQS } from '../data/randomNumberFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const OPTION_ROWS = [
  {
    option: 'Minimum & Maximum',
    what: 'Sets inclusive whole-number bounds (negative integers allowed; default 1 to 100)',
  },
  {
    option: 'Quantity (1–50)',
    what: 'Controls how many whole numbers appear in one roll',
  },
  {
    option: 'No duplicate numbers',
    what: 'Ensures every number inside a single roll is unique (on by default)',
  },
  {
    option: 'Sort lowest to highest',
    what: 'Sorts multi-number draws in ascending numeric order (off by default)',
  },
  {
    option: 'Range presets',
    what: 'One-tap buttons for Coin (0–1), Dice (1–6), 1–10, 1–100, and 1–1000',
  },
  {
    option: 'Recent Rolls',
    what: 'Logs your last 20 draws with [min–max] range and timestamp, plus Clear History',
  },
  {
    option: 'Sound (🔊 / 🔇)',
    what: 'Toggles the roll click sound on or off',
  },
]

const PRESET_ROWS = [
  {
    preset: 'Coin (0–1)',
    range: '0 to 1',
    goodFor: 'Quick coin flip decisions (0 = tails, 1 = heads) or picking between two choices',
  },
  {
    preset: 'Dice (1–6)',
    range: '1 to 6',
    goodFor: 'Instant single dice roll for board games and classroom probability demos',
  },
  {
    preset: '1–10',
    range: '1 to 10',
    goodFor: 'Pick a number between 1 and 10 (fast number generator 1-10 or random number 1-10)',
  },
  {
    preset: '1–100',
    range: '1 to 100',
    goodFor: 'Default random number 1-100 draw for percentages, guessing games, and raffles',
  },
  {
    preset: '1–1000',
    range: '1 to 1,000',
    goodFor: 'Large entry lists, big classroom groups, and numbered tickets',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Range',
    tool: 'Any whole-number bounds (including negatives)',
    dice: 'Fixed to die faces (usually 1–6)',
    hat: 'Requires writing every slip by hand',
  },
  {
    feature: 'Speed',
    tool: 'Instant roll via click, Space, or Enter',
    dice: 'Fast to roll a dice once, slow for big lists',
    hat: 'Slow setup and folding',
  },
  {
    feature: 'Repeats',
    tool: 'Built-in No duplicate numbers toggle',
    dice: 'Can repeat every roll',
    hat: 'No repeats unless slips go back in',
  },
  {
    feature: 'Record',
    tool: 'Automatic Recent Rolls log (last 20)',
    dice: 'No built-in log',
    hat: 'Manual tracking only',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'random-number')

function KeyCap({ children }) {
  return (
    <kbd className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 shadow-[0_1px_0_rgba(15,23,42,0.08)] dark:shadow-[0_1px_0_rgba(0,0,0,0.45)] text-xs font-mono font-medium text-slate-800 dark:text-zinc-200">
      {children}
    </kbd>
  )
}

function CodePill({ children, accent = false }) {
  return (
    <code
      className={`px-1.5 py-0.5 rounded-md border text-xs font-mono ${
        accent
          ? 'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200/80 dark:border-blue-500/25 text-blue-700 dark:text-blue-400'
          : 'bg-slate-100 dark:bg-zinc-800/90 border-slate-200/80 dark:border-zinc-700/80 text-slate-800 dark:text-zinc-200'
      }`}
    >
      {children}
    </code>
  )
}

function SectionCard({ labelledBy, children }) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none p-5 sm:p-8 space-y-5"
    >
      {children}
    </section>
  )
}

function SectionHeader({ id, icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0"
      >
        {icon}
      </span>
      <h2
        id={id}
        className="scroll-mt-24 text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
      >
        {title}
      </h2>
    </div>
  )
}

const HOW_TO_STEPS = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose a range:</strong> Click one of the five top presets (<strong className="text-slate-900 dark:text-zinc-100">Coin</strong>, <strong className="text-slate-900 dark:text-zinc-100">Dice</strong>, <strong className="text-slate-900 dark:text-zinc-100">1–10</strong>, <strong className="text-slate-900 dark:text-zinc-100">1–100</strong>, <strong className="text-slate-900 dark:text-zinc-100">1–1000</strong>) or enter custom whole numbers in <strong className="text-slate-900 dark:text-zinc-100">Minimum</strong> and <strong className="text-slate-900 dark:text-zinc-100">Maximum</strong> (both ends are included, and reversed bounds swap automatically).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set Quantity:</strong> Type how many results you want per roll, from <CodePill>1</CodePill> up to <CodePill>50</CodePill> (defaults to <CodePill>1</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Keep or allow repeats:</strong> Leave{' '}
      <strong className="text-slate-900 dark:text-zinc-100">No duplicate numbers</strong> checked for unique picks within a roll, or uncheck it to allow repeated values.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Sort if needed:</strong> Check{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Sort lowest to highest</strong> whenever you want multi-number draws ordered from smallest to largest.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Generate results:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Generate Number</strong> (or press <KeyCap>Space</KeyCap> or <KeyCap>Enter</KeyCap>) for an instant draw with click audio and subtle mobile vibration.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Copy or review history:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Copy Result</strong> to copy comma-separated values to your clipboard, or check <strong className="text-slate-900 dark:text-zinc-100">Recent Rolls</strong> below for your last twenty draws.
    </>
  ),
]

const USE_CASES = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Giveaways by entry number:</strong> Assign each entrant a row number in a sheet and roll one or more unique winners without duplicates.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Classroom cold-calling:</strong> Use this number picker with your student roster numbers (<CodePill>1</CodePill> to <CodePill>30</CodePill>) so every student gets an equal chance to answer.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Board and tabletop games:</strong> Replace lost dice with the <CodePill>1–6</CodePill> preset or set custom bounds like <CodePill>1</CodePill> to <CodePill>20</CodePill>, and track game points alongside your rolls with our{' '}
      <Link
        to="/score-counter"
        className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
      >
        online score counter
      </Link>
      .
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choosing turn order:</strong> Set <strong className="text-slate-900 dark:text-zinc-100">Quantity</strong> to your player count (with <strong className="text-slate-900 dark:text-zinc-100">No duplicate numbers</strong> checked and sorting left off) to assign who goes first, second, and third.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Picking a raffle ticket:</strong> Enter the first and last printed ticket numbers to draw winning raffle stubs transparently on a shared screen.
    </>
  ),
]

export default function RandomNumberContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online random number generator to pick one or up to fifty whole numbers in any custom range straight from your browser. This lightweight tool draws a random number instantly with no login, saves your settings and recent rolls locally, and works offline after your first visit.
          </p>
        </div>
        <div className="px-5 sm:px-8 py-3.5 sm:py-4 bg-[#F8FAFC] dark:bg-zinc-900/60 border-t border-[#E2E8F0] dark:border-zinc-800 flex items-start sm:items-center gap-2.5">
          <svg
            className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1 sm:mt-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-zinc-400">
            Set a range or tap a preset, then press <strong className="text-slate-900 dark:text-zinc-100">Generate</strong>,{' '}
            <KeyCap>Space</KeyCap>, or <KeyCap>Enter</KeyCap> to pick a random number, or jump to{' '}
            <a
              href="#how-to-use-the-random-number-generator"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: How to Use the Random Number Generator */}
      <SectionCard labelledBy="how-to-use-the-random-number-generator">
        <SectionHeader
          id="how-to-use-the-random-number-generator"
          title="How to Use the Random Number Generator"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every control to generate random number draws sits inside the number generator card above:
        </p>

        <ol className="list-none space-y-3">
          {HOW_TO_STEPS.map((stepContent, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-4"
            >
              <span
                data-step={idx + 1}
                aria-hidden="true"
                className="w-7 h-7 rounded-lg bg-blue-600 dark:bg-blue-500/20 text-white dark:text-blue-300 border border-transparent dark:border-blue-500/30 text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5 before:content-[attr(data-step)]"
              />
              <span className="text-sm sm:text-[15px] leading-[1.65] text-slate-600 dark:text-zinc-400">
                {stepContent}
              </span>
            </li>
          ))}
        </ol>

        <div className="pt-5 border-t border-[#E2E8F0] dark:border-zinc-800 space-y-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-slate-600 dark:text-zinc-300 flex items-center justify-center shrink-0"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              Options at a Glance
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Every setting on this number randomizer saves automatically in browser storage for your next visit:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Option
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it does
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {OPTION_ROWS.map((row) => (
                  <tr
                    key={row.option}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.option}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 4: Pick a Number: Quick Presets */}
      <SectionCard labelledBy="pick-a-number">
        <SectionHeader
          id="pick-a-number"
          title="Pick a Number: Quick Presets"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Five preset buttons let you pick a number in common ranges without touching the keyboard:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Preset
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Range
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Good for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {PRESET_ROWS.map((row) => (
                <tr
                  key={row.preset}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.preset}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap font-medium">
                    {row.range}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.goodFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          For smaller custom ranges, type your own bounds into <strong className="text-slate-900 dark:text-zinc-100">Minimum</strong> and <strong className="text-slate-900 dark:text-zinc-100">Maximum</strong>: pick a number 1 or 2 (<CodePill>1</CodePill> to <CodePill>2</CodePill>), pick a number 1-3 (<CodePill>1</CodePill> to <CodePill>3</CodePill>), draw a random number from 1-4 (<CodePill>1</CodePill> to <CodePill>4</CodePill>), run a quick pick a number 1-5 (<CodePill>1</CodePill> to <CodePill>5</CodePill>, or rng 1-5), or enter <CodePill>1</CodePill> to <CodePill>20</CodePill> for tabletop games.
        </p>
      </SectionCard>

      {/* Section 5: Generate Several Numbers with No Repeats */}
      <SectionCard labelledBy="no-repeats">
        <SectionHeader
          id="no-repeats"
          title="Generate Several Numbers with No Repeats"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Acting as a fast random number picker and random number chooser, the tool can produce a clean random number list of up to fifty unique numbers in a single click. Set <strong className="text-slate-900 dark:text-zinc-100">Quantity</strong> to <CodePill>5</CodePill>, keep <strong className="text-slate-900 dark:text-zinc-100">No duplicate numbers</strong> checked, enter <CodePill>1</CodePill> to <CodePill>50</CodePill>, and check <strong className="text-slate-900 dark:text-zinc-100">Sort lowest to highest</strong> to make a sorted five-number random number selection in one roll.
          </p>
          <p>
            If you request more numbers than exist in your range while <strong className="text-slate-900 dark:text-zinc-100">No duplicate numbers</strong> is checked (for example, asking for <CodePill>10</CodePill> unique picks between <CodePill>1</CodePill> and <CodePill>6</CodePill>), the tool does not stall or repeat values. Instead, it generates every unique number in that range (<CodePill>6</CodePill> total) and displays an amber notice explaining why the output capped at the full range size.
          </p>
          <p>
            Leaving <strong className="text-slate-900 dark:text-zinc-100">Sort lowest to highest</strong> unchecked preserves the exact draw sequence, which is helpful when the first number wins first place and the second number wins runner-up. Turning sorting on arranges a multi-number roll from smallest to largest so checking results against a printed roster or numbered list takes half the time. Whenever you need to share a finished draw in a chat message, spreadsheet, or document, click <strong className="text-slate-900 dark:text-zinc-100">Copy Result</strong> to copy every rolled digit in one comma-separated string. Because <strong className="text-slate-900 dark:text-zinc-100">No duplicate numbers</strong> applies inside each single roll, running a fresh roll draws a brand-new set from the full range.
          </p>
        </div>
      </SectionCard>

      {/* Section 6: Uses: Giveaways, Classrooms and Games */}
      <SectionCard labelledBy="uses">
        <SectionHeader
          id="uses"
          title="Uses: Giveaways, Classrooms and Games"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          People reach for a browser random number generator for giveaways, lessons, and game nights whenever quick whole-number picks beat paper slips:
        </p>

        <ul className="space-y-3">
          {USE_CASES.map((itemContent, idx) => (
            <li
              key={idx}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5"
              />
              <span>{itemContent}</span>
            </li>
          ))}
        </ul>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          When running a live draw on a shared screen, the <strong className="text-slate-900 dark:text-zinc-100">Recent Rolls</strong> panel below the controls builds an instant audit trail showing the rolled numbers, range, and timestamp for up to twenty rounds. Teachers and event hosts often pick a number from 1 to 100 or a number from 1 to 30 during live activities while keeping the roll history visible so participants see every past draw clearly. Once a class period or giveaway ends, click <strong className="text-slate-900 dark:text-zinc-100">Clear History</strong> to wipe old results before starting the next group, and press <KeyCap>Space</KeyCap> or <KeyCap>Enter</KeyCap> to roll again right away.
        </p>
      </SectionCard>

      {/* Section 7: How Does a Random Number Generator Work? */}
      <SectionCard labelledBy="how-it-works">
        <SectionHeader
          id="how-it-works"
          title="How Does a Random Number Generator Work?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            This page is a pseudo-random generator powered by JavaScript&apos;s built-in <CodePill>Math.random()</CodePill> function (<CodePill accent>Math.floor(Math.random() * rangeSize) + min</CodePill>). Every time you roll, the browser&apos;s internal RNG engine computes a uniform whole number across your inclusive bounds without relying on an external server.
          </p>
          <p>
            A browser RNG generator is completely suitable for games, classroom selections, and casual giveaways, where speed and convenience matter most. By contrast, a true random generator samples unpredictable physical noise (such as atmospheric radio static or hardware entropy) on specialized equipment. Because <CodePill>Math.random()</CodePill> is pseudo-random, do not use this tool for passwords, cryptographic keys, security tokens, or regulated official lotteries.
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Number Randomizer vs Dice and Drawing Names */}
      <SectionCard labelledBy="vs-dice">
        <SectionHeader
          id="vs-dice"
          title="Number Randomizer vs Dice and Drawing Names"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Random number generator tools deliver instant picks across any range without hunting for physical supplies or folding slips of paper. Compare rolling in your browser against a physical die or trying to draw names out of a hat:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  This tool
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Physical dice
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Names in a hat
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.tool}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.dice}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.hat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          If you need to count total entries or tickets before setting your <strong className="text-slate-900 dark:text-zinc-100">Maximum</strong> number, tally them first with our{' '}
          <Link
            to="/"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online number counter
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 9: FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader
          id="faq"
          title="FAQs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <div className="space-y-3">
          {RANDOM_NUMBER_FAQS.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group w-full rounded-xl border border-[#E2E8F0] dark:border-zinc-800 bg-[#F8FAFC] dark:bg-zinc-900/50 open:bg-white dark:open:bg-[#111113] open:border-blue-200 dark:open:border-blue-500/35 open:shadow-sm transition-all"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none select-none text-slate-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors [&::-webkit-details-marker]:hidden">
                <h3 className="text-sm sm:text-base font-semibold leading-snug">
                  {item.question}
                </h3>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-slate-600 dark:text-zinc-400 group-open:bg-blue-50 dark:group-open:bg-blue-500/15 group-open:border-blue-200 dark:group-open:border-blue-500/30 group-open:text-blue-600 dark:group-open:text-blue-400 flex items-center justify-center shrink-0 transition-colors"
                >
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </summary>
              <div className="px-5 pb-4 pt-0">
                <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400 pt-3 border-t border-slate-100 dark:border-zinc-800/80">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </SectionCard>

      {/* Section 10: More Counting Tools */}
      <section aria-labelledby="more-counting-tools" className="w-full space-y-5 pt-2">
        <SectionHeader
          id="more-counting-tools"
          title="More Counting Tools"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          }
        />
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MORE_TOOLS.map((tool) => (
            <li key={tool.id}>
              <Link
                to={tool.path}
                className="group flex items-center justify-between gap-2 px-4 py-3.5 rounded-xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:shadow-md hover:border-blue-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {tool.h1}
                </span>
                <span
                  className="w-6 h-6 rounded-md bg-slate-50 dark:bg-zinc-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 text-slate-600 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center text-xs transition-colors"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

