import { Link } from 'react-router-dom'
import { TALLY_FAQS } from '../data/tallyFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const TALLY_TYPES = [
  {
    type: 'Mechanical hand counter',
    how: 'Thumb lever turns numbered wheels; side knob resets',
    bestFor: 'Outdoor checks without batteries',
  },
  {
    type: 'Digital handheld counter',
    how: 'Battery LCD screen with push button and reset switch',
    bestFor: 'Quiet indoor handheld counting',
  },
  {
    type: 'Finger counter',
    how: 'Compact ring straps to one finger for thumb taps',
    bestFor: 'Walking, prayers, knitting rows',
  },
  {
    type: 'Online clicker',
    how: 'Browser tap zone with tabs, undo, steps, and exports',
    bestFor: 'Phones and laptops needing saved logs',
  },
]

const KEYBOARD_SHORTCUTS = [
  { keys: 'Space, ↑, →, +, =', action: 'Add one step' },
  { keys: '↓, ←, -, _', action: 'Subtract one step' },
  { keys: 'U or Ctrl+Z (Cmd+Z)', action: 'Undo last tap (50 steps)' },
  { keys: 'Ctrl+Y or Ctrl+Shift+Z', action: 'Redo undone tap (50 steps)' },
  { keys: 'R', action: 'Reset to Start Value' },
  { keys: 'F', action: 'Toggle fullscreen (Esc exits)' },
  { keys: 'Ctrl+K (Cmd+K)', action: 'Search site tools' },
]

const COMPARISON_ROWS = [
  {
    feature: 'Cost',
    online: 'Free in any browser',
    handheld: 'About $5 to $25 per unit',
  },
  {
    feature: 'Undo',
    online: '50-step Undo and Redo',
    handheld: 'None',
  },
  {
    feature: 'Subtract',
    online: '− button and ↓ key; negatives allowed',
    handheld: 'Count up only on most models',
  },
  {
    feature: 'Several tallies',
    online: 'Quick tabs and drawer for many lists',
    handheld: 'One unit per category',
  },
  {
    feature: 'History',
    online: '500-entry log, charts, CSV/Excel/PDF/JSON',
    handheld: 'None (reset wipes all)',
  },
  {
    feature: 'Sound',
    online: 'Mute plus 4 synthesized click sounds',
    handheld: 'Fixed mechanical click',
  },
  {
    feature: 'Battery',
    online: 'Uses phone or laptop; works offline (PWA)',
    handheld: 'Mechanical needs none; LCD uses coin cell',
  },
]

const USE_CASES_ROWS = [
  {
    use: 'Events and doors',
    example: 'Logging entries and exits against capacity',
    tool: 'People occupancy counter',
    href: '/people-counter',
  },
  {
    use: 'Prayers and dhikr',
    example: 'Counting 33, 99, or 100 recitation rounds',
    tool: 'Tasbih Counter (listed below)',
  },
  {
    use: 'Workouts',
    example: 'Tracking push-ups, laps, or sets',
    tool: 'This page (or Rep Counter below)',
    isThisPage: true,
  },
  {
    use: 'Inventory',
    example: 'Counting shelf units by +5 or +10',
    tool: 'This page',
    isThisPage: true,
  },
  {
    use: 'Birdwatching',
    example: 'Tallies per species on quick tabs',
    tool: 'This page',
    isThisPage: true,
  },
  {
    use: 'Surveys',
    example: 'Recording traffic or poll answers',
    tool: 'This page',
    isThisPage: true,
  },
  {
    use: 'Knitting rows',
    example: 'Tracking stitches or pattern rows',
    tool: 'This page',
    isThisPage: true,
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'tally-counter')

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

function StackedFeatureBox({ icon, title, children }) {
  return (
    <div className="w-full rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-5 sm:p-6">
      <div className="flex items-start gap-3.5 sm:gap-4">
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded-lg bg-white dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-700/80 text-blue-600 dark:text-blue-400 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex items-center justify-center shrink-0 mt-0.5"
        >
          {icon}
        </span>
        <div className="min-w-0 flex-1 space-y-2.5">
          <h3 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-zinc-100 leading-snug">
            {title}
          </h3>
          {children}
        </div>
      </div>
    </div>
  )
}

const HOW_TO_STEPS = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap to add:</strong> Click or tap inside the dashed pad, press{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+</strong>, or hit{' '}
      <KeyCap>Space</KeyCap>, <KeyCap>↑</KeyCap>, <KeyCap>→</KeyCap>, <KeyCap>+</KeyCap>, or{' '}
      <KeyCap>=</KeyCap>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Subtract:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">−</strong> or press{' '}
      <KeyCap>↓</KeyCap>, <KeyCap>←</KeyCap>, <KeyCap>-</KeyCap>, or{' '}
      <KeyCap>_</KeyCap> to subtract one step.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose a step:</strong> Pick{' '}
      <CodePill>+1</CodePill>, <CodePill>+5</CodePill>, <CodePill>+10</CodePill>,{' '}
      <CodePill>+100</CodePill>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ Custom</strong> (any positive whole number) in the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Step</strong> bar.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Add a new tally:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ New Tally</strong> on the top tab strip (or open{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Counters</strong>) to create and switch tabs.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set a target:</strong> Click the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Target</strong> pill (
      <CodePill>33</CodePill>, <CodePill>99</CodePill>, <CodePill>100</CodePill>,{' '}
      <CodePill>1000</CodePill>, or custom) or open{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Settings</strong> for minimum, maximum,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Current</strong>, and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Start Value</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Undo or reset:</strong> Press{' '}
      <KeyCap>U</KeyCap> or <KeyCap>Ctrl+Z</KeyCap> to undo up to 50 taps,{' '}
      <KeyCap>Ctrl+Y</KeyCap> to redo, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> (<KeyCap>R</KeyCap>) to return to your start value.
    </>
  ),
]

export default function TallyContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online tally counter to tap anywhere on the count zone and record every item in your browser. No signup is required, totals save automatically on your device, and the digital clicker works offline after your first visit.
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
            Tap anywhere or press <KeyCap>Space</KeyCap> to add one tally count, press <KeyCap>↓</KeyCap> to take one away, or jump to{' '}
            <a
              href="#how-to-use-the-tally-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Tally Clicker? */}
      <SectionCard labelledBy="what-is-a-tally-counter">
        <SectionHeader
          id="what-is-a-tally-counter"
          title="What Is a Tally Clicker?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          A hand counter or manual counter is a simple device that adds one to a visible total each time you press a trigger or tap a surface. Mechanical clickers have tracked crowds and stock for decades, while phone and browser tools add undo, custom steps, and saved logs.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Type
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  How it works
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Best for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {TALLY_TYPES.map((row) => (
                <tr
                  key={row.type}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.type}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.how}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Tally Counter */}
      <SectionCard labelledBy="how-to-use-the-tally-counter">
        <SectionHeader
          id="how-to-use-the-tally-counter"
          title="How to Use the Tally Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every main control sits inside the card above, so you can track a tally count right away:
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7zm3 3h.01M10 10h.01M13 10h.01M16 10h.01M7 14h10" />
              </svg>
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              Keyboard Shortcuts
            </h3>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Key
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {KEYBOARD_SHORTCUTS.map((row) => (
                  <tr
                    key={row.keys}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3 px-4 sm:px-5 sm:whitespace-nowrap">
                      <kbd className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800/90 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-xs font-medium text-slate-800 dark:text-zinc-200">
                        {row.keys}
                      </kbd>
                    </td>
                    <td className="py-3 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
            Shortcuts pause automatically when typing in inputs or opening modals.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Digital Tally Tracker Features */}
      <SectionCard labelledBy="tally-counter-features">
        <SectionHeader
          id="tally-counter-features"
          title="Digital Tally Tracker Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          This digital tally tracker pairs a fast tap pad with tabs, logs, and export controls.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="Tap-Anywhere Count Zone"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              The center panel acts as a large dashed tally clicker pad labeled &ldquo;Tap anywhere to count.&rdquo; You do not have to aim at a small button while watching a crowd or shelf. On phones, thumb-sized{' '}
              <strong className="text-slate-900 dark:text-zinc-100">−</strong>,{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+</strong>, and{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> buttons sit right below the pad.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Several Tallies at Once"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              A top tab bar works like a live tally board, showing each counter tally with its color dot, name, and total. Click{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+ New Tally</strong> or load one of five quick templates (Water, Tasbih, Workout, Inventory, Reading). Tallies save in their own browser namespace separate from the home page. To view 2 to 12 totals side by side, open our{' '}
              <Link
                to="/multi-counter"
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                multi-counter grid view
              </Link>
              .
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Steps, Targets and Pinned Tallies"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              When keeping a tally of packed goods, switching the step to{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+5</strong> or{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+10</strong> saves taps. For example, counting crates of 10 bottles with a{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Target</strong> of{' '}
              <CodePill>100</CodePill> shows a progress bar and triggers a green flash, confetti, and a chime at 100. Click{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Pin</strong> above the count to log a timestamped note like{' '}
              <CodePill>Aisle 4</CodePill>.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Sound, Voice and Fullscreen"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Sound and speech:</strong> Toggle four Web Audio click packs (Soft Pop, Mechanical, Wood Bead, Digital), spoken Text-to-Speech readout, or mobile vibration in{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Settings</strong>.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Voice commands:</strong> In browsers supporting Web Speech API, tap the microphone and say{' '}
                <CodePill>plus</CodePill>, <CodePill>next</CodePill>, <CodePill>minus</CodePill>, or{' '}
                <CodePill>reset</CodePill>.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Fullscreen and themes:</strong> Press{' '}
                <KeyCap>F</KeyCap> to expand the pad, toggle light or dark mode, pick 10 themes or custom colors, resize numerals (<CodePill>S</CodePill> to <CodePill>XL</CodePill> or <CodePill>Auto</CodePill>), or enable{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Keep Awake</strong>.
              </li>
            </ul>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Undo, History, Share and Embed"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">History and charts:</strong> Review up to 500 entries in{' '}
                <strong className="text-slate-900 dark:text-zinc-100">History</strong> with peak value, net change, pace (counts per minute), a 24-hour heatmap, and 7-day or 4-week charts.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Exports and backup:</strong> Download{' '}
                <strong className="text-slate-900 dark:text-zinc-100">CSV</strong>,{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Excel (.xls)</strong>, or printable{' '}
                <strong className="text-slate-900 dark:text-zinc-100">PDF</strong> from History, or back up and restore up to 100 tallies as{' '}
                <strong className="text-slate-900 dark:text-zinc-100">JSON</strong> inside{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Counters</strong>.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Share and embed:</strong> Work as a shared tally keeper by copying an editable or read-only snapshot link or{' '}
                <strong className="text-slate-900 dark:text-zinc-100">PNG</strong> card in{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Share</strong>, or copying an iframe widget in{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Embed</strong>.
              </li>
            </ul>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 6: Tally Marks vs a Digital Clicker */}
      <SectionCard labelledBy="tally-marks">
        <SectionHeader
          id="tally-marks"
          title="Tally Marks vs a Digital Clicker"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Traditional tallying uses pen strokes in groups of five: draw four vertical lines, then slash a fifth diagonal line across them to make 5 tally marks. Grouping each tally mark in fives lets you read a paper tally chart quickly, though acting as a tally marker by hand still risks smudges and miscounts past a hundred.
          </p>
          <p>
            Tally counter tools are faster once a session grows large or moves quickly. Every tap updates the total right away, allows subtracting slips, and saves locally in browser{' '}
            <CodePill accent>localStorage</CodePill> across refreshes (deleting site data or closing a private window clears browser storage).
          </p>
          <p>
            Paper sheets still work well for short checks of 10 or 20 items on a clipboard, since each bundle of five stands out visually without a screen. Once traffic speeds up or spans several categories, an online tally counter avoids cramped margins and pen smudges. Every tap logs a timestamp in{' '}
            <strong className="text-slate-900 dark:text-zinc-100">History</strong>, calculates your live pace, and exports clean{' '}
            <strong className="text-slate-900 dark:text-zinc-100">CSV</strong>,{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Excel</strong>, or{' '}
            <strong className="text-slate-900 dark:text-zinc-100">PDF</strong> summaries instead of forcing you to add paper columns by hand later.
          </p>
        </div>
      </SectionCard>

      {/* Section 7: Online Clicker vs Handheld Counter */}
      <SectionCard labelledBy="online-vs-handheld">
        <SectionHeader
          id="online-vs-handheld"
          title="Online Clicker vs Handheld Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Compare a browser tap pad with a physical handheld counter before your next count.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Online clicker
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Handheld clicker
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
                    {row.online}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">
                    {row.handheld}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 8: What Can You Count With This Counter? */}
      <SectionCard labelledBy="what-to-count">
        <SectionHeader
          id="what-to-count"
          title="What Can You Count With This Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          From busy event entrances to quiet hobbies, a digital tally counter keeps every count accurate when each item takes one tap. Pick the dedicated page below for occupancy or dhikr, or stay right here for general tracking.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Use
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Example
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400 sm:whitespace-nowrap">
                  Best tool on this site
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {USE_CASES_ROWS.map((row) => (
                <tr
                  key={row.use}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.use}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                    {row.example}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 sm:whitespace-nowrap">
                    {row.href ? (
                      <Link
                        to={row.href}
                        className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                      >
                        {row.tool}
                      </Link>
                    ) : (
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          row.tool === 'This page'
                            ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-500/30'
                            : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-[#E2E8F0] dark:border-zinc-700'
                        }`}
                      >
                        {row.tool}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          For multi-category jobs like surveys or birdwatching, open separate named tabs with custom accent colors so you can switch groups without mixing totals. During warehouse or shelf audits, set the step size to{' '}
          <CodePill>+5</CodePill> or <CodePill>+10</CodePill> and click{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Pin</strong> to stamp aisle notes as you go. For workouts or knitting rows, set a{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Target</strong> so a flash and chime announce every completed round.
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
          {TALLY_FAQS.map((item, idx) => (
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
