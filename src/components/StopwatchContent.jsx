import { Link } from 'react-router-dom'
import { STOPWATCH_FAQS } from '../data/stopwatchFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const SHORTCUT_ROWS = [
  { key: 'Space', action: 'Start, stop, or resume timing' },
  { key: 'L', action: 'Record a lap split (while running)' },
  { key: 'R', action: 'Stop, reset to 00:00.00, and clear laps' },
]

const READ_ROWS = [
  { display: '00:02.38', meaning: '2 seconds and 38 hundredths of a second' },
  { display: '00:45.05', meaning: '45 seconds and 5 hundredths of a second' },
  { display: '01:15.50', meaning: '1 minute, 15 seconds, and 50 hundredths (15.5 seconds)' },
  { display: '60:00.00', meaning: '60 minutes (1 hour), because total minutes keep climbing past 59' },
]

const COMPARISON_ROWS = [
  {
    feature: 'Direction',
    stopwatch: 'Counts up from 00:00.00',
    countdown: 'Counts down from a set time to 00:00',
  },
  {
    feature: 'End behavior',
    stopwatch: 'Keeps running until stopped',
    countdown: 'Rings an alarm and flashes at zero',
  },
  {
    feature: 'Split tracking',
    stopwatch: 'Unlimited laps with Fastest, Average, Slowest',
    countdown: 'Live +1 Min extension instead of laps',
  },
  {
    feature: 'Export',
    stopwatch: 'One-click Export CSV for laps',
    countdown: 'No lap log needed',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'stopwatch')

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
      <strong className="text-slate-900 dark:text-zinc-100">Start timing:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">▶ Start</strong> (or press <KeyCap>Space</KeyCap>) to begin counting up from{' '}
      <CodePill>00:00.00</CodePill>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Record laps:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">🏁 Lap</strong> (or press <KeyCap>L</KeyCap>) while running to stamp a split without interrupting the clock; the newest lap appears at the top of the list.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Stop the clock:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">⏸ Stop</strong> (or press <KeyCap>Space</KeyCap>) to freeze the display and save your elapsed time and laps in local browser storage.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Resume from pause:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">▶ Resume</strong> (or press <KeyCap>Space</KeyCap>) to keep counting right from where you stopped.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Clear everything:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> (or press <KeyCap>R</KeyCap>) to stop the clock, zero the readout back to{' '}
      <CodePill>00:00.00</CodePill>, and clear all recorded laps.
    </>
  ),
]

const USE_CASES = [
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Study blocks:</strong> Run a stopwatch for study sessions to see how long focused reading or problem sets truly take without interrupting flow (many students keep a quiet study stopwatch open beside their notes).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Classroom activities:</strong> Use a classroom stopwatch to time lab reactions, team rotations, or reading-fluency checks on a teacher laptop.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Running laps:</strong> Tap{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Lap</strong> at every track turn or trail marker to compare your{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Fastest Lap</strong> and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Average Lap</strong> splits afterward.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Workout sets:</strong> Time planks, rest holds, or conditioning rounds; when you want to count reps and automatic rest timers instead, use our{' '}
      <Link
        to="/rep-counter"
        className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
      >
        workout rep counter
      </Link>
      .
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Speech practice:</strong> Rehearse presentations or debate openings and stamp a lap at each slide change to spot sections that run long.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Cooking and brewing:</strong> Measure pour-over bloom times, searing intervals, or pan reductions where watching elapsed seconds beats guessing.
    </>
  ),
]

export default function StopwatchContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online stopwatch to measure elapsed time in hundredths of a second, log unlimited lap splits, and export results straight to CSV. This browser stopwatch online runs with no login, saves paused runs locally in your browser, and works offline after your first visit.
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
            Press <KeyCap>Space</KeyCap> or <strong className="text-slate-900 dark:text-zinc-100">Start</strong> to start stopwatch timing, and press{' '}
            <KeyCap>L</KeyCap> for a lap, or jump to{' '}
            <a
              href="#how-to-use-the-online-stopwatch"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: How to Use the Online Stopwatch */}
      <SectionCard labelledBy="how-to-use-the-online-stopwatch">
        <SectionHeader
          id="how-to-use-the-online-stopwatch"
          title="How to Use the Online Stopwatch"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Everything you need to start a stopwatch or set a stopwatch session sits inside the stop watch card above:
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

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Control this web stopwatch hands-free on desktop keyboards (shortcuts pause automatically while typing inside any input box):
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
                {SHORTCUT_ROWS.map((row) => (
                  <tr
                    key={row.key}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3 px-4 sm:px-5 sm:whitespace-nowrap">
                      <kbd className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-zinc-800/90 border border-[#E2E8F0] dark:border-zinc-700 font-mono text-xs font-medium text-slate-800 dark:text-zinc-200">
                        {row.key}
                      </kbd>
                    </td>
                    <td className="py-3 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 4: Lap Times: Fastest, Slowest and Average */}
      <SectionCard labelledBy="lap-times">
        <SectionHeader
          id="lap-times"
          title="Lap Times: Fastest, Slowest and Average"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Running a stopwatch with lap splits lets you compare every round instead of only seeing one final total. Each row in the lap timer list displays two values side by side: the individual split time prefixed with <CodePill>+</CodePill> (how long that single lap took) and the cumulative total time since you pressed <strong className="text-slate-900 dark:text-zinc-100">Start</strong>.
          </p>
          <p>
            For example, if <strong className="text-slate-900 dark:text-zinc-100">Lap 1</strong> finishes at <CodePill>00:00.79</CodePill>, both its lap split (<CodePill>+00:00.79</CodePill>) and total time (<CodePill>00:00.79</CodePill>) match. If you press <strong className="text-slate-900 dark:text-zinc-100">Lap</strong> again forty hundredths later, <strong className="text-slate-900 dark:text-zinc-100">Lap 2</strong> shows <CodePill>+00:00.40</CodePill> for its split time and <CodePill>00:01.19</CodePill> for the total time (<CodePill>00:00.79 + 00:00.40</CodePill>).
          </p>
          <p>
            Once you record at least two laps, three summary cards appear automatically above the list showing your <strong className="text-slate-900 dark:text-zinc-100">Fastest Lap</strong>, <strong className="text-slate-900 dark:text-zinc-100">Average Lap</strong>, and <strong className="text-slate-900 dark:text-zinc-100">Slowest Lap</strong>. Whenever your fastest and slowest lap times differ, colored <strong className="text-slate-900 dark:text-zinc-100">Fastest</strong> and <strong className="text-slate-900 dark:text-zinc-100">Slowest</strong> badges highlight those exact rows so pacing drops stand out immediately.
          </p>
        </div>
      </SectionCard>

      {/* Section 5: How to Read a Stopwatch */}
      <SectionCard labelledBy="how-to-read-a-stopwatch">
        <SectionHeader
          id="how-to-read-a-stopwatch"
          title="How to Read a Stopwatch"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            What is a stopwatch readout actually telling you? A digital stopwatch clock counts forward from zero using the <CodePill accent>MM:SS.HH</CodePill> format: minutes before the colon, seconds after the colon, and hundredths of a second after the decimal point.
          </p>
          <p>
            If you wonder how do you read a stopwatch quickly during drills, check these sample displays:
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Display
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Meaning
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {READ_ROWS.map((row) => (
                <tr
                  key={row.display}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-mono font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.display}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Every two-digit decimal after the dot represents <CodePill>0.01</CodePill> seconds (<CodePill>100</CodePill> hundredths make one full second). Knowing how to read a stopwatch at a glance makes comparing close finishes and split differences effortless.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Because this tool displays hundredths of a second rather than whole seconds alone, small pacing improvements show up right away between practice runs. For instance, finishing a lap in <CodePill>00:44.82</CodePill> instead of <CodePill>00:45.10</CodePill> is a drop of <CodePill>28</CodePill> hundredths of a second, which is easy to overlook on a plain second-hand clock. Leading zeros keep every digit aligned in a steady column so the minutes, seconds, and decimals never jump left or right while the numbers climb. Once a long timing block passes one full hour, the left two digits simply continue upward to <CodePill>60:00.00</CodePill>, <CodePill>75:30.00</CodePill>, and beyond, making long elapsed durations straightforward to read without switching layouts.
        </p>
      </SectionCard>

      {/* Section 6: Export Lap Times to CSV */}
      <SectionCard labelledBy="export-csv">
        <SectionHeader
          id="export-csv"
          title="Export Lap Times to CSV"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Once you record stopwatch splits, you do not have to copy numbers out by hand. Click <strong className="text-slate-900 dark:text-zinc-100">↓ Export CSV</strong> beside the <strong className="text-slate-900 dark:text-zinc-100">Laps</strong> heading to download a spreadsheet-ready file named <CodePill>stopwatch_laps_YYYY-MM-DD.csv</CodePill> that opens cleanly in Microsoft Excel, Google Sheets, or Apple Numbers.
          </p>
          <p>
            Each row from this stopwatch with time log exports chronologically from <strong className="text-slate-900 dark:text-zinc-100">Lap 1</strong> upward under three columns: <CodePill>Lap</CodePill>, <CodePill>Split Time</CodePill>, and <CodePill>Total Time</CodePill> (both time columns formatted as <CodePill>MM:SS.HH</CodePill>). That makes it easy to chart progress across practice sessions or share drill sheets with a coach or teammate.
          </p>
        </div>
      </SectionCard>

      {/* Section 7: Ways to Use a Stopwatch */}
      <SectionCard labelledBy="stopwatch-uses">
        <SectionHeader
          id="stopwatch-uses"
          title="Ways to Use a Stopwatch"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          A simple browser stop watch timer fits both everyday routines and timed drills:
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
          Keyboard shortcuts make timing practical even when your hands are busy with books, lab gear, or slides. Tapping <KeyCap>Space</KeyCap> starts or pauses the clock without hunting for a small button, while pressing <KeyCap>L</KeyCap> marks a clean split every time you finish a chapter, experiment step, or presentation slide. When you pause at the end of a session, the elapsed time and full lap table stay saved in local browser storage so you can review your fastest, slowest, and average splits later. If you are timing outdoors on a phone or tablet, turning on <strong className="text-slate-900 dark:text-zinc-100">Keep Awake</strong> prevents the screen from dimming between laps so the display stays readable at a glance.
        </p>
      </SectionCard>

      {/* Section 8: Online Stopwatch vs Countdown Timer */}
      <SectionCard labelledBy="stopwatch-vs-timer">
        <SectionHeader
          id="stopwatch-vs-timer"
          title="Online Stopwatch vs Countdown Timer"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Online stopwatch sessions begin at zero and count up until you press <strong className="text-slate-900 dark:text-zinc-100">Stop</strong>, whereas a countdown timer starts at a fixed duration and alerts you at zero. People often search for a stopwatch timer or timer stopwatch when deciding which direction fits their task:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Stopwatch
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Countdown timer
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
                    {row.stopwatch}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.countdown}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          If you need a fixed 5-minute, 15-minute, or custom duration with an alarm chime at zero, switch to our{' '}
          <Link
            to="/countdown-timer"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online countdown timer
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
          {STOPWATCH_FAQS.map((item, idx) => (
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

