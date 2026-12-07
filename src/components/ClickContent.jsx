import { Link } from 'react-router-dom'
import { CLICK_FAQS } from '../data/clickFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const KEYBOARD_SHORTCUTS = [
  { keys: 'Space', action: 'Add +1 click to the total' },
  { keys: '↑ (Up Arrow)', action: 'Add +1 click to the total' },
  { keys: 'R', action: 'Reset & Save the current session' },
  { keys: 'Ctrl+K (Cmd+K)', action: 'Search tools across the site' },
]

const VS_CPS_ROWS = [
  {
    question: 'Goal',
    tool: 'Keep an accurate open-ended total',
    cps: 'Measure clicking pace within a fixed window',
  },
  {
    question: 'Timer',
    tool: 'None (runs until you press Reset & Save)',
    cps: 'Fixed countdown modes (1s, 5s, 10s, 60s)',
  },
  {
    question: 'Result',
    tool: 'Total count, session history list, and CSV export',
    cps: 'Final CPS result, speed rank, and result card',
  },
  {
    question: 'Best for',
    tool: 'Counting events, checks, votes, and repeated actions',
    cps: 'Testing timed click speed',
  },
]

const CLICKER_TYPES = [
  {
    type: 'Mouse input',
    how: 'Left-clicking inside a browser zone with a mouse or touchpad',
    bestFor: 'Desk work, UI checks, and mouse button tests',
  },
  {
    type: 'On-screen counter button',
    how: 'Clicking or tapping a big browser button clicker on desktop or mobile',
    bestFor: 'Touch screens, phones, and tablets',
  },
  {
    type: 'Keyboard input',
    how: 'Pressing Space or ↑ while watching another window or screen',
    bestFor: 'Hands-off-mouse desk tallies',
  },
  {
    type: 'Handheld hand clicker',
    how: 'Pressing a mechanical spring lever or LCD thumb switch',
    bestFor: 'Outdoor door checks without a screen',
  },
]

const USE_CASES_LIST = [
  {
    title: 'UI and website click tests:',
    body: 'Count how many clicks a user flow takes across forms, menus, or checkout steps.',
  },
  {
    title: 'Survey answers:',
    body: 'Tally verbal or paper survey responses quickly as you read through sheets at your desk.',
  },
  {
    title: 'Classroom votes:',
    body: 'Count raised hands or quick poll responses on a projector or tablet.',
  },
  {
    title: 'Game actions:',
    body: 'Track turns, moves, or resource drops manually without leaving your browser tab.',
  },
  {
    title: 'Mouse button checks:',
    body: 'Verify whether an aging mouse switch registers every press cleanly or double-fires unexpectedly.',
  },
  {
    title: 'Repeated tasks:',
    body: 'Log completed support tickets, quality-check units, or practice repetitions and export a CSV at the end of a shift.',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'click-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Click or press Space:</strong> Click anywhere inside the large dashed area, or press{' '}
      <KeyCap>Space</KeyCap> or <KeyCap>↑</KeyCap> on your keyboard, to add one click.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Subtract with − 1:</strong> Click the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">− 1</strong> button below the click area to remove an accidental press (the total stops at zero and never goes negative).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Read the live stats:</strong> Watch{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Live CPS</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Peak CPS</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Avg CPS</strong>, and the real-time{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Speed Graph</strong> above the box update automatically while you count.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Turn sound on or off:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Click Sound</strong> to mute or unmute the synthesized mechanical click sound (your sound preference saves automatically).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Reset, save, and export:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset &amp; Save (R)</strong> to archive the finished session into your saved list (up to 30 sessions) and clear the box back to zero, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Export CSV</strong> to download your current and saved sessions.
    </>
  ),
]

export default function ClickContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online click counter to track every mouse click, touchpad press, or screen tap right in your browser. It needs no signup, saves your current total and recent sessions on your device, and works offline after your first visit.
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
            Click anywhere in the box or press <KeyCap>Space</KeyCap> to count clicks one at a time, press{' '}
            <strong className="text-slate-900 dark:text-zinc-100">−1</strong> to take one away, or jump to{' '}
            <a
              href="#how-to-use-the-click-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Clicker Counter? */}
      <SectionCard labelledBy="what-is-a-clicker-counter">
        <SectionHeader
          id="what-is-a-clicker-counter"
          title="What Is a Clicker Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A clicker counter is a simple browser tool that adds one to your click count each time you click a mouse button, tap a touch screen, or press a key. Instead of keeping track mentally during click counting tasks, this counter clicker updates one large total on screen with visual ripple feedback.
          </p>
          <p>
            Traditional handheld devices require buying a physical spring clicker and show only one number at a time. A browser tool opens on any phone, tablet, or laptop, fixes accidental presses with{' '}
            <strong className="text-slate-900 dark:text-zinc-100">− 1</strong>, saves past runs locally, and exports sessions to CSV.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Click Counter */}
      <SectionCard labelledBy="how-to-use-the-click-counter">
        <SectionHeader
          id="how-to-use-the-click-counter"
          title="How to Use the Click Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Everything you need to count clicks sits inside the card above, so you can start online right away:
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

          <p className="text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
            Using your keyboard turns the page into a quick keyboard counter without touching a mouse:
          </p>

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
            Keyboard shortcuts pause automatically whenever focus is inside a text input or textarea.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: Clicker Counter Features */}
      <SectionCard labelledBy="clicker-counter-features">
        <SectionHeader
          id="clicker-counter-features"
          title="Clicker Counter Features"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          This counting clicker focuses on fast, clutter-free input so every press registers reliably as a responsive count clicker.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="Big Click Area and Tap Counter"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              The main stage is a tall dashed click zone built for mice, touchpads, and touch screens. On phones and tablets, it works as a smooth tap counter with touch-manipulation styling that stops double-tap zoom during rapid tapping counting. Whether you need a steady tap to count surface or a quick tap tap counter, every press triggers a ripple and brief phone vibration.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Live Click Stats"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Four live cards sit above the click area:{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Live CPS</strong> (clicks in the last second),{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Peak CPS</strong> (highest 1-second burst),{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Avg CPS</strong> (total clicks divided by session time), and an animated{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Speed Graph</strong> sparkline refreshed four times per second. These live readouts display clicking pace without interrupting your count.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Click Sound"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Every click plays a crisp mechanical sound generated locally with the browser&apos;s Web Audio API, requiring no audio file downloads and working offline. Click the{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Click Sound</strong> toggle button anytime to switch between audio feedback and silent{' '}
              <strong className="text-slate-900 dark:text-zinc-100">Muted</strong> mode.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Reset & Save and CSV Export"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            }
          >
            <ul className="list-disc list-outside ps-5 marker:text-blue-500 dark:marker:text-blue-400 space-y-2.5 text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">Automatic local saving:</strong> Your active total, peak CPS, mute setting, and up to 30 saved sessions store automatically in browser{' '}
                <CodePill accent>localStorage</CodePill> so refreshing does not wipe your progress (clearing site data or closing a private window clears local storage).
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">One-click session archive:</strong> Pressing{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Reset &amp; Save (R)</strong> logs any non-zero count with its Peak CPS, Avg CPS, and timestamp under{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Saved Click Sessions</strong>, where you can also click{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Clear History</strong>.
              </li>
              <li>
                <strong className="text-slate-900 dark:text-zinc-100">CSV download:</strong> Clicking{' '}
                <strong className="text-slate-900 dark:text-zinc-100">Export CSV</strong> downloads a UTF-8{' '}
                <CodePill>.csv</CodePill> file (<CodePill>Session</CodePill>, <CodePill>Total Clicks</CodePill>,{' '}
                <CodePill>Peak CPS</CodePill>, <CodePill>Avg CPS</CodePill>, <CodePill>Timestamp</CodePill>) that opens cleanly in Excel or Google Sheets.
              </li>
            </ul>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 6: Click Counter vs Click Speed Test */}
      <SectionCard labelledBy="click-counter-vs-cps-test">
        <SectionHeader
          id="click-counter-vs-cps-test"
          title="Click Counter vs Click Speed Test"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Click counter tools focus on keeping an accurate running total for as long as you want to count clicks, rather than racing a short countdown clock. Although live CPS figures appear above the box for reference, this page has no countdown timer or speed ranking; if you want a timed challenge, open our{' '}
          <Link
            to="/cps-test"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            timed CPS test
          </Link>
          .
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Question
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  This tool
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  CPS test
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {VS_CPS_ROWS.map((row) => (
                <tr
                  key={row.question}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.question}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.tool}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">
                    {row.cps}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 7: Mouse, Button and Hand Clicker Counters */}
      <SectionCard labelledBy="mouse-button-hand-clicker">
        <SectionHeader
          id="mouse-button-hand-clicker"
          title="Mouse, Button and Hand Clicker Counters"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Different counting jobs call for a mouse counter, an on-screen button counter, a keyboard press, or a physical hand clicker. This page accepts mouse clicks, touch taps, and keyboard keys inside one large box, while our{' '}
          <Link
            to="/tally-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online tally clicker
          </Link>{' '}
          adds multiple named tabs and custom step sizes when you need them.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Type
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  How it counts
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Best for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {CLICKER_TYPES.map((row) => (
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

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Picking the right input cuts down fatigue during long sessions and reduces missed presses. Left-clicking a mouse works cleanly at a desk, while an on-screen touch zone fits phones and tablets without carrying extra hardware. If you prefer pressing one wide key without touching a mouse, you can use{' '}
          <KeyCap>Space</KeyCap> right here or switch to the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Spacebar Counter</strong> (listed below) for dedicated spacebar tracking.
        </p>
      </SectionCard>

      {/* Section 8: What Can You Count With Click Counting? */}
      <SectionCard labelledBy="what-to-count">
        <SectionHeader
          id="what-to-count"
          title="What Can You Count With Click Counting?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          A simple number clicker in your browser handles everyday click counting across work, study, and hardware checks without opening a spreadsheet or installing extra software:
        </p>

        <ul className="space-y-3">
          {USE_CASES_LIST.map((item) => (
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
          Whenever a job splits into rounds or separate batches, click{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Reset &amp; Save (R)</strong> between runs so each finished total logs automatically under{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Saved Click Sessions</strong> (up to 30 entries). If you accidentally press twice while reading answers aloud, click{' '}
          <strong className="text-slate-900 dark:text-zinc-100">− 1</strong> to bring the count back down without clearing your session. At the end of a workday or test run, click{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Export CSV</strong> to save every session total and timestamp into one spreadsheet file.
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
          {CLICK_FAQS.map((item, idx) => (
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

