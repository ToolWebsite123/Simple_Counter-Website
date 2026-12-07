import { Link } from 'react-router-dom'
import { HABIT_FAQS } from '../data/habitFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const SCREEN_ROWS = [
  {
    item: 'Today x / goal (%)',
    meaning: "Today's count, target, and percentage toward 100%",
  },
  {
    item: 'Progress bar',
    meaning: "Color fill showing how close you are to today's target",
  },
  {
    item: '✓ Goal Hit badge',
    meaning: 'Appears with a green card border once today reaches your goal',
  },
  {
    item: 'Streak',
    meaning: 'Consecutive local days meeting your daily goal (up to 365 days checked)',
  },
  {
    item: '14-day grid',
    meaning: 'Last 14 days: solid color = goal hit, light tint = partial, gray = zero',
  },
  {
    item: '✎ button',
    meaning: 'Opens inline fields to edit the habit name or daily goal',
  },
  {
    item: '✕ button',
    meaning: 'Confirms and deletes the habit and its history (when 2+ habits exist)',
  },
  {
    item: '🔊 / 🔇 button',
    meaning: 'Turns click sounds and the goal-hit chime on or off',
  },
]

const HABIT_IDEAS_ROWS = [
  { habit: 'Glasses of water', goal: '8 glasses' },
  { habit: 'Pages read', goal: '20 pages' },
  { habit: 'Steps (in thousands)', goal: '8 (for 8,000 steps)' },
  { habit: 'Push-ups', goal: '30 reps' },
  { habit: 'Meditation minutes', goal: '10 minutes' },
  { habit: 'Sober day (sober day counter)', goal: '1 check-in per day' },
]

const COMPARISON_ROWS = [
  {
    feature: 'Sign-up',
    page: 'None',
    apps: 'Usually required',
    paper: 'None',
    notion: 'Account required',
  },
  {
    feature: 'Reminders',
    page: 'None',
    apps: 'Push alerts',
    paper: 'None',
    notion: 'Manual or paid add-ons',
  },
  {
    feature: 'Device sync',
    page: 'Single browser only',
    apps: 'Cloud sync across devices',
    paper: 'Physical sheet only',
    notion: 'Cloud sync',
  },
  {
    feature: 'Privacy',
    page: 'Stored locally in browser',
    apps: 'Stored on app servers',
    paper: 'Stays on paper',
    notion: 'Stored in cloud workspace',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'habit-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Enter a habit name:</strong> Type a routine into{' '}
      <strong className="text-slate-900 dark:text-zinc-100">New Daily Habit</strong> at the top of the card.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Set your Daily Goal:</strong> Pick any whole number from{' '}
      <CodePill>1</CodePill> upward (defaults to <CodePill>10</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Click + Add Habit:</strong> Your new card appears at the bottom with its own color, progress bar, and 14-day grid.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap +1 or − as you go:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+1</strong> each time you complete a unit (you can tap past your goal) or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">−</strong> to fix an extra tap down to <CodePill>0</CodePill>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Edit or remove cards:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">✎</strong> to change a habit&apos;s name or goal, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">✕</strong> (available whenever more than one habit is active) to delete a card and its history.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Review the 14-day grid:</strong> Hover over any square along the bottom of a card to read that date&apos;s exact count versus your target.
    </>
  ),
]

export default function HabitContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online habit tracker to build steady routines, tap off daily goals, and follow your progress across a 14-day grid. This private browser habit counter lets you track habits with zero sign-up, stores everything on your own device, and works offline after your first visit.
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
            Add a habit, set a daily goal, and tap <strong className="text-slate-900 dark:text-zinc-100">+1</strong> each time to stay consistent with daily habits, or jump to{' '}
            <a
              href="#how-to-use-the-habit-tracker"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Habit Tracker? */}
      <SectionCard labelledBy="what-is-a-habit-tracker">
        <SectionHeader
          id="what-is-a-habit-tracker"
          title="What Is a Habit Tracker?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A simple tool for habit tracking records whether you completed a routine each day so your effort stays visible instead of fading from memory. Author James Clear describes the basic approach as keeping a wall calendar and crossing off every day you follow through on a behavior.
          </p>
          <p>
            Many checklists only offer a plain yes or no box, which hides partial progress on larger routines. Counting exact amounts makes tracking habits more flexible: you can log <CodePill>8</CodePill> glasses of water, <CodePill>20</CodePill> pages read, or <CodePill>33</CodePill> mindfulness repetitions one tap at a time until your daily bar hits <CodePill>100%</CodePill>.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Habit Tracker */}
      <SectionCard labelledBy="how-to-use-the-habit-tracker">
        <SectionHeader
          id="how-to-use-the-habit-tracker"
          title="How to Use the Habit Tracker"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          The page opens with three starter cards (<strong className="text-slate-900 dark:text-zinc-100">Glasses of Water</strong> at <CodePill>8</CodePill>,{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Pages Read</strong> at <CodePill>20</CodePill>, and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Daily Zikr / Mindfulness</strong> at <CodePill>33</CodePill>) so you can start right away or customize your list to track habits that fit your routine:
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
              </svg>
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              What the Screen Shows
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Every card on this habit counter puts today&apos;s progress and recent history in one view:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Item
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it means
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {SCREEN_ROWS.map((row) => (
                  <tr
                    key={row.item}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.item}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 5: How Streaks Work */}
      <SectionCard labelledBy="how-streaks-work">
        <SectionHeader
          id="how-streaks-work"
          title="How Streaks Work"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A day streak measures consecutive local calendar days where your logged total reaches or exceeds your daily goal. On this streak counter, today stays open as a grace window: if you met your goal yesterday and have not finished today yet, your existing streak count stays visible until midnight and increases by one the moment you hit today&apos;s target.
          </p>
          <p>
            If a prior day finishes below your goal (either zero or a partial total), the active streak resets to <CodePill>0 days</CodePill>, even though your partial square stays shaded in the 14-day grid. When a slip happens, follow James Clear&apos;s practical rule to never miss twice: treat one missed day as an exception and get back on schedule tomorrow so a new run starts right away.
          </p>
          <p>
            The streak calculation looks back up to <CodePill>365</CodePill> local calendar days from your device clock, so days roll over at your own midnight rather than a distant server time zone. Watching the color-coded 14-day grid directly under each card gives quick visual feedback even when an active streak restarts after an off day, because solid squares still mark every completed day and lightly tinted squares show partial effort. If you accidentally tap <strong className="text-slate-900 dark:text-zinc-100">+1</strong> too many times today, click <strong className="text-slate-900 dark:text-zinc-100">−</strong> to bring today&apos;s count back down accurately without altering any past day&apos;s square.
          </p>
        </div>
      </SectionCard>

      {/* Section 6: Habits to Track and Daily Goal Ideas */}
      <SectionCard labelledBy="habits-to-track">
        <SectionHeader
          id="habits-to-track"
          title="Habits to Track and Daily Goal Ideas"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Deciding what habits to track works best when you keep your initial habit list focused on three or four realistic routines instead of overloading one screen. Good habits to track have clear numbers you can tap in seconds, and if your goal includes timed sets and rest breaks for push-ups or squats, pair this page with our{' '}
          <Link
            to="/rep-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            workout rep counter
          </Link>
          :
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Habit
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Example daily goal
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {HABIT_IDEAS_ROWS.map((row) => (
                <tr
                  key={row.habit}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.habit}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Pick a daily goal small enough that you can finish it even on busy weekdays, because hitting a modest target consistently builds stronger momentum than chasing an ambitious target you skip twice a week. You can customize the three starter cards right away using <strong className="text-slate-900 dark:text-zinc-100">✎</strong> to adjust names or targets, or delete cards you do not need with <strong className="text-slate-900 dark:text-zinc-100">✕</strong> while keeping at least one active card on screen. As a routine becomes automatic after a few steady weeks, edit the daily goal upward by one or two units or add a fresh card with <strong className="text-slate-900 dark:text-zinc-100">+ Add Habit</strong>.
        </p>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Mixing a few small healthy habits with one personal focus keeps daily check-ins quick and sustainable. For structured Arabic or Urdu remembrance with preset adhkar and 33/99/100 rounds, open our{' '}
          <Link
            to="/tasbih-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            digital tasbih counter
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 7: Daily, Weekly or Monthly Tracking */}
      <SectionCard labelledBy="daily-weekly-monthly">
        <SectionHeader
          id="daily-weekly-monthly"
          title="Daily, Weekly or Monthly Tracking"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            This tool is built specifically as a daily habit tracker for everyday routines that reset each local midnight. It does not include built-in weekly schedule toggles, a monthly view, or a yearly chart.
          </p>
          <p>
            If you follow a weekly target (such as running three times a week) or a 30 day personal challenge, you have two simple workarounds. Either divide a weekly volume by seven to create a smaller daily habit goal, or log a <CodePill>1</CodePill> on the days you complete the task and scan the 14-day grid to verify how many squares you filled across the past two weeks.
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Online Tool vs Apps and Printables */}
      <SectionCard labelledBy="apps-vs-printables">
        <SectionHeader
          id="apps-vs-printables"
          title="Online Tool vs Apps and Printables"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Habit tracker apps, paper grids, and browser counters each make different trade-offs between convenience and privacy. This simple digital page runs online in any browser with zero sign-up, while phone tools add notifications and a printable calendar sheet stays completely offline on your desk:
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
                  Phone apps
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Paper or PDF
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Notion or spreadsheet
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
                    {row.page}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.apps}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.paper}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.notion}</td>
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
          {HABIT_FAQS.map((item, idx) => (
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

