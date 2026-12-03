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
            Number-Counter.com started with a simple goal: build the cleanest, fastest, and most dependable online counting tools on the web—without intrusive popups, forced logins, or slow bloat.
          </p>
          <p className="leading-relaxed">
            Today, Number-Counter.com is a complete hub of 16 free online tools including{' '}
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
          <ul className="space-y-2.5 list-disc list-inside">
            <li><strong className="text-slate-900 dark:text-zinc-100">Built for English, Urdu &amp; Arabic users:</strong> Native RTL layouts and 54 curated Arabic/Urdu dhikr presets on our Tasbih Counter.</li>
            <li><strong className="text-slate-900 dark:text-zinc-100">Privacy-first &amp; Offline-ready:</strong> All counts, custom settings, and history stay on your device in localStorage and continue working offline as an installable PWA.</li>
            <li><strong className="text-slate-900 dark:text-zinc-100">Zero-login Sharing &amp; Exporting:</strong> Share editable or read-only counters via URL and export full history to CSV, Excel, or PDF anytime.</li>
            <li><strong className="text-slate-900 dark:text-zinc-100">Zero-cost Core Tools:</strong> Every counter is free to use on desktop, tablet, and smartphone.</li>
          </ul>
        </section>
      </div>
    </ToolPageLayout>
  )
}
