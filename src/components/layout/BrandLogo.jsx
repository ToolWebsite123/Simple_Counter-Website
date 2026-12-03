export default function BrandLogo({ size = 'md', showDomain = false }) {
  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9'
  const textSize = size === 'sm' ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <img
        src="/logo.svg"
        alt="Number Counter"
        width={size === 'sm' ? 32 : 36}
        height={size === 'sm' ? 32 : 36}
        className={`${iconSize} rounded-[10px] shadow-sm shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`}
      />
      <span
        dir="ltr"
        className={`${textSize} font-extrabold tracking-tight leading-none whitespace-nowrap`}
      >
        <span className="text-slate-900 dark:text-zinc-50">Number</span>
        <span className="text-blue-600 dark:text-blue-400">Counter</span>
        {showDomain && (
          <span className="text-slate-400 dark:text-zinc-500 font-semibold text-xs">.com</span>
        )}
      </span>
    </span>
  )
}
