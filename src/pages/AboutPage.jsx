import { Link } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'

export default function AboutPage() {
  const route = ROUTE_BY_ID.about
  return (
    <ToolPageLayout route={route}>
      <div className="max-w-3xl space-y-6 text-slate-600 dark:text-zinc-400 mt-4">
        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">Our Mission</h2>
          <p className="leading-relaxed">
            Number-Counter.com started with a simple goal: build the cleanest, fastest, and most dependable online counting tools on the web, without intrusive popups, forced logins, or slow bloat.
          </p>
          <p className="leading-relaxed">
            Today, Number-Counter.com is a hub of 16 free online tools including{' '}
            <Link to="/" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Number Counter</Link>,{' '}
            <Link to="/tally-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Tally Counter</Link>,{' '}
            <Link to="/click-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Click Counter</Link>,{' '}
            <Link to="/tasbih-counter" className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline">Digital Tasbih Counter</Link>,{' '}
            <Link to="/multi-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Multi-Counter Grid</Link>,{' '}
            <Link to="/auto-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Auto Counter</Link>,{' '}
            <Link to="/people-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">People Counter</Link>,{' '}
            <Link to="/score-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Score Counter</Link>,{' '}
            <Link to="/cps-test" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">CPS Test</Link>,{' '}
            <Link to="/spacebar-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Spacebar Counter</Link>,{' '}
            <Link to="/rep-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Rep Counter</Link>,{' '}
            <Link to="/habit-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Habit Counter</Link>,{' '}
            <Link to="/countdown-timer" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Countdown Timer</Link>,{' '}
            <Link to="/stopwatch" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Stopwatch</Link>,{' '}
            <Link to="/word-counter" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Word Counter</Link>, and{' '}
            <Link to="/random-number" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">Random Number Generator</Link>.
          </p>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">What Makes Us Different</h2>
          <ul className="space-y-2.5 list-disc list-inside leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Multilingual support and dhikr presets:</strong> All tools are available in English, Spanish, Portuguese, Turkish, Indonesian, Japanese, and Arabic (with full right-to-left layout), plus 54 curated dhikr presets on our Tasbih Counter.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Privacy-first and offline-ready:</strong> All counts, custom settings, and history stay on your device in{' '}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 text-blue-700 dark:text-blue-400 text-xs">localStorage</code>{' '}
              and continue working offline as an installable PWA.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Zero-login sharing and exporting:</strong> Share editable or read-only counter snapshots via URL on Number Counter and Tally Counter, export history to CSV or Excel (.xls), open a printable PDF report (latest 100 entries), or back up and restore your counters as JSON.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Free core tools:</strong> Every counter, timer, and utility is free to use on desktop, tablet, and smartphone.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">Who Runs Number-Counter.com</h2>
          <p className="leading-relaxed">
            Number-Counter.com is created and maintained by [OWNER NAME / TEAM]. Our focus is building practical, fast-loading browser tools that stay uncluttered and keep user data on the user&apos;s own device.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">How We Write and Check Our Content</h2>
          <p className="leading-relaxed">
            Every guide and FAQ on Number-Counter.com is checked against the real tool code so button labels, keyboard shortcuts, storage behavior, and export formats match how the tool actually works.
          </p>
          <p className="leading-relaxed">
            When a page includes background facts or counting guidelines, we pull them from named sources, such as Sahih Muslim for tasbih counts, the ACSM position stand for rep ranges, James Clear for habit tracking, and Francesco Cirillo for the Pomodoro technique.
          </p>

          <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/contact" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Contact Us
            </Link>
            <Link to="/privacy" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Terms of Use
            </Link>
          </div>
        </section>
      </div>
    </ToolPageLayout>
  )
}
