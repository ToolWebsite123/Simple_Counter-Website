import { Link } from 'react-router-dom'
import { SPACEBAR_FAQS } from '../data/spacebarFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const MODE_ROWS = [
  {
    mode: 'Free',
    shows: 'Total Hits (Time Left shows ∞, no rate or PNG card)',
    bestFor: 'Casual tapping, switch checks, and untimed warm-ups',
  },
  {
    mode: '1s',
    shows: 'Hits, 1.00s countdown, Hits / Sec, Best (1s), PNG card',
    bestFor: 'Testing peak burst reaction speed',
  },
  {
    mode: '5s',
    shows: 'Hits, 5.00s countdown, Hits / Sec, Best (5s), PNG card',
    bestFor: 'Default quick benchmark and daily practice',
  },
  {
    mode: '10s',
    shows: 'Hits, 10.00s countdown, Hits / Sec, Best (10s), PNG card',
    bestFor: 'Balanced rhythm and stamina check',
  },
  {
    mode: '30s',
    shows: 'Hits, 30.00s countdown, Hits / Sec, Best (30s), PNG card',
    bestFor: 'Endurance pacing and sustained finger control',
  },
]

const FASTER_TIPS = [
  {
    title: 'Hover near the reset point:',
    body: 'Let the key rise just enough to actuate again instead of lifting your finger high off the keycap.',
  },
  {
    title: 'Alternate two fingers:',
    body: 'Switching between left and right index fingers or thumbs lets one finger rebound while the other strikes the bar.',
  },
  {
    title: 'Press near the center:',
    body: 'Hitting space bar edges wobbles wide keycaps; tapping the middle keeps both stabilizers level.',
  },
  {
    title: 'Keep wrists relaxed:',
    body: 'A neutral wrist prevents forearm tension from slowing your rhythm during 10-second or 30-second runs.',
  },
  {
    title: 'Use a firm desk:',
    body: 'A sliding laptop or soft mat absorbs force, so a solid surface returns faster feedback.',
  },
]

const COMPARISON_ROWS = [
  {
    feature: 'Primary input',
    spacebar: 'Keyboard Space key or on-screen button',
    cps: 'Mouse button or touch pad',
  },
  {
    feature: 'Timed modes',
    spacebar: 'Free, 1s, 5s, 10s, 30s',
    cps: '1s, 5s, 10s, 60s',
  },
  {
    feature: 'Speed metric',
    spacebar: 'Hits / Sec (spacebar cps)',
    cps: 'Clicks Per Second (CPS)',
  },
  {
    feature: 'Key-hold protection',
    spacebar: 'Ignores key repeat (!e.repeat)',
    cps: 'Counts distinct clicks only',
  },
  {
    feature: 'Best for',
    spacebar: 'Keyboard bounce tests and cps test spacebar drills',
    cps: 'Mouse clicking speed and finger stamina',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'spacebar-counter')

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
      <strong className="text-slate-900 dark:text-zinc-100">Pick a mode:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Free</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">1s</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">5s</strong> (default),{' '}
      <strong className="text-slate-900 dark:text-zinc-100">10s</strong>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">30s</strong> in the top bar.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Start hitting the spacebar:</strong> Press your{' '}
      <KeyCap>Space</KeyCap> key or tap the on-screen{' '}
      <strong className="text-slate-900 dark:text-zinc-100">SPACEBAR</strong> button; the timer starts on your first hit.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Keep tapping cleanly:</strong> Press and release quickly while{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Hits</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Time Left</strong>, and{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Hits / Sec</strong> update live. Holding the key down never adds repeated hits.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Review and save:</strong> At <CodePill>0.00s</CodePill>, the pad locks and displays total hits, rate, and rank badge. Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Download PNG Card</strong> to save a{' '}
      <CodePill>900×500</CodePill> score card, and watch for confetti on a{' '}
      <strong className="text-slate-900 dark:text-zinc-100">New Personal Best!</strong>.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Mute or restart:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Sound</strong> to toggle click audio and the finish chime, and click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Restart (R)</strong> or press <KeyCap>R</KeyCap> anytime to run again.
    </>
  ),
]

export default function SpacebarContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online spacebar counter to test how fast you press the space bar in 1, 5, 10, or 30 seconds, or count freely with no clock. This browser space bar counter needs no login, saves personal bests locally, and works offline after your first visit.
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
            Pick a mode, then start hitting the spacebar; the timer starts on your first press, or jump to{' '}
            <a
              href="#how-to-use-the-spacebar-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to use it
            </a>
            .
          </p>
        </div>
      </div>

      {/* Section 3: What Is a Space Bar Counter? */}
      <SectionCard labelledBy="what-is-a-spacebar-counter">
        <SectionHeader
          id="what-is-a-spacebar-counter"
          title="What Is a Space Bar Counter?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V7zm3 3h.01M10 10h.01M13 10h.01M16 10h.01M7 14h10" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A space bar counter records each press of your space key and divides total hits by elapsed time. Spacebar counting ignores keyboard auto-repeat while you hold the key down, so every digit reflects a real press and release.
          </p>
          <p>
            Players, typists, and hardware testers use a space counter to check rhythm, warm up fingers, or verify a switch responds cleanly. Each tap triggers a mechanical click sound (when enabled) and animates the on-screen key graphic.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Use the Spacebar Counter */}
      <SectionCard labelledBy="how-to-use-the-spacebar-counter">
        <SectionHeader
          id="how-to-use-the-spacebar-counter"
          title="How to Use the Spacebar Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Everything for running a timed sprint or casual tally lives inside the spacebar click counter card above:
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-zinc-100">
              Which Mode Should You Pick?
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7]">
            Each timer shapes your spacebar test differently, from explosive short bursts to longer endurance drills in a space bar test:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Mode
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it shows
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Best for
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {MODE_ROWS.map((row) => (
                  <tr
                    key={row.mode}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.mode}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.shows}</td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 5: Space Bar Clicker Test and Speed Test */}
      <SectionCard labelledBy="spacebar-speed-test">
        <SectionHeader
          id="spacebar-speed-test"
          title="Space Bar Clicker Test and Speed Test"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Spacebar counter timers convert your tap total into a clear pace with one formula:{' '}
            <CodePill accent>hits per second = hits ÷ seconds</CodePill>. For example, landing{' '}
            <CodePill>40</CodePill> hits during a <CodePill>5</CodePill>-second spacebar speed test equals{' '}
            <CodePill>40 ÷ 5 = 8.00</CodePill> hits per second.
          </p>
          <p>
            People search for this tool as a space bar click test, spacebar clicker test, spacebar click test, space bar speed test, spacebar cps test, or space bar cps test. Whatever label you prefer, it measures raw press speed over a fixed window and saves your personal{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Best</strong> per timed mode in browser{' '}
            <CodePill>localStorage</CodePill>.
          </p>
          <p>
            While a timed sprint runs, <strong className="text-slate-900 dark:text-zinc-100">Hits / Sec</strong> updates continuously so you can feel whether your pace holds steady. Once time expires, the final rate calculates across the full timer and unlocks your downloadable PNG card.
          </p>
        </div>
      </SectionCard>

      {/* Section 6: How to Hit the Spacebar Faster */}
      <SectionCard labelledBy="hit-spacebar-faster">
        <SectionHeader
          id="hit-spacebar-faster"
          title="How to Hit the Spacebar Faster"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Small adjustments in hand posture and keyboard placement make hitting the spacebar smoother and more consistent on a spacebar counter:
        </p>

        <ul className="space-y-3">
          {FASTER_TIPS.map((item) => (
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

        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Warm up with a short <strong className="text-slate-900 dark:text-zinc-100">Free</strong> run before switching to timed sprints so your fingers settle into the key&apos;s exact spring resistance and return travel. Different keyboards behave noticeably differently: low-profile laptop keys travel a short distance before resetting, while taller mechanical switches have a deeper stroke that rewards light, rhythmic tapping over hard bottoming out. Keeping your shoulders loose and tapping with quick finger bounces rather than pounding from the elbow helps keep your rhythm steady through the final seconds of a 10-second or 30-second test.
          </p>
          <p>
            Practice in short blocks and use <KeyCap>R</KeyCap> to reset immediately after each attempt while your timing is fresh. Comparing your saved <strong className="text-slate-900 dark:text-zinc-100">Best</strong> score in <strong className="text-slate-900 dark:text-zinc-100">1s</strong>, <strong className="text-slate-900 dark:text-zinc-100">5s</strong>, <strong className="text-slate-900 dark:text-zinc-100">10s</strong>, and <strong className="text-slate-900 dark:text-zinc-100">30s</strong> modes shows whether a new finger position actually helps your own pace on your specific keyboard. If your pace drops early in longer runs, pause for a few seconds to shake out your hand before trying another sprint.
          </p>
        </div>
      </SectionCard>

      {/* Section 7: Keyboard Counter: Testing Your Space Bar */}
      <SectionCard labelledBy="keyboard-counter">
        <SectionHeader
          id="keyboard-counter"
          title="Keyboard Counter: Testing Your Space Bar"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Switch to <strong className="text-slate-900 dark:text-zinc-100">Free</strong> mode to use this page as a simple diagnostic keyboard counter for a sticky or chattering key. Tap your space bar ten slow times and watch{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Hits</strong>: a jump to{' '}
            <CodePill>11</CodePill> or <CodePill>12</CodePill> signals double-registering, while{' '}
            <CodePill>8</CodePill> or <CodePill>9</CodePill> points to missed presses.
          </p>
          <p>
            As a focused counter keyboard check, keyboard counting here listens strictly to the{' '}
            <KeyCap>Space</KeyCap> key (<KeyCap>R</KeyCap> only restarts). It works as a single-key key counter and spacebar keystroke counter rather than logging letters or modifiers, so nearby keys never skew your test.
          </p>
        </div>
      </SectionCard>

      {/* Section 8: Spacebar Test vs CPS Test */}
      <SectionCard labelledBy="spacebar-vs-cps-test">
        <SectionHeader
          id="spacebar-vs-cps-test"
          title="Spacebar Test vs CPS Test"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          A spacebar cps sprint feels very different from a mouse{' '}
          <Link
            to="/cps-test"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            click speed test
          </Link>{' '}
          because a wide stabilized key has longer travel and heavier springs than a microswitch mouse button:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Feature
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10">
                  Spacebar test
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  CPS test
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
                    {row.spacebar}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-500 dark:text-zinc-400">{row.cps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          If you just want to track unlimited mouse clicks or screen taps without a countdown clock and export totals to CSV, switch to our{' '}
          <Link
            to="/click-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online click counter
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
          {SPACEBAR_FAQS.map((item, idx) => (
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

