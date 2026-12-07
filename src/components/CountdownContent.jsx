import { Link } from 'react-router-dom'
import { COUNTDOWN_FAQS } from '../data/countdownFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const SHORTCUT_ROWS = [
  { key: 'Space', action: 'Start or pause the countdown' },
  { key: 'R', action: 'Reset back to your current set duration' },
  { key: 'F', action: 'Toggle fullscreen display (Esc exits)' },
]

const PRESET_ROWS = [
  {
    preset: '1 minute timer (1m)',
    goodFor: 'Quick desk reset, rapid Q&A turn, or one-minute brainstorm',
  },
  {
    preset: '3 minute timer (3m)',
    goodFor: 'Steeping green or black tea, soft-boiled eggs, or short speaking drills',
  },
  {
    preset: '5 minute timer (5m Break)',
    goodFor: 'Short screen break, room transition, or quick tidy-up',
  },
  {
    preset: '10 minute timer (10m)',
    goodFor: 'Classroom warm-up, quick reading sprint, or kitchen simmering',
  },
  {
    preset: '15 minute timer (15m)',
    goodFor: 'Team stand-up meeting, focused cleanup block, or practice quiz',
  },
  {
    preset: '25 minute timer (25m Focus)',
    goodFor: 'Standard work sprint, deep study session, or writing block',
  },
  {
    preset: '45 minute timer (45m)',
    goodFor: 'Full class period, workshop segment, or long rehearsal block',
  },
]

const VISUAL_BULLETS = [
  {
    title: 'Circular progress ring:',
    body: "Drains smoothly from full to empty and switches to bright green with Time's Up! at zero.",
  },
  {
    title: 'Full screen countdown timer (F):',
    body: 'Expands the ring and digits across your whole monitor or projector while hiding the bottom form so students and presenters see only the count down clock and primary controls.',
  },
  {
    title: 'Keep screen awake (Wake):',
    body: 'Uses the browser Screen Wake Lock feature where supported so phones, tablets, and laptops do not dim halfway through a presentation or timed activity.',
  },
  {
    title: 'Clean web timer clock layout:',
    body: 'High-contrast typography in both Light and Dark themes keeps every second legible on classroom boards and shared screens.',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Direction',
    countdown: 'Counts down from set time to 00:00',
    stopwatch: 'Counts up from 00:00 indefinitely',
  },
  {
    feature: 'End alert',
    countdown: 'Chime, flash, green ring, and vibration at zero',
    stopwatch: 'Runs until you manually stop it',
  },
  {
    feature: 'Live adjustments',
    countdown: '+1 Min adds time while running',
    stopwatch: 'Records unlimited lap splits instead',
  },
  {
    feature: 'Best for',
    countdown: 'Cooking, study sprints, meetings, timed tests',
    stopwatch: 'Races, drills, tracking total task time',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'countdown-timer')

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
      <strong className="text-slate-900 dark:text-zinc-100">Choose a preset or enter a custom length:</strong> Click one of the seven top preset buttons (<strong className="text-slate-900 dark:text-zinc-100">1m</strong> through <strong className="text-slate-900 dark:text-zinc-100">45m</strong>, defaulting to <CodePill>05:00</CodePill>), or type numbers into <strong className="text-slate-900 dark:text-zinc-100">Hr</strong>, <strong className="text-slate-900 dark:text-zinc-100">Min</strong>, and <strong className="text-slate-900 dark:text-zinc-100">Sec</strong> at the bottom.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Apply custom digits:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Set Custom Time</strong> so the dial updates to your chosen duration.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Start the clock:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">▶ Start Timer</strong> or press <KeyCap>Space</KeyCap>; the circular ring shrinks smoothly as seconds tick down.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Pause or resume anytime:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">⏸ Pause</strong> or press <KeyCap>Space</KeyCap> to hold the remaining time, then press again to continue from that exact second.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Add time live:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+1 Min</strong> to add sixty seconds without stopping an active run (it also works while paused or finished).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Reset or finish at zero:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> or press <KeyCap>R</KeyCap> to return to your set duration. At <CodePill>00:00</CodePill>, the ring turns green, the card flashes, <strong className="text-slate-900 dark:text-zinc-100">Time&apos;s Up!</strong> appears, mobile devices vibrate, and the chime sounds when <strong className="text-slate-900 dark:text-zinc-100">Alarm On</strong> is enabled.
    </>
  ),
]

export default function CountdownContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online countdown timer to run quick duration blocks from one second to over ninety-nine hours right in your browser. This lightweight online timer needs no sign-up, remembers your last duration and alarm preference locally, and works offline after your first visit.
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
            Tap a preset or type a time, then press <strong className="text-slate-900 dark:text-zinc-100">Start Timer</strong> or{' '}
            <KeyCap>Space</KeyCap> to start this timer with alarm, or jump to{' '}
            <a
              href="#how-to-use-the-countdown-timer"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: How to Use the Countdown Timer */}
      <SectionCard labelledBy="how-to-use-the-countdown-timer">
        <SectionHeader
          id="how-to-use-the-countdown-timer"
          title="How to Use the Countdown Timer"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Setting up a timer countdown takes only a few seconds inside the card above, whether you want to start a timer from a preset or type your own length:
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
            Control this timer clock and online clock timer without moving your mouse (shortcuts pause while typing in an input box):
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

      {/* Section 4: Quick Presets: 1 to 45 Minute Timers */}
      <SectionCard labelledBy="timer-presets">
        <SectionHeader
          id="timer-presets"
          title="Quick Presets: 1 to 45 Minute Timers"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Seven one-click buttons sit across the top bar so you never have to retype common blocks during cooking, studying, or class activities:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Preset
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
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.goodFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Every preset highlights in blue while selected and automatically populates the{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Hr</strong>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Min</strong>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Sec</strong> boxes below so you can see the exact time loaded. Clicking a new preset resets any running countdown immediately so you can jump cleanly into your next task.
        </p>
      </SectionCard>

      {/* Section 5: Set a Timer for Any Length */}
      <SectionCard labelledBy="custom-timer">
        <SectionHeader
          id="custom-timer"
          title="Set a Timer for Any Length"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            When presets do not match your schedule, use the bottom row as a flexible timer with seconds to set a timer for any custom duration. The <strong className="text-slate-900 dark:text-zinc-100">Hr</strong> box accepts <CodePill>0</CodePill> to <CodePill>99</CodePill>, the <strong className="text-slate-900 dark:text-zinc-100">Min</strong> box accepts <CodePill>0</CodePill> to <CodePill>999</CodePill>, and the <strong className="text-slate-900 dark:text-zinc-100">Sec</strong> box accepts <CodePill>0</CodePill> to <CodePill>59</CodePill>; any length under one hour displays as <CodePill>MM:SS</CodePill>, and longer runs automatically switch to <CodePill>HH:MM:SS</CodePill>.
          </p>
          <p>
            Here are two quick examples. To set a timer for 20 minutes (or run a 30 minute timer), leave <strong className="text-slate-900 dark:text-zinc-100">Hr</strong> at <CodePill>0</CodePill>, type <CodePill>20</CodePill> (or <CodePill>30</CodePill>) in <strong className="text-slate-900 dark:text-zinc-100">Min</strong>, keep <strong className="text-slate-900 dark:text-zinc-100">Sec</strong> at <CodePill>0</CodePill>, and click <strong className="text-slate-900 dark:text-zinc-100">Set Custom Time</strong>. To run a 1 hour timer or a 1 hour 30 minute exam block, enter <CodePill>1</CodePill> in <strong className="text-slate-900 dark:text-zinc-100">Hr</strong>, <CodePill>0</CodePill> or <CodePill>30</CodePill> in <strong className="text-slate-900 dark:text-zinc-100">Min</strong>, and <CodePill>0</CodePill> in <strong className="text-slate-900 dark:text-zinc-100">Sec</strong>, then click <strong className="text-slate-900 dark:text-zinc-100">Set Custom Time</strong> and <strong className="text-slate-900 dark:text-zinc-100">▶ Start Timer</strong>.
          </p>
          <p>
            Whenever you apply a custom length with <strong className="text-slate-900 dark:text-zinc-100">Set Custom Time</strong>, your chosen duration saves automatically in browser storage so returning later brings back the exact same starting value without retyping it. Need a short interval like <CodePill>45</CodePill> seconds for a quick stretch or presentation slide? Leave <strong className="text-slate-900 dark:text-zinc-100">Hr</strong> and <strong className="text-slate-900 dark:text-zinc-100">Min</strong> at <CodePill>0</CodePill>, type <CodePill>45</CodePill> in <strong className="text-slate-900 dark:text-zinc-100">Sec</strong>, click <strong className="text-slate-900 dark:text-zinc-100">Set Custom Time</strong>, and press <KeyCap>Space</KeyCap> to start right away.
          </p>
        </div>
      </SectionCard>

      {/* Section 6: Visual Timer: Progress Ring and Full Screen */}
      <SectionCard labelledBy="visual-timer">
        <SectionHeader
          id="visual-timer"
          title="Visual Timer: Progress Ring and Full Screen"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          A clear visual timer makes elapsed time obvious from across a room without squinting at tiny numbers. As the live timer ticks down, the blue circular ring around the countdown clock drains in proportion to the time remaining, creating an unmistakable digital countdown cue for classrooms, workshops, and meetings:
        </p>

        <ul className="space-y-3">
          {VISUAL_BULLETS.map((item) => (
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
          Putting a countdown with timer visuals on a projector takes one click on the fullscreen icon in the top-right corner (or pressing <KeyCap>F</KeyCap>), and pressing <KeyCap>F</KeyCap> or <KeyCap>Esc</KeyCap> returns straight to the regular page.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          In classrooms, workshops, or shared meeting rooms, a large shrinking ring helps everyone pace their work calmly without repeatedly asking how many minutes remain. If a discussion runs slightly over schedule, tapping <strong className="text-slate-900 dark:text-zinc-100">+1 Min</strong> adds sixty seconds right on the fullscreen display without exiting back to the main page or interrupting the room. Switching between Light and Dark themes in the site header also lets you match bright whiteboards or dimly lit lecture halls for clear readability from the back row.
        </p>
      </SectionCard>

      {/* Section 7: Use the 25 and 5 Minute Presets for Pomodoro */}
      <SectionCard labelledBy="pomodoro">
        <SectionHeader
          id="pomodoro"
          title="Use the 25 and 5 Minute Presets for Pomodoro"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            The built-in <strong className="text-slate-900 dark:text-zinc-100">25m Focus</strong> and{' '}
            <strong className="text-slate-900 dark:text-zinc-100">5m Break</strong> presets make it easy to run a classic pomodoro timer without extra setup. Developed by Francesco Cirillo in the late 1980s, the Pomodoro Technique pairs twenty-five minutes of single-task concentration with a five-minute break, followed by a longer break after four completed rounds.
          </p>
          <p>
            Click <strong className="text-slate-900 dark:text-zinc-100">25m Focus</strong> to use this page as a quiet focus timer or study timer, wait for the chime at zero, then tap{' '}
            <strong className="text-slate-900 dark:text-zinc-100">5m Break</strong> as your break timer before starting the next round. Because this tool does not advance rounds automatically, each click gives you a clean transition between tasks, and you can log finished focus blocks across the day with our{' '}
            <Link
              to="/habit-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              online habit counter
            </Link>
            .
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Countdown Clock vs Stopwatch */}
      <SectionCard labelledBy="countdown-vs-stopwatch">
        <SectionHeader
          id="countdown-vs-stopwatch"
          title="Countdown Clock vs Stopwatch"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Countdown timer sessions start from a chosen duration and count down toward zero with an alert, while a stopwatch starts at zero and counts up to measure elapsed time. Choose the tool that matches whether you have a fixed deadline or an open-ended measurement:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Countdown clock
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Stopwatch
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
                    {row.countdown}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.stopwatch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Whenever you need to count up in milliseconds and record lap splits instead of counting down to an alarm, switch to our{' '}
          <Link
            to="/stopwatch"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online stopwatch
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
          {COUNTDOWN_FAQS.map((item, idx) => (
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

