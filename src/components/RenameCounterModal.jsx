import { useState, useEffect } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { localizeCounterName } from '../i18n/translations'

function RenameCounterModal({ counter, onClose, onRename }) {
  const { lang, t } = useI18n()
  const displayName = counter ? localizeCounterName(counter.name, lang) : ''
  const [counterName, setCounterName] = useState(displayName)

  useEffect(() => {
    if (counter) setCounterName(localizeCounterName(counter.name, lang))
  }, [counter, lang])

  const handleRename = (e) => {
    e?.preventDefault()
    if (!counterName.trim()) return
    if (counterName.trim() !== displayName) {
      onRename(counterName.trim())
    }
    onClose()
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!counter) return null

  return (
    <div
      className="animate-backdrop-in fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <form
        onSubmit={handleRename}
        className="animate-modal-in bg-white dark:bg-[#111113] rounded-2xl border border-[#E2E8F0] dark:border-zinc-800 p-6 max-w-md w-full shadow-2xl space-y-4"
      >
        <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">{t('renameCounter')}</h2>
        <input
          type="text"
          value={counterName}
          onChange={(e) => setCounterName(e.target.value)}
          placeholder={t('counterName')}
          className="w-full px-4 py-2.5 bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 min-h-[44px]"
          autoFocus
          required
        />
        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 rounded-xl text-sm font-medium"
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm"
          >
            {t('saveName')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default RenameCounterModal
