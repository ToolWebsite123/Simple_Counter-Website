import { Link } from 'react-router-dom'
import { ROUTE_BY_ID } from '../../data/routes'
import { useI18n } from '../../i18n/I18nContext'

export default function RelatedTools({ relatedIds = [] }) {
  const { t } = useI18n()
  const items = relatedIds.map((id) => ROUTE_BY_ID[id]).filter(Boolean)
  if (items.length === 0) return null

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 mt-14" aria-labelledby="related-tools-heading">
      <div className="flex items-center justify-between mb-5">
        <h2 id="related-tools-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
          {t('relatedTools')}
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className="group p-5 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {item.h1}
              </span>
              <span className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-zinc-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 text-slate-400 dark:text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center text-sm transition-colors rtl:rotate-180">
                →
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
              {item.shortDesc || item.subtitle}
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}
