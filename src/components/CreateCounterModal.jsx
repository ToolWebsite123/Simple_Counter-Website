import { useState, useEffect } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { getCreateTemplates } from '../i18n/translations'

const COLOR_CHOICES = ['#2563eb', '#059669', '#4f46e5', '#db2777', '#d97706', '#dc2626', '#7c3aed', '#0891b2']

function CreateCounterModal({ onClose, onCreate }) {
  const { lang, t } = useI18n()
  const quickTemplates = getCreateTemplates(lang)
  const [counterName, setCounterName] = useState('')
  const [step, setStep] = useState(1)
  const [targetGoal, setTargetGoal] = useState('')
  const [accentColor, setAccentColor] = useState('#2563eb')

  const applyTemplate = (tpl) => {
    setCounterName(tpl.name)
    setStep(tpl.step)
    setTargetGoal(tpl.limitsEnabled ? String(tpl.maxValue) : '')
    setAccentColor(tpl.color)
  }

  const handleCreate = (e) => {
    e?.preventDefault()
    if (!counterName.trim()) return
    const parsedTarget = parseInt(targetGoal, 10)
    const hasTarget = Number.isFinite(parsedTarget) && parsedTarget > 0

    onCreate(counterName.trim(), {
      settings: {
        step: Math.max(1, parseInt(step, 10) || 1),
        accentColor,
        limitsEnabled: hasTarget,
        maxValue: hasTarget ? parsedTarget : 100,
      },
    })
    setCounterName('')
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

  return (
    <div
      className="animate-backdrop-in fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <form
        onSubmit={handleCreate}
        className="animate-modal-in bg-white dark:bg-[#111113] rounded-2xl border border-[#E2E8F0] dark:border-zinc-800 p-6 max-w-md w-full shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">{t('createNewCounter')}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center"
            aria-label={t('close')}
          >
            ✕
          </button>
        </div>

        {/* 1-Click Quick Templates */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500 mb-1.5">
            {t('quickTemplates')}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {quickTemplates.map((tpl) => (
              <button
                key={tpl.label}
                type="button"
                onClick={() => applyTemplate(tpl)}
                className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 hover:bg-blue-50 dark:hover:bg-blue-500/15 border border-[#E2E8F0] dark:border-zinc-800 hover:border-blue-300 dark:hover:border-blue-500/40 text-xs font-medium text-slate-700 dark:text-zinc-300 transition-colors"
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">{t('counterName')}</label>
          <input
            type="text"
            value={counterName}
            onChange={(e) => setCounterName(e.target.value)}
            placeholder={t('counterNamePlaceholder')}
            className="w-full px-3.5 py-2.5 bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25 focus:border-blue-500"
            autoFocus
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">{t('defaultStep')}</label>
            <input
              type="number"
              min="1"
              value={step}
              onChange={(e) => setStep(e.target.value)}
              className="w-full px-3 py-2 bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1.5">{t('targetGoalOptional')}</label>
            <input
              type="number"
              min="1"
              value={targetGoal}
              onChange={(e) => setTargetGoal(e.target.value)}
              placeholder={t('targetGoalPlaceholder')}
              className="w-full px-3 py-2 bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 rounded-xl text-slate-900 dark:text-zinc-100 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-2">{t('accentColor')}</label>
          <div className="flex flex-wrap gap-2">
            {COLOR_CHOICES.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setAccentColor(color)}
                style={{ backgroundColor: color }}
                className={`w-8 h-8 rounded-full border-2 transition-transform ${
                  accentColor === color
                    ? 'border-slate-900 dark:border-white scale-110 ring-2 ring-slate-200 dark:ring-zinc-700'
                    : 'border-white dark:border-zinc-900 opacity-85 hover:opacity-100 shadow-sm'
                }`}
                aria-label={`${t('colorLabel')} ${color}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2.5 justify-end pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-4 py-2 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 rounded-xl text-sm font-medium"
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            className="min-h-[42px] px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm active:scale-95 transition-all"
          >
            {t('createCounter')}
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateCounterModal
