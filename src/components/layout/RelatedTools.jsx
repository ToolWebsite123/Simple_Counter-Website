import { Link } from 'react-router-dom'
import { ROUTE_BY_ID } from '../../data/routes'
import { localizedToolPath } from '../../data/languages'
import { useI18n } from '../../i18n/I18nContext'
import { getToolLabel, getToolShortDesc } from '../../i18n/translations'

export default function RelatedTools({ relatedIds = [] }) {
  const { lang, t } = useI18n()
  const items = relatedIds.map((id) => ROUTE_BY_ID[id]).filter(Boolean)
  if (items.length === 0) return null

  return (
    <section
      data-reveal-section="true"
      className="max-w-5xl mx-auto px-4 sm:px-6 mt-14"
      aria-labelledby="related-tools-heading"
    >
      <div className="flex items-center justify-between mb-5">
        <h2 id="related-tools-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-zinc-50 tracking-tight">
          {t('relatedTools')}
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => {
          const title = item.lang === lang ? item.h1 : getToolLabel(item, lang)
          const desc = item.lang === lang ? (item.shortDesc || item.subtitle) : getToolShortDesc(item, lang)
          const targetPath = item.lang === lang ? item.path : localizedToolPath(item.id, lang)
          return (
              <Link
                key={item.id}
                to={targetPath}
                className="group p-5 rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm hover:shadow-lg hover:shadow-slate-900/[0.05] dark:hover:shadow-black/40 hover:border-blue-300 dark:hover:border-zinc-700 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-semibold text-slate-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {title}
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-slate-50 dark:bg-zinc-900 group-hover:bg-blue-50 dark:group-hover:bg-blue-500/15 text-slate-600 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center text-sm transition-all duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5">
                    →
                  </span>
                </div>
              <p className="text-sm text-slate-500 dark:text-zinc-400 leading-relaxed line-clamp-2">
                {desc}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
