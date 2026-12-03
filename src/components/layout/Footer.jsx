import { Link } from 'react-router-dom'
import { ENGLISH_TOOLS } from '../../data/routes'
import { useI18n } from '../../i18n/I18nContext'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const { t } = useI18n()

  const coreTools = ENGLISH_TOOLS.filter((r) => r.category === 'Core Counters')
  const smartTools = ENGLISH_TOOLS.filter((r) => r.category === 'Smart Counters')
  const utilityTools = ENGLISH_TOOLS.filter((r) => r.category === 'Utilities')
  const speedTimers = ENGLISH_TOOLS.filter((r) => r.category === 'Speed & Fitness' || r.category === 'Timers')

  return (
    <footer className="border-t border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-[#111113] text-slate-600 dark:text-zinc-400 mt-16 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="inline-flex items-center mb-3">
            <BrandLogo size="sm" showDomain />
          </Link>
          <p className="text-sm leading-relaxed text-slate-500 dark:text-zinc-400">{t('footerTagline')}</p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mb-3">
            {t('footerCore')}
          </h3>
          <ul className="space-y-2 text-sm">
            {coreTools.map((tool) => (
              <li key={tool.id}>
                <Link to={tool.path} className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {tool.navLabel}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mt-6 mb-2.5">
            {t('languages')}
          </h3>
          <ul className="space-y-1.5 text-sm font-arabic">
            <li><Link to="/ur/" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">اردو نمبر کاؤنٹر</Link></li>
            <li><Link to="/ur/tally-counter" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">اردو ٹیلی کاؤنٹر</Link></li>
            <li><Link to="/ur/tasbih-counter" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">اردو تسبیح کاؤنٹر</Link></li>
            <li><Link to="/ar/" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">عداد الأرقام (عربي)</Link></li>
            <li><Link to="/ar/tally-counter" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">عداد نقرات (عربي)</Link></li>
            <li><Link to="/ar/tasbih-counter" className="text-slate-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">مسبحة إلكترونية (عربي)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mb-3">
            {t('footerSmart')}
          </h3>
          <ul className="space-y-2 text-sm">
            {smartTools.map((tool) => (
              <li key={tool.id}>
                <Link to={tool.path} className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {tool.navLabel}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mt-6 mb-2.5">
            {t('footerUtilities')}
          </h3>
          <ul className="space-y-2 text-sm">
            {utilityTools.map((tool) => (
              <li key={tool.id}>
                <Link to={tool.path} className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {tool.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mb-3">
            {t('footerSpeedTimers')}
          </h3>
          <ul className="space-y-2 text-sm">
            {speedTimers.map((tool) => (
              <li key={tool.id}>
                <Link to={tool.path} className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {tool.navLabel}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-200 mt-6 mb-2.5">
            {t('footerCompany')}
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t('about')}</Link></li>
            <li><Link to="/privacy" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t('privacy')}</Link></li>
            <li><Link to="/contact" className="text-slate-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t('contact')}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 dark:border-zinc-800/80 bg-[#F8FAFC] dark:bg-[#09090B] py-5 px-4 text-center text-xs text-slate-500 dark:text-zinc-500">
        © {new Date().getFullYear()} Number-Counter.com · {t('footerBottom')}
      </div>
    </footer>
  )
}
