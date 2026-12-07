import { Link } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'

export default function TermsPage() {
  const route = ROUTE_BY_ID.terms
  return (
    <ToolPageLayout route={route}>
      <div className="max-w-3xl space-y-6 text-slate-600 dark:text-zinc-400 mt-4">
        <section className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-6 sm:p-8 space-y-4">
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Last updated: December 6, 2026</p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">1. Acceptance and Who We Are</h2>
          <p className="leading-relaxed">
            By using Number-Counter.com, you agree to these Terms of Use. Number-Counter.com offers free, browser-based counting, timing, and text utility tools. If you have questions about the site or these terms, you can reach us at{' '}
            <a href="mailto:contact@number-counter.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              contact@number-counter.com
            </a>
            .
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">2. Free Use and Acceptable Use</h2>
          <p className="leading-relaxed">
            You may use our tools free of charge for personal, classroom, hobby, or everyday work tasks. You agree not to abuse the site, disrupt its servers, bypass technical limits, run automated scraping that harms or slows down the service, or use the site for any unlawful purpose.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">3. Tools Provided &quot;As Is&quot;</h2>
          <p className="leading-relaxed">
            All tools, timers, calculators, and pages on Number-Counter.com are provided &quot;as is&quot; and &quot;as available,&quot; without any warranties of accuracy, uptime, or fitness for a specific purpose. Counts, laps, timers, or saved tool data can be wrong or lost, for example if your browser clears site data, runs out of storage, or closes a private window.
          </p>
          <p className="leading-relaxed">
            Always export or keep your own separate copy of any count, log, or draft that matters to you.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">4. Not Professional Advice</h2>
          <p className="leading-relaxed">
            Our tools and written guides are provided for general information and convenience only. They do not replace qualified professional advice, certified equipment, or official rules.
          </p>
          <ul className="space-y-2 list-disc list-inside leading-relaxed">
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Fitness and rep ranges:</strong> Workout and rep-range notes on the Rep Counter page are general educational information, not medical, physical therapy, or personal training advice.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Occupancy and venue counting:</strong> The People Counter is a simple manual tally tool. It is not a certified occupancy system and does not replace fire-code requirements, legal capacity limits, or venue safety rules.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Religious counting guidance:</strong> Dhikr presets and notes on the Tasbih Counter page are general reference information, not formal religious rulings or scholarly advice.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-zinc-100">Random Number Generator:</strong> This tool uses your browser&apos;s standard pseudo-random generator (<code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-900 text-blue-700 dark:text-blue-400 text-xs">Math.random()</code>). It is not cryptographically secure and must not be used for passwords, security keys, gambling, or official lotteries.
            </li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">5. Your Data Stays on Your Device</h2>
          <p className="leading-relaxed">
            Number-Counter.com stores your tool values and settings in your browser rather than in a cloud account. To learn how browser storage, share links, Voice Counting, server logs, and Google Fonts work, please read our{' '}
            <Link to="/privacy" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">6. Intellectual Property</h2>
          <p className="leading-relaxed">
            The Number-Counter.com design, branding, written guides, graphics, and source code belong to us and are protected by applicable intellectual property laws. You may not copy or republish the site as your own product without permission. Any counter names, numbers, text drafts, or exported files you create using our tools remain yours.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">7. Links to Other Sites</h2>
          <p className="leading-relaxed">
            Pages on Number-Counter.com may link to third-party websites or reference external sources. We do not control those websites and are not responsible for their content, availability, or privacy practices.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">8. Limitation of Liability</h2>
          <p className="leading-relaxed">
            To the fullest extent allowed by law, Number-Counter.com and its operator will not be liable for any indirect, incidental, special, or consequential damages, or for any loss of data, counts, revenue, or time resulting from your use of, or inability to use, the site or its tools.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">9. Changes to These Terms</h2>
          <p className="leading-relaxed">
            We may update these Terms of Use from time to time. When we do, we will post the revised terms here and update the &quot;Last updated&quot; date at the top of this page. Your continued use of the site after changes are posted means you accept the updated terms.
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">10. Governing Law</h2>
          <p className="leading-relaxed">
            These Terms of Use are governed by the laws of [STATE / COUNTRY], without regard to its conflict-of-law rules. Any dispute arising out of these terms or your use of Number-Counter.com will be resolved in the courts of [STATE / COUNTRY].
          </p>

          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 pt-2">11. Contact</h2>
          <p className="leading-relaxed">
            If you have questions about these Terms of Use, email us at{' '}
            <a href="mailto:contact@number-counter.com" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              contact@number-counter.com
            </a>{' '}
            or visit our{' '}
            <Link to="/contact" className="text-blue-600 dark:text-blue-400 font-medium hover:underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </ToolPageLayout>
  )
}

