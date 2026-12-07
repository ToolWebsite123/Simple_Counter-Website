import { Link } from 'react-router-dom'
import { REP_FAQS } from '../data/repFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const SETTING_ROWS = [
  {
    setting: 'Exercise',
    defaultVal: 'Push-ups',
    what: 'Picks a preset or custom label for each logged set',
  },
  {
    setting: 'Target Reps',
    defaultVal: '12',
    what: 'Auto-finishes and logs the set once reached',
  },
  {
    setting: 'Target Sets',
    defaultVal: '4',
    what: 'Tracks set progress and fires confetti when matched',
  },
  {
    setting: 'Rest Timer',
    defaultVal: '60 s',
    what: 'Starts a countdown with Skip Rest between sets',
  },
  {
    setting: 'Sound',
    defaultVal: 'On',
    what: 'Plays rep clicks, set chime, rest alert, and vibration',
  },
  {
    setting: 'Wake Lock',
    defaultVal: 'Off',
    what: 'Keeps the screen awake on supported browsers',
  },
  {
    setting: 'Export CSV',
    defaultVal: 'Saved log',
    what: 'Downloads up to 30 logged sets; Clear wipes the log',
  },
]

const ACSM_ROWS = [
  {
    goal: 'Heavy strength',
    reps: '1–6 reps',
    rest: 'At least 3 minutes',
  },
  {
    goal: 'Muscle growth',
    reps: '1–12 reps periodized (mostly 6–12)',
    rest: '1–2 minutes',
  },
  {
    goal: 'Muscular endurance',
    reps: '15+ reps (lighter loads)',
    rest: 'Under 90 seconds',
  },
]

const APP_COMPARISON_ROWS = [
  {
    feature: 'Install needed',
    web: 'No (browser tool)',
    camera: 'Yes (app store)',
    log: 'Yes (app store)',
  },
  {
    feature: 'Sign-up',
    web: 'None',
    camera: 'Usually required',
    log: 'Usually required',
  },
  {
    feature: 'How reps are counted',
    web: 'Manual tap or Space',
    camera: 'Phone camera vision',
    log: 'Manual typing after sets',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'rep-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Pick an exercise:</strong> Choose one of the 6 presets (
      <strong className="text-slate-900 dark:text-zinc-100">Push-ups</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Pull-ups</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Squats</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Sit-ups</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Bench Press</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Bicep Curls</strong>) or type a custom{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Exercise Name</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set Target Reps:</strong> Enter your per-set goal (default{' '}
      <CodePill>12</CodePill>, minimum <CodePill>1</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Adjust Target Sets:</strong> Tap{' '}
      <CodePill>−</CodePill> or <CodePill>+</CodePill> next to{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Target Sets</strong> (default <CodePill>4</CodePill>, minimum{' '}
      <CodePill>1</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set Rest Timer (s):</strong> Enter rest seconds (default{' '}
      <CodePill>60</CodePill>, or <CodePill>0</CodePill> for none).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap or press Space:</strong> Tap{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Tap or Space for +1 Rep</strong> or press{' '}
      <KeyCap>Space</KeyCap> per rep.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Let sets and rest run:</strong> Reaching your target logs the set and starts{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Rest Between Sets</strong> with{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Skip Rest</strong>.
    </>
  ),
]

export default function RepContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online rep counter to count reps, track finished sets, and time rest breaks during any workout. It opens straight in your browser with no download, saves your progress locally, and works offline after your first visit.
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
            Pick an exercise, set your target, then tap or press <KeyCap>Space</KeyCap> for each rep to track reps and sets, or jump to{' '}
            <a
              href="#how-to-use-the-rep-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: How to Use This Reps Counter */}
      <SectionCard labelledBy="how-to-use-the-rep-counter">
        <SectionHeader
          id="how-to-use-the-rep-counter"
          title="How to Use This Reps Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Here is how to count reps and sets with the reps counter card above:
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
              What Each Setting Does
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Each setting keeps your rep count and reps count log clean across sets:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Setting
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Default
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it does
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {SETTING_ROWS.map((row) => (
                  <tr
                    key={row.setting}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.setting}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-700 dark:text-zinc-300 sm:whitespace-nowrap font-medium">
                      {row.defaultVal}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
            Keyboard shortcuts: <KeyCap>Space</KeyCap> adds <CodePill>+1</CodePill> rep, <KeyCap>S</KeyCap> finishes a set early, and{' '}
            <KeyCap>R</KeyCap> resets current reps, sets, and rest (shortcuts pause while typing in an input).
          </p>
        </div>
      </SectionCard>

      {/* Section 4: Why Count Reps? */}
      <SectionCard labelledBy="why-count-reps">
        <SectionHeader
          id="why-count-reps"
          title="Why Count Reps?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Many lifters ask, &ldquo;Should you count reps every workout?&rdquo; Knowing why count reps matters comes down to progressive overload: tracking your work lets you match or beat last session instead of guessing.
          </p>
          <p>
            An honest log frees your mind for breathing and form instead of holding numbers in your head. For non-workout counts without sets or rest breaks, use our{' '}
            <Link
              to="/tally-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              online tally counter
            </Link>
            .
          </p>
        </div>
      </SectionCard>

      {/* Section 5: How Does Rep Counting Affect Muscle Growth? */}
      <SectionCard labelledBy="rep-count-muscle-growth">
        <SectionHeader
          id="rep-count-muscle-growth"
          title="How Does Rep Counting Affect Muscle Growth?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          How does rep counting affect muscle growth? Tracking each set lets you hit proven training zones, push progressive overload, and tally weekly volume. According to the ACSM position stand{' '}
          <em className="italic">Progression Models in Resistance Training for Healthy Adults</em> (2009), beginners use loads for 8 to 12 reps, while there is no single best rep count for building muscle across every goal:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Goal
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Reps per set
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Rest
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {ACSM_ROWS.map((row) => (
                <tr
                  key={row.goal}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.goal}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.reps}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400 sm:whitespace-nowrap">{row.rest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          In the ACSM 2026 resistance training update (its first since 2009), guidance for muscle growth emphasizes higher weekly volume of about 10 sets per muscle group per week, noting that consistency matters more than a perfect program.
        </p>
      </SectionCard>

      {/* Section 6: What Counts as a Rep? */}
      <SectionCard labelledBy="what-counts-as-a-rep">
        <SectionHeader
          id="what-counts-as-a-rep"
          title="What Counts as a Rep?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A clean rep uses a full range of motion with consistent depth every time. For what counts as a squat rep, the powerlifting rule sets a clear standard: hips drop below the top of the knees.
          </p>
          <p>
            People also ask does half reps count toward a set. Half reps do not count as full reps; log partials separately under their own exercise label.
          </p>
          <p>
            On push-ups, pull-ups, or bench press, agree on clear start and finish checkpoints before your first set, such as chest lightly touching a set point and arms extending smoothly at the top. Controlling the lowering phase keeps momentum from turning tough repetitions into quick bounces that inflate your workout log. If fatigue forces you to stop short of clean form before reaching <strong className="text-slate-900 dark:text-zinc-100">Target Reps</strong>, press <KeyCap>S</KeyCap> (<strong className="text-slate-900 dark:text-zinc-100">Finish Set</strong>) so your completed sets log records only honest full repetitions.
          </p>
        </div>
      </SectionCard>

      {/* Section 7: How to Count Reps for Russian Twists */}
      <SectionCard labelledBy="russian-twist-reps">
        <SectionHeader
          id="russian-twist-reps"
          title="How to Count Reps for Russian Twists"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Guides disagree on how to count reps for Russian twists: some count every side touch as <CodePill>1</CodePill> rep, while others count one left-and-right cycle as <CodePill>1</CodePill> rep. Neither method is universally required, so pick one style and stick with it across every workout.
          </p>
          <p>
            Keeping your counting style written directly in <strong className="text-slate-900 dark:text-zinc-100">Exercise Name</strong> (such as &ldquo;Russian Twists (each side)&rdquo; or &ldquo;Russian Twists (full cycles)&rdquo;) removes all doubt when you export your CSV later. Move smoothly from one side to the other without rushing the twist, since tapping a consistent tempo keeps both obliques working evenly on every turn. Once you finish your last planned twist, let the tool log the set and start your rest timer automatically before the next round.
          </p>
          <p>
            For example, <CodePill>20</CodePill> total touches equal <CodePill>10</CodePill> per side, so set{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Target Reps</strong> to <CodePill>20</CodePill> if you count each touch or{' '}
            <CodePill>10</CodePill> if you count full cycles. If you prefer timed ab intervals instead of counting twists, use our{' '}
            <Link
              to="/stopwatch"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              online stopwatch
            </Link>
            .
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Free Web Tool or Rep Counter App? */}
      <SectionCard labelledBy="rep-counter-app">
        <SectionHeader
          id="rep-counter-app"
          title="Free Web Tool or Rep Counter App?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Rep counter apps fall into three groups: a browser tap pad, a camera-based AI app that counts your reps on video, or a workout log app to count reps and sets across blocks. This page is a free browser app for counting reps with no install. Unlike an app that counts reps via phone camera, you tap once per rep while sets, rest countdowns, and logging run automatically:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  This page
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Camera (AI) apps
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Workout log apps
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {APP_COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.feature}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-800 dark:text-zinc-200">
                    {row.web}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.camera}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.log}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
          {REP_FAQS.map((item, idx) => (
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

