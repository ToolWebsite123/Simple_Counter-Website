import { Link } from 'react-router-dom'
import { PEOPLE_FAQS } from '../data/peopleFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const READOUT_ROWS = [
  {
    readout: 'Current occupancy',
    meaning: 'Number of individuals inside the room right now (Total Entered − Total Exited)',
  },
  {
    readout: 'Spots remaining & % full',
    meaning: 'Open room below your Max Capacity setting plus percentage progress bar',
  },
  {
    readout: 'Total Entered',
    meaning: 'Cumulative sum of every + 1 IN tap since your last reset',
  },
  {
    readout: 'Total Exited',
    meaning: 'Cumulative sum of every − 1 OUT tap since your last reset',
  },
  {
    readout: 'Peak Occupancy',
    meaning: 'Highest simultaneous number reached at any moment during the session',
  },
]

const DOOR_TIPS = [
  {
    title: 'Pick one invisible threshold line:',
    body: 'Count each visitor the moment they cross the doorframe rather than waiting until they walk farther inside.',
  },
  {
    title: 'Assign one counter per doorway:',
    body: 'If a venue has two entrances, station one headcounter at each door instead of guessing across a hallway.',
  },
  {
    title: 'Enable Keep Awake on phones:',
    body: 'Turn on Keep Awake before a busy shift so your screen never dims mid-entry.',
  },
  {
    title: 'Use tactile cues instead of staring down:',
    body: 'Keep Sound or mobile vibration enabled so you can watch the queue counter lane while tapping with your thumb.',
  },
  {
    title: 'Re-check during slow lulls:',
    body: 'During quiet moments, compare your head counter readout against a quick visual sweep of the room to correct missed exits early.',
  },
]

const PLACE_ROWS = [
  {
    place: 'Classrooms and labs',
    what: 'Use as a student counter or attendance counter for head counts and field trips',
  },
  {
    place: 'Places of worship',
    what: 'Use this counter across main halls, overflow rooms, and classes',
  },
  {
    place: 'Libraries and museums',
    what: 'Track library patron counter traffic, reading rooms, and exhibit entries',
  },
  {
    place: 'Retail stores and cafes',
    what: 'Act as a customer counter to count customers and manage front-door queues',
  },
  {
    place: 'Gyms, pools, and studios',
    what: 'Monitor shared floor occupancy against posted room limits',
  },
  {
    place: 'Community events and halls',
    what: 'Serve as an event counter or crowd counters for workshops, talks, and doors',
  },
]

const SENSOR_ROWS = [
  {
    feature: 'Cost',
    online: 'Free in any browser',
    clicker: 'About $5–$25 per clicker',
    sensor: 'Hundreds to thousands plus install',
  },
  {
    feature: 'IN / OUT tracking',
    online: 'Dedicated + 1 IN and − 1 OUT buttons',
    clicker: 'Count up only (needs two units)',
    sensor: 'Automatic bidirectional beam or video',
  },
  {
    feature: 'Live readouts',
    online: 'Occupancy, % full, Total In/Out, Peak',
    clicker: 'Single running total only',
    sensor: 'Automated dashboards and reports',
  },
  {
    feature: 'Setup time',
    online: 'Instant; works offline after first visit',
    clicker: 'Instant',
    sensor: 'Hardware mounting and calibration',
  },
  {
    feature: 'Staffing',
    online: 'Requires someone tapping at the door',
    clicker: 'Requires someone clicking',
    sensor: 'Runs unattended 24/7',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'people-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Set Max Capacity:</strong> Enter your personal room threshold in the{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Max Capacity</strong> box (defaults to{' '}
      <CodePill>100</CodePill>, minimum <CodePill>1</CodePill>).
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap + 1 IN / ENTRY:</strong> Press the green{' '}
      <strong className="text-slate-900 dark:text-zinc-100">+ 1 IN / ENTRY</strong> button (or press{' '}
      <KeyCap>Space</KeyCap>, <KeyCap>↑</KeyCap>, or <KeyCap>+</KeyCap> on a keyboard) each time someone walks in.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Tap − 1 OUT / EXIT:</strong> Press the red{' '}
      <strong className="text-slate-900 dark:text-zinc-100">− 1 OUT / EXIT</strong> button (or press{' '}
      <KeyCap>↓</KeyCap> or <KeyCap>-</KeyCap>) when someone leaves; the button disables at zero so occupancy never drops below{' '}
      <CodePill>0</CodePill>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Watch capacity alerts:</strong> The progress bar turns amber at 85% full and switches to red with an{' '}
      <strong className="text-slate-900 dark:text-zinc-100">AT CAPACITY</strong> badge, chime, and vibration at 100%, while still letting you tap{' '}
      <CodePill>+ 1 IN</CodePill> if someone enters anyway.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Keep awake, mute, or reset:</strong> Toggle{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Sound</strong> or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Keep Awake</strong> (on supported devices) during a shift, and click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> to confirm and zero all session numbers while keeping your capacity setting.
    </>
  ),
]

export default function PeopleContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online people counter to track entries, exits, and live room occupancy directly in your browser. It runs free with no signup, simplifies everyday people counting on phones or laptops, saves your numbers locally, and works offline after your first visit.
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
            Set your max capacity, then tap <strong className="text-slate-900 dark:text-zinc-100">+ 1 IN</strong> for each entry and{' '}
            <strong className="text-slate-900 dark:text-zinc-100">− 1 OUT</strong> for each exit to count people, or jump to{' '}
            <a
              href="#how-to-use-the-people-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is an Online Occupancy Counter? */}
      <SectionCard labelledBy="what-is-a-people-counter">
        <SectionHeader
          id="what-is-a-people-counter"
          title="What Is an Online Occupancy Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            An online occupancy counter is a manual browser tool that tracks how many individuals are inside a space as you tap buttons for entries and exits. Unlike overhead infrared beams or ceiling cameras sold as hardware occupancy counters, this person counter needs no installation, cables, or monthly software fees.
          </p>
          <p>
            Counting people on a phone or tablet replaces mental math and dual handheld clickers with one screen showing live totals, remaining spots, and peak headcount. Staff sometimes refer to it as a ppl counter or counter person tool when tracking a count of people across a doorway.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the People Counter */}
      <SectionCard labelledBy="how-to-use-the-people-counter">
        <SectionHeader
          id="how-to-use-the-people-counter"
          title="How to Use the People Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Every door control sits inside the card above, turning your screen into a responsive people clicker in seconds:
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

      {/* Section 5: Occupancy, Capacity and Peak Explained */}
      <SectionCard labelledBy="occupancy-capacity-peak">
        <SectionHeader
          id="occupancy-capacity-peak"
          title="Occupancy, Capacity and Peak Explained"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Live occupancy counting follows a clear formula:{' '}
          <CodePill accent>occupancy = total entered − total exited</CodePill>. Together with your capacity counter bar, these readouts separate who is inside right now from total traffic across the whole day.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Readout
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  What it means
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {READOUT_ROWS.map((row) => (
                <tr
                  key={row.readout}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.readout}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Unlike basic occupancy counters or capacity counters that show only one digit, keeping all five readouts visible helps spot bottlenecks. The{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Max Capacity</strong> value you type is only your own alert threshold and does not replace the official legal occupancy limit set by your local fire code or building authority.
        </p>
      </SectionCard>

      {/* Section 6: How to Run an Accurate Door Count */}
      <SectionCard labelledBy="door-count-tips">
        <SectionHeader
          id="door-count-tips"
          title="How to Run an Accurate Door Count"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Because this browser tool works as a manual clicker for counting people, steady doorway habits keep your entry counter aligned with the room:
        </p>

        <ul className="space-y-3">
          {DOOR_TIPS.map((item) => (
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
          During sudden rushes when families or large groups enter together, count them in quick twos or threes as they pass your threshold rather than letting a cluster blur into one tap. If another volunteer takes over the door mid-shift, hand off the same phone or keep the browser tab open so local storage keeps the running totals intact. Before pressing{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Reset</strong> at the end of a service or event, jot down{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Total Entered</strong> and{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Peak Occupancy</strong> so your final log stays accurate.
        </p>
      </SectionCard>

      {/* Section 7: Who Uses Occupancy and Attendance Counters? */}
      <SectionCard labelledBy="who-uses-it">
        <SectionHeader
          id="who-uses-it"
          title="Who Uses Occupancy and Attendance Counters?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          People counter tools help staff, volunteers, and organizers manage rooms, lines, and programs without buying dedicated hardware. From church people counting at weekend services to queue counting at a retail door, one screen handles everyday attendance and visitor counting.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Place
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  What to count
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {PLACE_ROWS.map((row) => (
                <tr
                  key={row.place}
                  className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                    {row.place}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Teams use this screen as an attendance clicker, patron counter, customer counters display, or entry counters log whenever they need to count visitors quickly with zero setup.
        </p>
      </SectionCard>

      {/* Section 8: Online Door Clicker vs Counting Sensors */}
      <SectionCard labelledBy="online-vs-sensors">
        <SectionHeader
          id="online-vs-sensors"
          title="Online Door Clicker vs Counting Sensors"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          This online people counter fills the gap between a pocket mechanical clicker and ceiling-mounted hardware sensors. If you only need a one-way tap pad with custom steps and history exports rather than an IN/OUT room gauge, use our{' '}
          <Link
            to="/tally-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online tally clicker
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
                  This online tool
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Hand clicker
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Sensor or camera
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {SENSOR_ROWS.map((row) => (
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
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.clicker}</td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.sensor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Section 9: Counting Several Groups at Once */}
      <SectionCard labelledBy="several-groups">
        <SectionHeader
          id="several-groups"
          title="Counting Several Groups at Once"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          This page tracks one shared room total at a time. When your person counting job needs separate side-by-side totals for adults, kids, VIPs, or multiple entry lanes with a combined Grand Total, switch to our{' '}
          <Link
            to="/multi-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            multi counter grid
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 10: FAQs */}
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
          {PEOPLE_FAQS.map((item, idx) => (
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

