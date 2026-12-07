import { Link } from 'react-router-dom'
import { MULTI_FAQS } from '../data/multiFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const FEATURE_ROWS = [
  {
    feature: '2 to 12 cards',
    does: 'Starts with 4 cards; add up to 12 or trim down to 2',
  },
  {
    feature: 'Live Grand Total',
    does: 'Sums every active counter card automatically at the top',
  },
  {
    feature: '% of total bar',
    does: "Displays each card's rounded percentage share and color bar",
  },
  {
    feature: 'Per-card steps',
    does: 'Independent +1, +5, or +10 step pills on each card',
  },
  {
    feature: 'Custom colors',
    does: "Color picker sets each card's accent border, number, and button",
  },
  {
    feature: 'Sorting',
    does: 'Toggle Order (default), Highest value first, or A–Z by name',
  },
  {
    feature: 'Sound & vibration',
    does: 'Toggle audio clicks on or off; light mobile vibration on taps',
  },
  {
    feature: 'Auto-save & CSV',
    does: 'Saves layout in localStorage; exports CSV with Share % and Grand Total',
  },
]

const EXAMPLE_ROWS = [
  {
    setup: 'Dual counter (2)',
    example: 'Yes vs No poll, or male vs female traffic check',
    counters: '2 counters',
  },
  {
    setup: 'Triple counter (3)',
    example: 'Cars, bikes, and buses passing an intersection',
    counters: '3 counters',
  },
  {
    setup: 'Four-card grid (4)',
    example: 'Four product sizes (S, M, L, XL) in a stock check',
    counters: '4 counters',
  },
  {
    setup: 'Six to twelve (6–12)',
    example: 'Multi-item inventory shelves, booth visitors, or survey choices',
    counters: '6–12 counters',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Visibility',
    grid: '2 to 12 totals on screen at once',
    tabs: 'One large tap pad per tab',
  },
  {
    feature: 'Combined sum',
    grid: 'Live Grand Total and % share bars',
    tabs: 'Individual totals per tab',
  },
  {
    feature: 'Step choices',
    grid: '+1, +5, +10 per card',
    tabs: '+1, +5, +10, +100, or custom',
  },
  {
    feature: 'Export',
    grid: 'One-click CSV of all cards',
    tabs: '500-entry history, charts, CSV/Excel/PDF/JSON',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'multi-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Add or remove cards:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ Add</strong> at the top right to expand up to 12 counters, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">✕</strong> on any card to remove it (at least 2 stay visible).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Rename and pick colors:</strong> Click any card title to type a custom name and click the color swatch beside it to assign a distinct color.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose each card&apos;s step:</strong> Tap{' '}
      <CodePill>+1</CodePill>, <CodePill>+5</CodePill>, or <CodePill>+10</CodePill> inside a card so each category increments at its own pace.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap to add or subtract:</strong> Click the colored{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+</strong> button to add one step,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">−</strong> to subtract (negative numbers are allowed), or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">0</strong> to clear only that card.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Sort and monitor totals:</strong> Switch between{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Order</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Highest</strong>, and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">A–Z</strong> while watching{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Grand Total</strong> and each card&apos;s{' '}
      <strong className="text-slate-900 dark:text-zinc-100">% of total</strong> bar.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Export or reset:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">CSV</strong> to download a spreadsheet of every card and the Grand Total, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset All</strong> to zero every card at once.
    </>
  ),
]

export default function MultiContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online multi counter to track 2 to 12 totals side by side on a single screen with a live Grand Total. Run multiple counters in your browser with no signup, automatic local saving, and offline support after your first visit.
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
            Press <strong className="text-slate-900 dark:text-zinc-100">+ Add</strong> for each item, then tap{' '}
            <strong className="text-slate-900 dark:text-zinc-100">+</strong> or{' '}
            <strong className="text-slate-900 dark:text-zinc-100">−</strong> on its card for fast multiple counting, or jump to{' '}
            <a
              href="#how-to-use-the-multi-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Multiple Tally Counter? */}
      <SectionCard labelledBy="what-is-a-multiple-tally-counter">
        <SectionHeader
          id="what-is-a-multiple-tally-counter"
          title="What Is a Multiple Tally Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A multiple tally counter places several independent count cards into one shared screen so you never have to switch tabs while tracking different categories. Instead of carrying several handheld clickers, a multi tally counter keeps every running number visible together.
          </p>
          <p>
            People use a multicounter as a clean counter for multiple things like inventory SKUs, traffic vehicle types, survey responses, or classroom teams. Each card updates its own share bar and feeds one combined total automatically.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Multi Counter */}
      <SectionCard labelledBy="how-to-use-the-multi-counter">
        <SectionHeader
          id="how-to-use-the-multi-counter"
          title="How to Use the Multiple Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          This multiple counter opens with four ready-to-use cards (<CodePill>Item A</CodePill> through{' '}
          <CodePill>Item D</CodePill>) so you can run a multiple number counter in seconds:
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
      </SectionCard>

      {/* Section 5: Grid Counter Features */}
      <SectionCard labelledBy="features">
        <SectionHeader
          id="features"
          title="Grid Counter Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every control in this multiple tally counter online runs locally in your browser without paid limits:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  What it does
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {FEATURE_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.does}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Every card operates independently inside the shared grid, so you can reset a single category back to zero with its{' '}
          <CodePill>0</CodePill> button without disturbing any other card. Changing sort order between{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Order</strong>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Highest</strong>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">A–Z</strong> rearranges the display immediately without altering your saved totals or custom card colors. Because all cards and preferences store automatically in browser{' '}
          <CodePill accent>localStorage</CodePill>, refreshing the tab or working offline after your first load keeps your entire grid layout intact.
        </p>
      </SectionCard>

      {/* Section 6: Dual, Triple or 12 Counters: Examples */}
      <SectionCard labelledBy="examples">
        <SectionHeader
          id="examples"
          title="Dual, Triple or 12 Counters: Examples"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Scale the grid from 2 counters up to 12 depending on how many categories you track at once. Keeping every category visible side by side removes tab switching and shows live share percentages right away. For dedicated venue capacity alerts instead of a general grid, use our{' '}
          <Link
            to="/people-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            people occupancy counter
          </Link>
          :
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Setup
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Example
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10 sm:whitespace-nowrap">
                  Counters
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {EXAMPLE_ROWS.map((row) => (
                <tr
                  key={row.setup}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.setup}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.example}</td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap tabular-nums">
                    {row.counters}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Event staff often start with 2 counters for split-lane entrance checks, while field researchers expand to 6 or 10 cards to log wildlife sightings, vehicle classes, or survey answers on one tablet screen. Assigning a distinct color and step size to each card makes rapid side-by-side tapping less error-prone when several categories move at once. If you want a dedicated sports scoreboard with <CodePill>+1</CodePill>, <CodePill>+2</CodePill>,{' '}
          <CodePill>+3</CodePill> buttons and rounds, switch to our{' '}
          <Link
            to="/score-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            team score counter
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 7: One Counter Grid vs Separate Tally Counters */}
      <SectionCard labelledBy="vs-separate-counters">
        <SectionHeader
          id="vs-separate-counters"
          title="One Counter Grid vs Separate Tally Counters"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Multi counter grids keep every category visible simultaneously without clicking between tabs, while single-card tools dedicate the full screen to one large tap pad with history logs and targets.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Multi-card grid
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Separate tally tabs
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
                    {row.grid}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.tabs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          When you only need one huge tap zone with targets, undo, and detailed history, open the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Tally Counter</strong> (listed below).
        </p>
      </SectionCard>

      {/* Section 8: FAQs */}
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
          {MULTI_FAQS.map((item, idx) => (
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

      {/* Section 9: More Counting Tools */}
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

