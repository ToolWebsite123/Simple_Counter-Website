import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'

export default function PrivacyPage() {
  const route = ROUTE_BY_ID.privacy
  return (
    <ToolPageLayout route={route}>
      <div className="max-w-3xl space-y-6 text-slate-600 dark:text-zinc-400 mt-4">
        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium text-slate-400 dark:text-zinc-500">Last updated: November 28, 2026</p>
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">1. Local-First Data Storage</h2>
          <p className="leading-relaxed">
            Number-Counter.com stores your counters, labels, color preferences, dhikr lifetime totals, and activity history directly inside your browser&apos;s{' '}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 text-blue-700 dark:text-blue-400 text-xs">localStorage</code>. We do not require an account and we do not upload your personal counts to external servers.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">2. Share Links</h2>
          <p className="leading-relaxed">
            When you create a Share Link, your counter&apos;s configuration (name, current number, step, limits, colors) is encoded directly inside the URL query string. Anyone with that link can view the shared snapshot; nothing is stored in a remote database.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">3. Voice Counting &amp; Permissions</h2>
          <p className="leading-relaxed">
            Voice Counting and Screen Wake Lock only activate when you explicitly click their toggle buttons. Speech recognition is handled directly by your browser&apos;s built-in Web Speech API; Number-Counter.com does not record or store audio.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">4. Analytics &amp; Advertising</h2>
          <p className="leading-relaxed">
            We may use privacy-conscious, aggregated traffic analytics (such as Google Analytics with IP anonymization or Plausible) to understand which tools help visitors most and to maintain site performance. If display advertising is enabled in the future, ad partners may use standard cookies subject to your browser&apos;s privacy controls.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">5. Clearing Your Data</h2>
          <p className="leading-relaxed">
            You have complete control over your data. Clearing site data or localStorage in your browser immediately removes all saved counters and history.
          </p>
        </section>
      </div>
    </ToolPageLayout>
  )
}
