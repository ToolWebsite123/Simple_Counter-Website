import { Link } from 'react-router-dom'
import { CPS_FAQS } from '../data/cpsFaqs'
import { ENGLISH_TOOLS } from '../data/routes'

const LENGTH_ROWS = [
  {
    length: '1s Test',
    measures: 'Peak burst speed over one brief second',
    bestFor: 'Testing maximum finger snap without fatigue',
  },
  {
    length: '5s Test',
    measures: 'Short-burst speed with steady rhythm',
    bestFor: 'Standard everyday benchmark and quick comparisons',
  },
  {
    length: '10s Test',
    measures: 'Mid-length consistency as your hand tires',
    bestFor: 'Minecraft PvP practice and balanced speed checks',
  },
  {
    length: '60s Test',
    measures: 'Full-minute clicking endurance and control',
    bestFor: 'Measuring stamina and spotting pace drop-off',
  },
]

const RATING_ROWS = [
  {
    cps: 'Below 4 CPS',
    rating: 'Slow pace, typical for casual browsing or relaxed tapping',
  },
  {
    cps: '4–5 CPS',
    rating: 'Steady single-finger pace at the lower end of typical scores',
  },
  {
    cps: '5–7 CPS',
    rating: 'Average CPS range for most people using regular one-finger clicks',
  },
  {
    cps: '7–8 CPS',
    rating: 'Fast single-finger pace at the upper end of typical 5-second runs',
  },
  {
    cps: '8–10 CPS',
    rating: 'Very fast regular clicking or entry-level jitter clicking',
  },
  {
    cps: '10–14 CPS',
    rating: 'Advanced speed usually reached with practiced jitter or butterfly clicking',
  },
  {
    cps: '14+ CPS',
    rating: 'Extreme pace typically seen with rapid butterfly or drag clicking',
  },
]

const IMPROVE_TIPS = [
  {
    title: 'Use a balanced mouse grip:',
    body: 'Rest your palm or fingertips naturally so your clicking finger lifts just enough to reset the switch cleanly.',
  },
  {
    title: 'Keep your wrist neutral:',
    body: 'Align your forearm with your desk edge instead of bending your wrist sharply upward, which slows rebound.',
  },
  {
    title: 'Warm up for 30 seconds:',
    body: 'Run one relaxed 5-second round before pushing hard so your finger joints and forearm loosen up.',
  },
  {
    title: 'Run short repeated bursts:',
    body: 'Practice three to five 5-second or 10-second rounds with brief rests instead of back-to-back 60-second runs.',
  },
  {
    title: 'Check your mouse and surface:',
    body: 'A lightweight mouse with crisp switches and a flat, non-slip pad stops the shell from shifting.',
  },
  {
    title: 'Track one mode at a time:',
    body: 'Stick to one duration per session so your saved Best score reflects real technique gains.',
  },
]

const MORE_TOOLS = ENGLISH_TOOLS.filter((tool) => tool.id !== 'cps-test')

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
      <strong className="text-slate-900 dark:text-zinc-100">Pick a test length:</strong> Select{' '}
      <strong className="text-slate-900 dark:text-zinc-100">1s Test</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">5s Test</strong>,{' '}
      <strong className="text-slate-900 dark:text-zinc-100">10s Test</strong>, or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">60s Test</strong> at the top (5s is default), and toggle{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Sound</strong> or{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Muted</strong> on the right.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Click to start:</strong> Click or tap inside the large pad. The countdown begins on your very first press, which counts as click 1.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Keep clicking:</strong> Keep clicking until{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Time Left</strong> hits{' '}
      <CodePill>0.00s</CodePill>. Each click plays a crisp synthesized tone when audio is on.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Read Clicks and Score:</strong> Check your{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Clicks</strong>, final{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Score (CPS)</strong>, rank badge, and updated{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Best</strong> score. A 700ms cooldown protects the end buttons from stray clicks.
    </>
  ),
  (
    <>
      <strong className="text-slate-900 dark:text-zinc-100">Download the result card:</strong> Click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Download Result Card (PNG)</strong> to save a 900×500 summary image, or click{' '}
      <strong className="text-slate-900 dark:text-zinc-100">Try Again</strong> for another run on this tester.
    </>
  ),
]

export default function CpsContent() {
  return (
    <article className="mt-10 sm:mt-12 space-y-8 sm:space-y-9 text-slate-600 dark:text-zinc-400">
      {/* Intro paragraph & Intent block */}
      <div className="w-full rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:shadow-none overflow-hidden">
        <div className="p-5 sm:px-8 sm:py-6">
          <p className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-zinc-200">
            Use this free online CPS test to measure your clicks per second in 1, 5, 10, or 60 seconds right in your browser. This click speed test needs no signup, saves your best score for each mode on your device, and works offline after your first visit.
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
            Pick a test length, then click the box; the timer starts on your first click, or jump to{' '}
            <a
              href="#how-to-take-the-cps-test"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              how to take it
            </a>{' '}
            before your click test.
          </p>
        </div>
      </div>

      {/* Section 3: What Is a CPS Test? */}
      <SectionCard labelledBy="what-is-a-cps-test">
        <SectionHeader
          id="what-is-a-cps-test"
          title="What Is a CPS Test?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            A clicks per second check measures how many times you can press a mouse button or tap a touch screen during a fixed countdown. Gamers, mouse reviewers, and everyday users run a CPS counter to gauge clicking pace, compare hardware, or track consistency.
          </p>
          <p>
            The score uses a simple formula: <CodePill accent>CPS = clicks ÷ seconds</CodePill>. For example, landing 33 clicks in 5 seconds gives <CodePill>33 ÷ 5 = 6.6 CPS</CodePill>. To convert your score to clicks per minute (CPM), multiply by 60 (<CodePill>CPM = CPS × 60</CodePill>), so <CodePill>6.6 CPS</CodePill> equals <CodePill>396 CPM</CodePill>.
          </p>
        </div>
      </SectionCard>

      {/* Section 4: How to Take the CPS Test */}
      <SectionCard labelledBy="how-to-take-the-cps-test">
        <SectionHeader
          id="how-to-take-the-cps-test"
          title="How to Take the CPS Test"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Everything you need to run this click tester sits inside the card above, and your best score per mode saves locally in browser{' '}
          <CodePill accent>localStorage</CodePill>:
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
              Which Test Length Should You Pick?
            </h3>
          </div>

          <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
            Each timer on this clicks per second test highlights a different side of your click per second pace, from raw burst speed to sustained stamina.
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Length
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    What it measures
                  </th>
                  <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    Best for
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
                {LENGTH_ROWS.map((row) => (
                  <tr
                    key={row.length}
                    className="even:bg-slate-50/40 dark:even:bg-zinc-900/25 hover:bg-blue-50/40 dark:hover:bg-blue-500/5 transition-colors"
                  >
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap">
                      {row.length}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.measures}</td>
                    <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>

      {/* Section 5: What Is a Good CPS Score? */}
      <SectionCard labelledBy="good-cps-score">
        <SectionHeader
          id="good-cps-score"
          title="What Is a Good CPS Score?"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            CPS test scores vary widely depending on whether you use one finger or a two-finger technique and how long the timer runs. Across published click speed check benchmarks, RapidTables notes that most people click about 5–7 times per second, MouseAccuracy reports 4–8 CPS with one finger on a 5-second run, and CPSTest.app reports player averages around 6.1–6.8 CPS across modes.
          </p>
          <p>
            Publicly cited world records conflict between sources, so treat any single record claim cautiously and judge progress against your own saved{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Best</strong> score on this CPS checker. The table below summarizes the common ranges drawn from RapidTables and MouseAccuracy:
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] dark:bg-zinc-900/80 border-b border-[#E2E8F0] dark:border-zinc-800">
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-500/10 sm:whitespace-nowrap">
                  CPS
                </th>
                <th className="py-3 px-4 sm:px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                  Rating
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-zinc-800">
              {RATING_ROWS.map((row) => (
                <tr
                  key={row.cps}
                  className="hover:bg-slate-50/70 dark:hover:bg-zinc-900/40 transition-colors"
                >
                  <td className="py-3.5 px-4 sm:px-5 font-semibold bg-blue-50/25 dark:bg-blue-500/[0.04] text-slate-900 dark:text-zinc-100 sm:whitespace-nowrap tabular-nums">
                    {row.cps}
                  </td>
                  <td className="py-3.5 px-4 sm:px-5 text-slate-600 dark:text-zinc-400">{row.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75]">
          Test duration shifts where you land on this scale because forearm fatigue builds quickly after the first few seconds. One-second bursts reflect peak reaction snap, whereas 5-second runs match the standard benchmark window used by RapidTables and MouseAccuracy. On 10-second and 60-second runs, expect a slight dip below your 1-second burst as your hand settles into a pace it can sustain evenly. Tracking separate saved{' '}
          <strong className="text-slate-900 dark:text-zinc-100">Best</strong> scores across all four modes lets you compare burst speed against endurance without mixing different timers.
        </p>
      </SectionCard>

      {/* Section 6: Clicking Techniques */}
      <SectionCard labelledBy="clicking-techniques">
        <SectionHeader
          id="clicking-techniques"
          title="Clicking Techniques"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Different hand motions produce very different results on a mouse, from relaxed everyday clicks to rapid PvP styles popularized by the classic Kohi click 10-second format. Pick a method that stays comfortable for your wrist and fits your mouse switches.
        </p>

        <div className="space-y-4 pt-1">
          <StackedFeatureBox
            title="Regular Clicking"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Regular clicking uses your index finger on the left mouse button with a relaxed hand and steady tempo. Most people land in the 4–8 CPS range with this method, and it keeps your cursor aim accurate because your wrist stays calm.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Jitter Clicking"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              A jitter click tenses your forearm and wrist slightly so rapid micro-vibrations press the mouse button faster than normal tapping, often pushing practiced players past 10 CPS. Because tensing those muscles can cause wrist or forearm strain, keep sessions brief, take frequent breaks, and stop immediately if your hand feels sore or stiff.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Butterfly Clicking"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              Butterfly clicking alternates your index and middle fingers on the left mouse button so one finger lifts while the other presses down. On mice with wider primary buttons, alternating two fingers can pass 10 CPS without the tight forearm tension of jittering.
            </p>
          </StackedFeatureBox>

          <StackedFeatureBox
            title="Drag Clicking"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            }
          >
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slate-600 dark:text-zinc-400">
              A drag click slides a finger lightly across a grippy mouse button so surface friction makes the switch bounce rapidly down the keycap. It relies heavily on mouse coating and switch bounce, so it works only on compatible hardware and sacrifices steady cursor aim while dragging.
            </p>
          </StackedFeatureBox>
        </div>
      </SectionCard>

      {/* Section 7: How to Improve Your Clicks Per Second */}
      <SectionCard labelledBy="improve-cps">
        <SectionHeader
          id="improve-cps"
          title="How to Improve Your Clicks Per Second"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.7]">
          Building cleaner clicks per second comes from ergonomics, timing, and short drills rather than stiff movements on a browser clicker:
        </p>

        <ul className="space-y-3">
          {IMPROVE_TIPS.map((item) => (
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
          Consistency matters more than forcing tense bursts on a single attempt. Keeping your fingers close to the mouse shell shortens travel distance between clicks, while letting the switch rebound cleanly prevents missed registrations during rapid tapping. Pair short warm-up sets with 20-second hand breaks so your speed climbs steadily over days without stiffening your wrist or forearm. If your score drops sharply halfway through a 10-second round, slow your opening tempo slightly so your final seconds stay steady.
        </p>
      </SectionCard>

      {/* Section 8: Mouse Click Tests: Right Click and Double Click */}
      <SectionCard labelledBy="mouse-click-tests">
        <SectionHeader
          id="mouse-click-tests"
          title="Mouse Click Tests: Right Click and Double Click"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          }
        />
        <div className="space-y-3.5 text-sm sm:text-[15px] leading-[1.75]">
          <p>
            Because this mouse click test listens to the browser&apos;s primary <CodePill>click</CodePill> event on the pad, it counts left mouse clicks and touch taps. Right-clicking opens the browser context menu and does not add to your score, so there is no right click mode here; for keyboard testing instead of a mouse button, try our{' '}
            <Link
              to="/spacebar-counter"
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              spacebar speed counter
            </Link>
            .
          </p>
          <p>
            During a run, the pad applies no debounce or cooldown filter, so every standard <CodePill>click</CodePill> event adds one to your total. If you use this clicking test as an informal double click tester or clicker test, a double-click registers as two clicks, helping spot a worn or bouncy switch.
          </p>
          <p>
            Trackpads and phone screens behave differently from mechanical desktop mouse switches because they lack physical spring travel. On phones and tablets, the pad uses{' '}
            <CodePill>touch-manipulation</CodePill> styling to block browser double-tap zoom so rapid thumb or two-finger taps register cleanly. If you suspect a desktop mouse is double-firing on single clicks, run a slow 5-second check counting ten deliberate presses out loud. Watching the{' '}
            <strong className="text-slate-900 dark:text-zinc-100">Clicks</strong> readout jump past ten immediately confirms an extra bounce without installing separate diagnostic software.
          </p>
        </div>
      </SectionCard>

      {/* Section 9: CPS Test vs Click Counter */}
      <SectionCard labelledBy="cps-test-vs-click-counter">
        <SectionHeader
          id="cps-test-vs-click-counter"
          title="CPS Test vs Click Counter"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
            </svg>
          }
        />
        <p className="text-sm sm:text-[15px] leading-[1.75]">
          A timed clicker speed test measures clicking rate against a fixed 1s, 5s, 10s, or 60s clock and locks your final score when time expires. People often search for a quick click click challenge when they want a timed pace check and downloadable rank card, rather than a running tally. If you want an open-ended total with subtraction, saved sessions, and CSV export instead of a countdown, use our{' '}
          <Link
            to="/click-counter"
            className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
          >
            online click counter
          </Link>
          .
        </p>
      </SectionCard>

      {/* Section 10: Click Speed Test FAQs */}
      <SectionCard labelledBy="faq">
        <SectionHeader
          id="faq"
          title="Click Speed Test FAQs"
          icon={
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />

        <div className="space-y-3">
          {CPS_FAQS.map((item, idx) => (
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

