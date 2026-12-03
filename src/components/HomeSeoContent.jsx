import { Link } from 'react-router-dom'

const INSTRUCTION_STEPS = [
  {
    step: '1',
    title: 'Count up or down immediately',
    body: 'Click the blue + button to add to your total or the − button to subtract. On a keyboard, press Space, ↑, →, +, or = to count up, and ↓, ←, or - to count down. On phones, the −, +, and Reset buttons appear directly beneath the number.',
  },
  {
    step: '2',
    title: 'Set a starting number or jump to a total',
    body: 'Click the displayed number directly to type any whole number and press Enter to jump there right away. To change the value Reset returns to, open Settings (gear icon) and update Start Value.',
  },
  {
    step: '3',
    title: 'Choose a custom counting step or target',
    body: 'Use the Step bar below the counter to switch between +1, +5, +10, and +100, or select + Custom to enter any positive whole number. Click the Target pill above the count to set a preset goal (33, 99, 100, or 1000) or configure custom minimum and maximum limits in Settings.',
  },
  {
    step: '4',
    title: 'Undo mistakes, reset, or add another counter',
    body: 'Use the Undo (U or Ctrl+Z) and Redo (Ctrl+Y) buttons to step backward or forward through recent changes. Click Reset (R) to return to your start value, or open Counters in the top-left corner to create and switch between separate counters.',
  },
]

const FEATURES = [
  {
    title: 'Count Up and Down With Undo',
    body: 'Add or subtract freely—including negative values when limits are off—using buttons, keyboard shortcuts, or direct number editing, backed by 50 steps of Undo and Redo.',
  },
  {
    title: 'Custom Counting Steps & Target Limits',
    body: 'Count by 1, 5, 10, 100, or any custom whole number. Enable optional minimum and target limits to display a live progress bar with visual, sound, and haptic feedback when you reach your goal.',
  },
  {
    title: 'Multiple Saved Counters',
    body: 'Open the Counters drawer to create, rename, duplicate, search, reorder, and switch between multiple counters—or start from quick templates for water intake, workout reps, stock boxes, pages read, or tasbih.',
  },
  {
    title: 'Automatic Local Save & JSON Backup',
    body: 'Counts, settings, and history save automatically in your browser’s local storage and stay in sync across open tabs in the same browser. Download a JSON backup anytime and restore it whenever needed.',
  },
  {
    title: 'History, Checkpoints, Export & Share',
    body: 'Pin timestamped checkpoint notes, view counts per minute, a 24-hour heatmap, and 7-day or 4-week trends in History, export CSV, Excel (.xls), or printable PDF reports, save a PNG card, or share a snapshot link or embed code.',
  },
  {
    title: 'Customizable Display & Offline Support',
    body: 'Switch between light and dark mode, 10 color themes, custom colors, numeral sizes, 4 synthesized click sounds, spoken readout (TTS), fullscreen tap-to-count mode, Keep Awake, and offline PWA support after your first visit.',
  },
]

const USE_CASES = [
  {
    title: 'Daily tasks and completed items',
    body: 'Keep a running count of support tickets closed, calls handled, packages packed, or daily chores finished using separate named counters.',
  },
  {
    title: 'Exercise repetitions',
    body: 'Track push-ups, squats, jump-rope sets, or swimming laps on a phone or laptop—switch to fullscreen mode or set a target limit to stay focused while training.',
  },
  {
    title: 'Inventory and stock items',
    body: 'Count boxes, parts, or retail shelves faster by setting the step to +5, +10, or a custom carton quantity, pinning batch notes, and exporting a CSV or Excel sheet afterward.',
  },
  {
    title: 'Attendance and event entries',
    body: 'Record guests entering a classroom, workshop, or community event from any device, with a target limit matching your room capacity.',
  },
  {
    title: 'Study sessions and personal goals',
    body: 'Log pages read, flashcards reviewed, practice problems completed, or glasses of water, and check your 7-day and 4-week activity trends in History.',
  },
]

const RELATED_TOOLS = [
  {
    path: '/click-counter',
    title: 'Click Counter',
    description: 'Measure total clicks or taps alongside live Clicks Per Second (CPS) and peak clicking speed.',
  },
  {
    path: '/tally-counter',
    title: 'Tally Counter',
    description: 'Use a large tap-anywhere digital clicker with quick tabs to switch between separate tallies fast.',
  },
  {
    path: '/multi-counter',
    title: 'Multi-Counter',
    description: 'Track 2 to 12 counters side by side in one grid with an automatic combined Grand Total.',
  },
  {
    path: '/people-counter',
    title: 'People Counter',
    description: 'Monitor live room or venue occupancy with dedicated In and Out buttons and a capacity warning.',
  },
  {
    path: '/score-counter',
    title: 'Score Counter',
    description: 'Keep score for two or more teams with +1, +2, and +3 buttons, team colors, side swap, and rounds.',
  },
  {
    path: '/auto-counter',
    title: 'Auto Counter',
    description: 'Count up or down automatically at a custom interval (0.1s–60s) and stop when a target is reached.',
  },
]

const FAQS = [
  {
    question: 'What is a number counter?',
    answer:
      'A number counter is a digital tool that keeps a running total as you add or subtract values. Using a counter online replaces pen-and-paper tallying with one-click updates, custom step sizes, undo history, and saved totals.',
  },
  {
    question: 'How do I use an online number counter?',
    answer:
      'Click the blue + button or press Space to increase the count, and click − or press the down arrow key to decrease it. Click the displayed number to type a starting value directly, change the increment in the Step bar, or press Reset (R) to return to your start value.',
  },
  {
    question: 'Can I count up and down?',
    answer:
      'Yes. You can increase or decrease your count at any time with the + and − buttons or keyboard shortcuts. By default there are no boundaries, so you can also count below zero unless you turn on minimum and maximum limits in Settings.',
  },
  {
    question: 'Can I change the counting step?',
    answer:
      'Yes. Choose +1, +5, +10, or +100 in the Step selector below the counter, or click + Custom to enter any positive whole number. You can also edit the step inside Settings.',
  },
  {
    question: 'Can I use more than one counter?',
    answer:
      'Yes. Click Counters in the top-left corner of the counter card to open the counter list, then select + New Counter or pick a template to create and switch between separate saved counters. If you want to view multiple counters on screen at the same time, use the Multi-Counter tool.',
    link: { to: '/multi-counter', label: 'Open Multi-Counter' },
  },
  {
    question: 'Is my count saved automatically?',
    answer:
      'Yes. Every change saves automatically to your browser’s local storage, so your counters, settings, and activity log remain intact after refreshing or closing and reopening the same browser. Clearing site data or using private/incognito browsing clears saved counts, and you can export a JSON backup from the Counters drawer anytime.',
  },
  {
    question: 'Can I use the counter on my phone?',
    answer:
      'Yes. On mobile screens, large touch-friendly −, +, and Reset buttons appear right below the number. You can also enable haptic vibration and Keep Awake (in supported browsers) from Settings to make handheld counting easier.',
  },
  {
    question: 'Does the counter work offline?',
    answer:
      'Yes, after your first visit in a browser that supports Service Workers (PWA). Counting, synthesized sound effects, local saving, and CSV/Excel/JSON exports all run locally in your browser without needing an active internet connection.',
  },
]

export default function HomeSeoContent() {
  return (
    <div className="mt-14 sm:mt-16 space-y-14 sm:space-y-16">
      {/* Section 3 — Instructions */}
      <section
        aria-labelledby="how-to-use-heading"
        className="pt-10 border-t border-[#E2E8F0] dark:border-zinc-800/90"
      >
        <div className="max-w-2xl">
          <h2
            id="how-to-use-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
          >
            How to Use the Number Counter
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
            Start counting online in seconds—every primary control is available right inside the counter card above.
          </p>
        </div>

        <ol className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {INSTRUCTION_STEPS.map((item) => (
            <li key={item.step} className="flex items-start gap-3.5">
              <span
                className="w-7 h-7 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums"
                aria-hidden="true"
              >
                {item.step}
              </span>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 4 — Features */}
      <section
        aria-labelledby="features-heading"
        className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 sm:p-8 shadow-sm"
      >
        <div className="max-w-2xl">
          <h2
            id="features-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
          >
            Make Counting Simple and Organized
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
            Built as a fast, clutter-free online counter with the everyday controls you need when tracking numbers on desktop or mobile.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="space-y-1.5">
              <h3 className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 leading-snug flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 shrink-0" aria-hidden="true" />
                <span>{feature.title}</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 — Use Cases */}
      <section
        aria-labelledby="use-cases-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
      >
        <div className="lg:col-span-4">
          <h2
            id="use-cases-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
          >
            What Can You Count With an Online Counter?
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
            A general-purpose online number counter fits almost any routine where you need an accurate running total without setting up a spreadsheet.
          </p>
        </div>

        <ul className="lg:col-span-8 divide-y divide-[#E2E8F0] dark:divide-zinc-800 border-t border-b border-[#E2E8F0] dark:border-zinc-800">
          {USE_CASES.map((item) => (
            <li key={item.title} className="py-4 first:pt-3.5 last:pb-3.5">
              <h3 className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 6 — Privacy & Data Handling */}
      <section
        aria-labelledby="privacy-control-heading"
        className="rounded-2xl bg-slate-100/75 dark:bg-zinc-900/60 border border-[#E2E8F0] dark:border-zinc-800 p-6 sm:p-8"
      >
        <h2
          id="privacy-control-heading"
          className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
        >
          Your Count, Your Control
        </h2>
        <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
          <p>
            No account or login is required. Your counter names, values, settings, undo history, and activity logs (up to 500 entries per counter) are stored directly in your browser using{' '}
            <code className="text-xs font-mono px-1.5 py-0.5 rounded bg-white dark:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-700 text-slate-800 dark:text-zinc-200">
              localStorage
            </code>{' '}
            rather than a cloud account database. Your totals persist after refreshing or closing and reopening the same browser, and update across open tabs in that browser.
          </p>
          <p>
            Because data stays in your browser storage, clearing site data, switching devices, or counting in a private/incognito window will not carry saved counters over. You can clear a counter’s log, delete counters, or download and restore a JSON backup file anytime from the{' '}
            <strong className="font-semibold text-slate-800 dark:text-zinc-200">Counters</strong> drawer. If you create a{' '}
            <strong className="font-semibold text-slate-800 dark:text-zinc-200">Share</strong> link, the counter’s name, current count, and settings are encoded directly in that URL so anyone you share it with can view that snapshot. See our{' '}
            <Link
              to="/privacy"
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Privacy Policy
            </Link>{' '}
            for complete details.
          </p>
        </div>
      </section>

      {/* Section 7 — Related Counting Tools */}
      <section aria-labelledby="explore-tools-heading">
        <div className="max-w-2xl mb-5">
          <h2
            id="explore-tools-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
          >
            Explore More Counting Tools
          </h2>
          <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 dark:text-zinc-400 leading-relaxed">
            Need a specialized layout for speed clicking, simultaneous grids, door occupancy, or sports scores? Try one of our dedicated tools.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {RELATED_TOOLS.map((tool) => (
            <Link
              key={tool.path}
              to={tool.path}
              className="group p-5 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <h3 className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {tool.title}
                </h3>
                <span
                  className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-zinc-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 text-slate-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center text-sm transition-colors"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">
                {tool.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 8 — FAQs */}
      <section
        aria-labelledby="faq-heading"
        className="pt-10 border-t border-[#E2E8F0] dark:border-zinc-800/90"
      >
        <div className="max-w-2xl mb-7">
          <h2
            id="faq-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight"
          >
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
          {FAQS.map((faq) => (
            <article key={faq.question} className="space-y-1.5">
              <h3 className="text-[15px] font-semibold text-slate-900 dark:text-zinc-100 leading-snug">
                {faq.question}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {faq.answer}
                {faq.link && (
                  <>
                    {' '}
                    <Link
                      to={faq.link.to}
                      className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {faq.link.label}
                    </Link>
                    .
                  </>
                )}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

