import { useEffect, useRef } from 'react'
import { useI18n } from '../i18n/I18nContext'

export default function ResetConfirmModal({ counterName, startValue = 0, onConfirm, onCancel }) {
  const { t, formatNumber } = useI18n()
  const confirmBtnRef = useRef(null)

  useEffect(() => {
    confirmBtnRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCancel()
        return
      }
      // Only confirm on Enter if no button currently holds focus (respects focused Cancel button)
      if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
        e.preventDefault()
        onConfirm()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel, onConfirm])

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-dialog-title"
        className="animate-modal-in w-full max-w-sm rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 shadow-2xl"
      >
        <h2 id="reset-dialog-title" className="text-xl font-bold text-slate-900 dark:text-zinc-50 mb-2">
          {t('resetConfirmTitle')}
        </h2>
        <p className="text-sm text-slate-600 dark:text-zinc-400 mb-6 leading-relaxed">
          {t('resetConfirmBody')}{' '}
          <span className="font-semibold text-slate-900 dark:text-zinc-100">({formatNumber(startValue)})</span>
          {counterName ? `: ${counterName}` : ''}.
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200/80 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-sm font-medium transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            ref={confirmBtnRef}
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            {t('confirmReset')}
          </button>
        </div>
      </div>
    </div>
  )
}
