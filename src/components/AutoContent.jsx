import { Link } from 'react-router-dom'
import { AUTO_FAQS } from '../data/autoFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const KEYBOARD_SHORTCUTS = [
  { keys: 'Space', action: 'Start or pause counting' },
  { keys: 'R', action: 'Stop and reset to Start' },
]

const SETTINGS_ROWS = [
  {
    setting: 'Speed Interval',
    options: '0.1s to 60s (0.1s, 0.5s, 1s, 2s, 5s presets)',
    example: '0.5s ticks twice every second',
  },
  {
    setting: 'Direction',
    options: 'Count Up or Count Down',
    example: 'Count Down for timed drills',
  },
  {
    setting: 'Start',
    options: 'Any whole number (negative allowed)',
    example: 'Start at 60 or 0',
  },
  {
    setting: 'Step',
    options: 'Any whole number from 1 upward',
    example: 'Step 5 advances 5, 10, 15',
  },
  {
    setting: 'Target Limit',
    options: 'On (default 50) or Off (unlimited)',
    example: 'Auto-stop at 100 with chime',
  },
  {
    setting: 'Loop Repeat',
    options: 'Repeats from Start and counts completed loops',
    example: 'Cycle 0 to 20 repeatedly',
  },
  {
    setting: 'Tick Sound',
    options: 'Optional audio click per tick (off by default)',
    example: 'Check on for audible pacing',
  },
]

const USE_CASES = [
  {
    title: 'Pacing drills:',
    body: 'Set a steady beat for breathing exercises, cadence intervals, or classroom drills.',
  },
  {
    title: 'Video and stream overlays:',
    body: 'Crop the large numeral in recording software for live roll-ups or countdown intros.',
  },
  {
    title: 'Timed practice:',
    body: 'Run repeating 0-to-30 loops with Loop Repeat for music, stretching, or speech pacing.',
  },
  {
    title: 'Demos and lessons:',
    body: 'Demonstrate skip-counting by 5s, 10s, or negative steps on a shared screen.',
  },
  {
    title: 'Testing displays:',
    body: 'Verify screen refreshes, layout alignment, or number-width rendering at 0.1s speed.',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Trigger',
    auto: 'Fixed timer (0.1s to 60s)',
    manual: 'Button click or key press',
  },
  {
    feature: 'Hands-free',
    auto: 'Runs unattended until pause or target',
    manual: 'Requires input per count',
  },
  {
    feature: 'Looping',
    auto: 'Built-in Loop Repeat with loop badge',
    manual: 'Manual reset per round',
  },
  {
    feature: 'Target alert',
    auto: 'Progress bar, ETA, flash, chime, vibration',
    manual: 'Progress bar, flash, confetti, chime',
  },
  {
    feature: 'Best for',
    auto: 'Pacing, displays, timed drills',
    manual: 'Inventory, doors, live tallies',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'auto-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Set Start:</strong> Enter any whole number in{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Start</strong> (including zero or negative integers).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Choose Step:</strong> Type any positive whole number (
      <CodePill>1</CodePill> or higher) in <strong className="text-slate-900 dark:text-zinc-100">Step</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Pick Speed Interval:</strong> Enter{' '}
      <CodePill>0.1</CodePill> to <CodePill>60</CodePill> seconds or click a quick preset (
      <CodePill>0.1s</CodePill>, <CodePill>0.5s</CodePill>, <CodePill>1s</CodePill>,{' '}
      <CodePill>2s</CodePill>, or <CodePill>5s</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Select Direction:</strong> Choose{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Count Up</strong> or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Count Down</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Configure Target Limit:</strong> Keep{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Target Limit</strong> checked to stop at a goal with a live progress bar and ETA, or enable{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Loop Repeat</strong> to cycle continuously.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Start or Reset:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Start Auto Count</strong> (or press{' '}
      <KeyCap>Space</KeyCap>) to run or pause, and click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> (or press <KeyCap>R</KeyCap>) to return to your start number.
    </>
  ),
]

export default function AutoContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online auto counter to count up or down hands-free at a fixed pace in your browser. This automatic counter requires no signup, saves your current value and settings on your device, and works offline after your first visit.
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
            Set the speed, press <strong className="text-slate-900 dark:text-zinc-100">Start Auto Count</strong> or{' '}
            <KeyCap>Space</KeyCap>, and watch it auto count, or jump to{' '}
            <a
              href="#how-to-use-the-auto-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is an Automatic Counter? */}
      <SectionCard labelledBy="what-is-an-automatic-counter">
        <SectionHeader
          id="what-is-an-automatic-counter"
          title="What Is an Automatic Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            An automatic counter is a browser tool that increases or decreases a number by itself on a steady timer instead of waiting for manual taps. Once you choose an interval, start value, and step size, automatic counting runs cleanly on screen without touching a mouse or keyboard.
          </p>
          <p>
            Switching a counter auto mode on saves effort whenever a steady tempo matters more than manual input. Because your progress, interval, direction, and target save locally in browser{' '}
            <CodePill accent>localStorage</CodePill>, refreshing the page keeps your setup ready.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Auto Counter */}
      <SectionCard labelledBy="how-to-use-the-auto-counter">
        <SectionHeader
          id="how-to-use-the-auto-counter"
          title="How to Use the Automatic Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every control sits directly below the display so you can start an auto count in seconds:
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
            Shortcuts pause automatically while typing inside any input box.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Speed, Step and Target Settings */}
      <SectionCard labelledBy="settings">
        <SectionHeader
          id="settings"
          title="Speed, Step and Target Settings"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Flexible controls separate practical automatic counters from fixed timers:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Setting
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Options
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Example
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {SETTINGS_ROWS.map((row) => (
                <tr
                  key={row.setting}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.setting}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.options}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          While the timer runs, the progress bar underneath the display shows your starting number, completion percentage, and an estimated countdown in seconds until the target arrives. Turning{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Target Limit</strong> off lets the automatic counter keep climbing or descending without a cap, which also disables{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Loop Repeat</strong> until you turn a target back on. Every setting change saves automatically in local browser storage so your preferred interval, step, and start value stay ready on your next visit.
        </p>
      </SectionCard>

      {/* Section 6: Count Up or Count Down Automatically */}
      <SectionCard labelledBy="count-up-or-down">
        <SectionHeader
          id="count-up-or-down"
          title="Count Up or Count Down Automatically"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Automatic counting adapts to both ascending totals and timed rollbacks. For example, set{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Start</strong> to <CodePill>0</CodePill>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Step</strong> to <CodePill>5</CodePill>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Target Limit</strong> to <CodePill>100</CodePill>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Speed Interval</strong> to <CodePill>1s</CodePill> to climb cleanly to 100 in 20 seconds. To run a simple rollback, choose{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Count Down</strong>, set{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Start</strong> to <CodePill>60</CodePill>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Target Limit</strong> to <CodePill>0</CodePill>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Step</strong> to <CodePill>1</CodePill>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Speed Interval</strong> to <CodePill>1s</CodePill>; if you prefer an hours-minutes-seconds alarm clock, open our{' '}
          <Link
            to="/countdown-timer"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online countdown timer
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 7: What Can You Use an Automatic Counter For? */}
      <SectionCard labelledBy="uses">
        <SectionHeader
          id="uses"
          title="What Can You Use an Automatic Counter For?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Auto counter runs fit hands-free pacing and live screen displays whenever steady intervals beat tapping by hand:
        </p>

        <ul className="space-y-3">
          {USE_CASES.map((item) => (
            <li
              key={item.title}
              className="w-full flex items-start gap-3 rounded-xl bg-[#F8FAFC] dark:bg-zinc-900/55 border border-[#E2E8F0] dark:border-zinc-800/90 p-4 sm:px-5 sm:py-3.5 text-sm sm:text-[15px] leading-[1.65]"
            >
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0 mt-2.5"
              />
              <span>
                <strong className="text-slate-900 dark:text-zinc-100">{item.title}</strong> {item.body}
              </span>
            </li>
          ))}
        </ul>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Teachers and presenters often project this automatic counter during timed quizzes, group rotations, or math warm-ups so the whole room sees every step clearly from across the hall. Fitness coaches and musicians pair the optional{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Tick Sound</strong> with{' '}
          <CodePill>0.5s</CodePill> or <CodePill>1s</CodePill> intervals to keep a steady cadence without holding a stopwatch. Whenever a routine repeats in fixed blocks, enabling{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Loop Repeat</strong> counts each finished cycle automatically so you stay focused on the activity instead of resetting manually.
        </p>
      </SectionCard>

      {/* Section 8: Automatic vs Manual Counting */}
      <SectionCard labelledBy="auto-vs-manual">
        <SectionHeader
          id="auto-vs-manual"
          title="Automatic vs Manual Counting"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Use this automatic counter for fixed-interval pacing, or switch to our{' '}
          <Link
            to="/"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            manual number counter
          </Link>{' '}
          when every change needs a deliberate tap:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Automatic counter
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Manual counter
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
                    {row.auto}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.manual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          If you want to measure how fast you can click manually against a clock instead, try the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">CPS Test</strong> (listed below).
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
          {AUTO_FAQS.map((item, idx) => (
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

