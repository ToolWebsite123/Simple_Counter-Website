import { Link } from 'react-router-dom'
import { HOME_FAQS } from '../data/homeFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const KEYBOARD_SHORTCUTS = [
  { keys: 'Space, ↑, →, +, =', action: 'Add one step' },
  { keys: '↓, ←, -, _', action: 'Subtract one step' },
  { keys: 'U or Ctrl+Z (Cmd+Z)', action: 'Undo last change (50 steps)' },
  { keys: 'Ctrl+Y or Ctrl+Shift+Z', action: 'Redo undone change (50 steps)' },
  { keys: 'R', action: 'Reset to Start Value' },
  { keys: 'F', action: 'Toggle fullscreen (Esc exits)' },
  { keys: 'Ctrl+K (Cmd+K)', action: 'Quick tool search' },
]

const USE_CASES_ROWS = [
  {
    use: 'Inventory checks',
    example: 'Counting cartons by +5 or +10 with pinned notes and CSV export',
    tool: 'This page',
  },
  {
    use: 'Study and reading',
    example: 'Tracking pages read, flashcards, or solved problems',
    tool: 'This page',
  },
  {
    use: 'Door occupancy',
    example: 'Logging entries and exits against room capacity',
    tool: 'People Counter',
  },
  {
    use: 'Games and matches',
    example: 'Keeping side-by-side team points (+1, +2, +3)',
    tool: 'Score Counter',
  },
  {
    use: 'Timed intervals',
    example: 'Adding automatically on a fixed timer without tapping',
    tool: 'Auto Counter',
  },
  {
    use: 'Workout sets',
    example: 'Tracking exercise sets with an automatic rest timer',
    tool: 'Rep Counter',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Count up and down',
    online: 'Add, subtract, negative numbers, 50-step Undo/Redo',
    handheld: 'Count up by +1 only; no undo',
  },
  {
    feature: 'Custom steps',
    online: '+1, +5, +10, +100, or custom whole number',
    handheld: 'Fixed +1 per press',
  },
  {
    feature: 'Multiple totals',
    online: 'Name, search, and switch many saved lists',
    handheld: 'One physical clicker per total',
  },
  {
    feature: 'Target alerts',
    online: 'Progress bar, flash, confetti, chime, vibration',
    handheld: 'None',
  },
  {
    feature: 'History and export',
    online: '500-entry log, pins, charts, CSV/Excel/PDF/JSON',
    handheld: 'None (reset wipes everything)',
  },
  {
    feature: 'Hardware',
    online: 'Any phone, tablet, or computer; offline PWA',
    handheld: 'No battery; mechanical spring',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'home')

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
      <strong className="text-slate-900 dark:text-zinc-100">Count up:</strong> Click the blue{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+</strong> button or press{' '}
      <KeyCap>Space</KeyCap>, <KeyCap>↑</KeyCap>, <KeyCap>→</KeyCap>, <KeyCap>+</KeyCap>, or{' '}
      <KeyCap>=</KeyCap> to add one step.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Count down:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">−</strong> or press{' '}
      <KeyCap>↓</KeyCap>, <KeyCap>←</KeyCap>, <KeyCap>-</KeyCap>, or{' '}
      <KeyCap>_</KeyCap> to subtract one step.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set a starting number:</strong> Click the displayed numeral, type any whole number, and press{' '}
      <KeyCap>Enter</KeyCap> to jump immediately. Open{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Settings</strong> (gear icon) and edit{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Start Value</strong> to change what reset restores.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Pick a step size:</strong> Choose{' '}
      <CodePill>+1</CodePill>, <CodePill>+5</CodePill>, <CodePill>+10</CodePill>, or{' '}
      <CodePill>+100</CodePill> in the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Step</strong> bar, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ Custom</strong> for any positive whole number.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set a target:</strong> Click the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Target</strong> pill above the count to choose{' '}
      <CodePill>33</CodePill>, <CodePill>99</CodePill>, <CodePill>100</CodePill>,{' '}
      <CodePill>1000</CodePill>, or a custom target. Open{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Settings</strong> to set both minimum and maximum limits.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Undo or reset:</strong> Press{' '}
      <KeyCap>U</KeyCap> or <KeyCap>Ctrl+Z</KeyCap> to undo up to 50 changes,{' '}
      <KeyCap>Ctrl+Y</KeyCap> to redo, or <KeyCap>R</KeyCap> (or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong>) to return to your start value.
    </>
  ),
]

export default function HomeContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this counter online for free to add, subtract, and track totals right in your browser. It needs no signup, saves automatically on your device, and works offline after your first visit.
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
            Tap <strong className="text-slate-900 dark:text-zinc-100">+</strong> or press{' '}
            <KeyCap>Space</KeyCap> to count up, press <KeyCap>↓</KeyCap> to count down, or jump to{' '}
            <a
              href="#how-to-use-the-number-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is an Online Number Counter? */}
      <SectionCard labelledBy="what-is-a-number-counter">
        <SectionHeader
          id="what-is-a-number-counter"
          title="What Is an Online Number Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A counter of numbers is a digital tool that keeps a running total each time you tap a button or key. Instead of counting in your head or on paper, you update one clear number count in a single tap.
          </p>
          <p>
            Unlike a mechanical handheld clicker that only adds one and clears with a knob, a digital counter offers full control. You can step backward to fix slips, jump to any start value, change the step size, and review a session log.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Number Counter */}
      <SectionCard labelledBy="how-to-use-the-number-counter">
        <SectionHeader
          id="how-to-use-the-number-counter"
          title="How to Use the Number Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Using this counter online takes seconds, because every main control sits inside the card above. Follow these steps to change your count number or adjust settings:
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
            Shortcuts pause automatically whenever you type in an input field or open a modal.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Count Up, Count Down and Reset */}
      <SectionCard labelledBy="count-up-down-reset">
        <SectionHeader
          id="count-up-down-reset"
          title="Count Up, Count Down and Reset"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every job moves at a different pace, so you can adjust both the count increment and the reset counter behavior directly on the page.{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Confirm Before Reset</strong> stays on by default in{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Settings</strong> to prevent accidental clears, and you can switch it off for instant resets.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="Set a Starting Number"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              A numbers counter should not lock you to zero. Clicking the big numeral lets you jump to any integer mid-session, while{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Start Value</strong> in{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Settings</strong> sets the number that{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> brings back. That makes this counter for numbers useful when resuming an inventory check at 250 or counting backward from 50.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Custom Steps: +1, +5, +10, +100"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Adjusting the count increment speeds up bulk tallies when items arrive in packs. For example, if each warehouse carton holds 10 units, select{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+10</strong> in the bottom bar so each tap advances cleanly from 10 to 20, 30, and 40. For pack sizes like 12 or 24, click{' '}
              <strong className="text-slate-900 dark:text-zinc-100">+ Custom</strong> and enter any whole number from 1 upward.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Target Alerts"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Enabling a target displays a progress bar below the count showing your minimum, completion percentage, and goal. Reaching the target caps counting and triggers a green flash, confetti burst, completion chime (when sound is on), phone vibration, and a spoken alert if Text-to-Speech is active.
            </p>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 6: Online Counter Features */}
      <SectionCard labelledBy="online-counter-features">
        <SectionHeader
          id="online-counter-features"
          title="Online Counter Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Beyond adding and subtracting, this free counter offers organization, history, and display options inside one clean counter tool.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="Multiple Saved Counters"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Click <strong className="text-slate-900 dark:text-zinc-100">Counters</strong> in the top-left corner to create named totals or load quick templates (water, workout, stock boxes, reading, or tasbih). You can rename, duplicate, search, reorder, and switch between saved lists anytime. To monitor 2 to 12 totals side by side with a combined Grand Total, open our{' '}
              <Link
                to="/multi-counter"
                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
              >
                multi-counter grid tool
              </Link>
              .
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="History, Checkpoints and Export"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Activity log and stats:</strong> Open{' '}
                <strong className="text-slate-900 dark:text-zinc-100">History</strong> to inspect up to 500 entries, peak value, net change, total count activity, and active pace (counts per minute).
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Charts and pins:</strong> View a 24-hour heatmap, 7-day or 4-week charts, and{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Pin</strong> timestamped notes (like{' '}
                <CodePill>Batch #2</CodePill>).
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Export and share:</strong> Download{' '}
                <strong className="text-slate-900 dark:text-zinc-100">CSV</strong>,{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Excel (.xls)</strong>, or printable{' '}
                <strong className="text-slate-900 dark:text-zinc-100">PDF</strong> reports from History, save a{' '}
                <strong className="text-slate-900 dark:text-zinc-100">PNG</strong> card or share link from{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Share</strong>, or back up all counters as{' '}
                <strong className="text-slate-900 dark:text-zinc-100">JSON</strong> inside{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Counters</strong>.
              </li>
            </ul>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Auto-Save and Offline Use"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              This counter website saves your counters, settings, undo history, and logs locally in browser{' '}
              <CodePill accent>localStorage</CodePill> and syncs across open tabs in the same browser. Nothing is stored in a cloud account, so totals remain intact after refreshes or restarts. Because data stays in browser storage, counts are cleared in private or incognito mode when closed, or whenever you delete site data. After your first visit, a service worker caches the app for offline PWA use.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Fullscreen, Sound and Dark Mode"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Fullscreen tap mode:</strong> Press{' '}
                <KeyCap>F</KeyCap> to expand the digital counter and tap anywhere in the display area to add.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Sound, speech and voice:</strong> Toggle four Web Audio click packs (Soft Pop, Mechanical, Wood Bead, Digital), Text-to-Speech readout, mobile vibration, or voice commands in supported browsers.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Themes, Keep Awake and embed:</strong> Switch light or dark mode, pick from 10 themes or custom colors, resize numerals (<CodePill>S</CodePill> to <CodePill>XL</CodePill> or <CodePill>Auto</CodePill>), turn on{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Keep Awake</strong>, or copy an iframe counter widget via{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Embed</strong>.
              </li>
            </ul>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 7: What Can You Count With an Online Counter? */}
      <SectionCard labelledBy="what-can-you-count">
        <SectionHeader
          id="what-can-you-count"
          title="What Can You Count With an Online Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Number counter sessions fit almost any routine where a fast total beats paper notes. Whether you are counting online at a desk or on a phone, picking the right counting tool keeps your numbers accurate.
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
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        row.tool === 'This page'
                          ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-500/30'
                          : 'bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-[#E2E8F0] dark:border-zinc-700'
                      }`}
                    >
                      {row.tool}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 8: Number Counter vs Handheld Tally Counter */}
      <SectionCard labelledBy="number-counter-vs-tally-counter">
        <SectionHeader
          id="number-counter-vs-tally-counter"
          title="Number Counter vs Handheld Tally Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          A browser-based counter trades a physical spring button for undo, custom steps, and saved records. If you want a large tap-anywhere browser clicker with quick tabs, try our{' '}
          <Link
            to="/tally-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online tally counter
          </Link>
          .
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Online counter
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Handheld counter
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

      {/* Section 9: Which Counter Should You Use? */}
      <SectionCard labelledBy="which-counter">
        <SectionHeader
          id="which-counter"
          title="Which Counter Should You Use?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Match the counter tool to how your numbers update so every tap stays simple.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Need
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Tool
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              <tr className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors">
                <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                  Manual up/down counting with steps, targets, history, and export
                </td>
                <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                  This page
                </td>
              </tr>
              <tr className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors">
                <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                  Hands-free automatic counting at 0.1s to 60s intervals
                </td>
                <td className="py-3.5 px-4 sm:px-5 font-medium text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap">
                  Auto Counter (listed below)
                </td>
              </tr>
              <tr className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors">
                <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                  Counting down a set time duration with an alarm
                </td>
                <td className="py-3.5 px-4 sm:px-5 font-medium text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap">
                  Countdown Timer (listed below)
                </td>
              </tr>
              <tr className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors">
                <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">
                  Counting mouse clicks or taps with live CPS speed
                </td>
                <td className="py-3.5 px-4 sm:px-5 font-medium text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap">
                  Click Counter (listed below)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 10: Number Counter FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader
          id="faq"
          title="Number Counter FAQs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => (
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

      {/* Section 11: More Counting Tools */}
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
