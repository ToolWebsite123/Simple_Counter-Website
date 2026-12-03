import { Link } from 'react-router-dom'
import ToolPageLayout from '../components/layout/ToolPageLayout'

export const NOT_FOUND_ROUTE = {
  id: 'not-found',
  path: null,
  lang: 'en',
  dir: 'ltr',
  type: 'not-found',
  noindex: true,
  noCanonical: true,
  noSchema: true,
  title: 'Page Not Found – Number-Counter.com',
  description: 'The requested page could not be found on Number-Counter.com. Choose from our free online counter tools below.',
  h1: 'Page Not Found',
  subtitle: 'The counter page you looked for does not exist—choose any tool below.',
  related: ['home', 'tally-counter', 'click-counter', 'tasbih-counter', 'multi-counter', 'auto-counter'],
}

export default function NotFoundPage() {
  return (
    <ToolPageLayout route={NOT_FOUND_ROUTE}>
      <div className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-10 text-center my-6">
        <div className="text-6xl font-extrabold text-blue-600 dark:text-blue-400 mb-3">404</div>
        <p className="text-slate-600 dark:text-zinc-400 mb-6">Let&apos;s get you back to counting.</p>
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-colors"
        >
          Go to Number Counter
        </Link>
      </div>
    </ToolPageLayout>
  )
}
