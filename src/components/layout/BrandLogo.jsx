import { useI18n } from '../../i18n/I18nContext'

export default function BrandLogo({ size = 'md', showDomain = false }) {
  const { t } = useI18n()
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-8 h-8 sm:w-9 sm:h-9'
  const textSize = size === 'sm' ? 'text-[15px]' : 'text-[15px] sm:text-[17px]'

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 select-none group">
      <img
        src="/logo.svg"
        alt={t('brandLogoAlt')}
        width={size === 'sm' ? 32 : 36}
        height={size === 'sm' ? 32 : 36}
        className={`${iconSize} rounded-[10px] shadow-sm shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-[1.06] group-hover:-rotate-3`}
      />
      <span
        dir="ltr"
        className={`${textSize} font-extrabold tracking-tight leading-none whitespace-nowrap truncate`}
      >
        <span className="text-slate-900 dark:text-zinc-50">Number</span>
        <span className="text-blue-600 dark:text-blue-400">Counter</span>
        {showDomain && (
          <span className="text-slate-600 dark:text-zinc-400 font-semibold text-xs">.com</span>
        )}
      </span>
    </span>
  )
}
