import { useState, useEffect, useRef, useCallback } from 'react'
import { THEMES, FONT_SIZES, isLightColor } from '../data/themes'
import { SOUND_PACKS, playClickSound, playTargetChime, triggerVibration } from '../utils/sound'
import { fireConfetti } from '../utils/confetti'
import { trackEvent } from '../utils/analytics'
import { useI18n } from '../i18n/I18nContext'
import { getThemeName, getSoundPackLabel, getFontSizeLabel, getVoiceWords } from '../i18n/translations'
import { useTheme } from '../context/ThemeContext'
import { useWakeLock } from '../hooks/useWakeLock'
import { useVoiceCounter } from '../hooks/useVoiceCounter'
import ResetConfirmModal from './ResetConfirmModal'
import ShareModal from './ShareModal'
import EmbedModal from './EmbedModal'

const STEP_PRESETS = [1, 5, 10, 100]
const TARGET_PRESETS = [33, 99, 100, 1000]

function Counter({
  counter,
  onValueChange,
  onUndo,
  onRedo,
  onSettingsChange,
  onRename,
  onShowHistory,
  onOpenList,
  onAddCheckpoint,
  readonly = false,
  isShared = false,
  shortcutsDisabled = false,
  onCloneReadonly,
  tapPadMode = false,
  extraHeaderSlot = null,
}) {
  const { lang, t, formatNumber } = useI18n()
  const { isDark, toggleDark, setDark } = useTheme()
  const voiceWords = getVoiceWords(lang)

  const [showSettings, setShowSettings] = useState(false)
  const [showResetConfirm, setShowResetConfirm] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [showEmbed, setShowEmbed] = useState(false)
  const [isEditingName, setIsEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState(counter.name)
  const [countAnim, setCountAnim] = useState({ dir: '', key: 0 })
  const [floatDeltas, setFloatDeltas] = useState([])
  const [stageRipples, setStageRipples] = useState([])
  const [targetFlash, setTargetFlash] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Interactive popovers for Target Presets, Custom Step, Inline Numeral Edit & Checkpoint Pin
  const [showTargetMenu, setShowTargetMenu] = useState(false)
  const [customTargetInput, setCustomTargetInput] = useState('')
  const [showCustomStep, setShowCustomStep] = useState(false)
  const [customStepInput, setCustomStepInput] = useState('')
  const [isEditingValue, setIsEditingValue] = useState(false)
  const [valueDraft, setValueDraft] = useState(String(counter.value))
  const [showCheckpointMenu, setShowCheckpointMenu] = useState(false)
  const [checkpointNote, setCheckpointNote] = useState('')
  const [checkpointSaved, setCheckpointSaved] = useState(false)

  // Local draft strings for Settings numeric inputs (supports typing "-" or clearing without snapping)
  const [currentDraft, setCurrentDraft] = useState(String(counter.value))
  const [startDraft, setStartDraft] = useState('0')
  const [stepDraft, setStepDraft] = useState('1')
  const [minDraft, setMinDraft] = useState('0')
  const [maxDraft, setMaxDraft] = useState('100')

  const containerRef = useRef(null)
  const targetMenuRef = useRef(null)
  const stepMenuRef = useRef(null)
  const checkpointMenuRef = useRef(null)
  const prevValueRef = useRef(counter.value)

  const settings = counter.settings || {}
  const step = Number(settings.step) || 1
  const startValue = Number(settings.startValue) || 0
  const limitsEnabled = Boolean(settings.limitsEnabled)
  const minValue = Number(settings.minValue ?? 0)
  const maxValue = Number(settings.maxValue ?? 100)
  const soundEnabled = settings.soundEnabled !== false
  const soundPack = settings.soundPack || 'soft'
  const speechReadout = Boolean(settings.speechReadout)
  const vibrationEnabled = settings.vibrationEnabled !== false
  const confirmReset = settings.confirmReset !== false
  const accentColor = settings.accentColor || '#2563eb'
  const backgroundColor = settings.backgroundColor || '#ffffff'
  const fontSize = settings.fontSize || 'auto'

  // Respect preset dark/light themes & explicit custom backgrounds while adapting light surfaces in Dark Mode
  const customBgIsLight = isLightColor(backgroundColor)
  const hasCustomSurface =
    settings.themeId === 'custom' ||
    (backgroundColor.toLowerCase() !== '#ffffff' && (!isDark || !customBgIsLight))
  const lightBg = hasCustomSurface ? customBgIsLight : !isDark
  const wakeLock = useWakeLock()

  useEffect(() => {
    if (showSettings) {
      setCurrentDraft(String(counter.value))
      setStartDraft(String(startValue))
      setStepDraft(String(step))
      setMinDraft(String(minValue))
      setMaxDraft(String(maxValue))
    }
  }, [showSettings, counter.value, startValue, step, minValue, maxValue])

  useEffect(() => {
    setNameDraft(counter.name)
  }, [counter.name])

  useEffect(() => {
    setCustomTargetInput(String(maxValue))
  }, [maxValue])

  useEffect(() => {
    setCustomStepInput(String(step))
  }, [step])

  useEffect(() => {
    if (prevValueRef.current !== counter.value) {
      const diff = counter.value - prevValueRef.current
      const isReset = counter.value === startValue && Math.abs(diff) > step
      const dir = isReset ? 'reset' : diff >= 0 ? 'up' : 'down'
      setCountAnim((prev) => ({ dir, key: prev.key + 1 }))
      prevValueRef.current = counter.value
    }
  }, [counter.value, startValue, step])

  const spawnDelta = useCallback((deltaVal, dir) => {
    const id = `${Date.now()}-${Math.random()}`
    const xPct = 46 + Math.random() * 8
    const label = dir === 'up' ? `+${deltaVal}` : `−${deltaVal}`
    setFloatDeltas((prev) => [...prev.slice(-5), { id, label, dir, xPct }])
    setTimeout(() => {
      setFloatDeltas((prev) => prev.filter((item) => item.id !== id))
    }, 580)
  }, [])

  const spawnStageRipple = useCallback((clientX, clientY, rect) => {
    if (!rect || typeof clientX !== 'number') return
    const id = `${Date.now()}-${Math.random()}`
    setStageRipples((prev) => [...prev.slice(-4), { id, x: clientX - rect.left, y: clientY - rect.top }])
    setTimeout(() => {
      setStageRipples((prev) => prev.filter((r) => r.id !== id))
    }, 540)
  }, [])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  // Close Target / Custom Step / Checkpoint popovers on outside click or Escape
  useEffect(() => {
    if (!showTargetMenu && !showCustomStep && !showCheckpointMenu) return
    const onPointerDown = (e) => {
      if (targetMenuRef.current && !targetMenuRef.current.contains(e.target)) {
        setShowTargetMenu(false)
      }
      if (stepMenuRef.current && !stepMenuRef.current.contains(e.target)) {
        setShowCustomStep(false)
      }
      if (checkpointMenuRef.current && !checkpointMenuRef.current.contains(e.target)) {
        setShowCheckpointMenu(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowTargetMenu(false)
        setShowCustomStep(false)
        setShowCheckpointMenu(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [showTargetMenu, showCustomStep, showCheckpointMenu])

  const speakNumber = useCallback(
    (text) => {
      if (!speechReadout || typeof window === 'undefined' || !('speechSynthesis' in window)) return
      try {
        window.speechSynthesis.cancel()
        const u = new SpeechSynthesisUtterance(String(text))
        u.rate = 1.15
        const ttsLocales = { en: 'en-US', ar: 'ar-SA', es: 'es-MX', pt: 'pt-BR', tr: 'tr-TR', id: 'id-ID', ja: 'ja-JP' }
    u.lang = ttsLocales[lang] || 'en-US'
        window.speechSynthesis.speak(u)
      } catch {
        // ignore speech synthesis errors
      }
    },
    [speechReadout, lang]
  )

  const triggerTargetFeedback = useCallback(() => {
    setTargetFlash(true)
    fireConfetti({ particleCount: 70 })
    if (soundEnabled) playTargetChime()
    if (vibrationEnabled) triggerVibration([40, 60, 80])
    speakNumber(`${maxValue}. ${t('targetReached')}`)
    trackEvent('target_reached', { value: maxValue })
    setTimeout(() => setTargetFlash(false), 1100)
  }, [soundEnabled, vibrationEnabled, maxValue, speakNumber, t])

  const handleIncrement = useCallback(() => {
    if (readonly) return
    const nextVal = counter.value + step
    if (limitsEnabled && counter.value >= maxValue) return
    const clamped = limitsEnabled && nextVal >= maxValue ? maxValue : nextVal

    const actualDelta = clamped - counter.value
    onValueChange(clamped, 'increment')
    if (actualDelta > 0) spawnDelta(actualDelta, 'up')
    trackEvent('count', { action: 'increment' })

    if (limitsEnabled && clamped === maxValue && counter.value < maxValue) {
      triggerTargetFeedback()
    } else {
      if (soundEnabled) playClickSound('up', soundPack)
      if (vibrationEnabled) triggerVibration(14)
      speakNumber(clamped)
    }
  }, [readonly, counter.value, step, limitsEnabled, maxValue, onValueChange, spawnDelta, soundEnabled, soundPack, vibrationEnabled, triggerTargetFeedback, speakNumber])

  const handleDecrement = useCallback(() => {
    if (readonly) return
    const nextVal = counter.value - step
    if (limitsEnabled && counter.value <= minValue) return
    const clamped = limitsEnabled && nextVal <= minValue ? minValue : nextVal

    const actualDelta = counter.value - clamped
    onValueChange(clamped, 'decrement')
    if (actualDelta > 0) spawnDelta(actualDelta, 'down')
    trackEvent('count', { action: 'decrement' })
    if (soundEnabled) playClickSound('down', soundPack)
    if (vibrationEnabled) triggerVibration(10)
    speakNumber(clamped)
  }, [readonly, counter.value, step, limitsEnabled, minValue, onValueChange, spawnDelta, soundEnabled, soundPack, vibrationEnabled, speakNumber])

  const executeReset = useCallback(() => {
    if (readonly) return
    onValueChange(startValue, 'reset')
    trackEvent('reset')
    if (soundEnabled) playClickSound('reset', soundPack)
    if (vibrationEnabled) triggerVibration(25)
    setShowResetConfirm(false)
  }, [readonly, onValueChange, startValue, soundEnabled, soundPack, vibrationEnabled])

  const requestReset = useCallback(() => {
    if (readonly) return
    if (confirmReset) {
      setShowResetConfirm(true)
    } else {
      executeReset()
    }
  }, [readonly, confirmReset, executeReset])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        if (containerRef.current?.requestFullscreen) {
          await containerRef.current.requestFullscreen()
        } else {
          setIsFullscreen(true)
        }
      } else {
        await document.exitFullscreen()
      }
    } catch {
      setIsFullscreen((v) => !v)
    }
  }, [])

  const voice = useVoiceCounter({
    lang,
    onIncrement: handleIncrement,
    onDecrement: handleDecrement,
    onReset: requestReset,
  })

  useEffect(() => {
    const onKeyDown = (e) => {
      if (
        shortcutsDisabled ||
        showSettings ||
        showResetConfirm ||
        showShare ||
        showEmbed ||
        showTargetMenu ||
        showCustomStep ||
        showCheckpointMenu ||
        isEditingName ||
        isEditingValue ||
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)
      ) {
        return
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        if (e.shiftKey) onRedo?.()
        else onUndo?.()
        return
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault()
        onRedo?.()
        return
      }

      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === '+' || e.key === '=') {
        e.preventDefault()
        handleIncrement()
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === '-' || e.key === '_') {
        e.preventDefault()
        handleDecrement()
      } else if (e.key.toLowerCase() === 'u') {
        e.preventDefault()
        onUndo?.()
      } else if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        requestReset()
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFullscreen()
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    shortcutsDisabled,
    showSettings,
    showResetConfirm,
    showShare,
    showEmbed,
    showTargetMenu,
    showCustomStep,
    showCheckpointMenu,
    isEditingName,
    isEditingValue,
    isFullscreen,
    handleIncrement,
    handleDecrement,
    onUndo,
    onRedo,
    requestReset,
    toggleFullscreen,
  ])

  const updateSetting = (key, val) => {
    onSettingsChange?.({ ...settings, [key]: val })
  }

  const applyTargetPreset = (targetVal) => {
    onSettingsChange?.({
      ...settings,
      limitsEnabled: true,
      maxValue: targetVal,
      minValue: minValue >= targetVal ? 0 : minValue,
    })
    setShowTargetMenu(false)
  }

  const handleCustomTargetSubmit = (e) => {
    e.preventDefault()
    const parsed = parseInt(customTargetInput, 10)
    if (Number.isFinite(parsed) && parsed > minValue) {
      applyTargetPreset(parsed)
    }
  }

  const handleCustomStepSubmit = (e) => {
    e.preventDefault()
    const parsed = parseInt(customStepInput, 10)
    if (Number.isFinite(parsed) && parsed > 0) {
      updateSetting('step', Math.abs(parsed))
      setShowCustomStep(false)
    }
  }

  const applyTheme = (theme) => {
    setDark(theme.mode === 'dark')
    onSettingsChange?.({
      ...settings,
      themeId: theme.id,
      backgroundColor: theme.backgroundColor,
      accentColor: theme.accentColor,
    })
  }

  const clampIfLimited = (val) => {
    if (!limitsEnabled) return val
    const lo = Math.min(minValue, maxValue)
    const hi = Math.max(minValue, maxValue)
    return Math.min(hi, Math.max(lo, val))
  }

  const getNumberSizeClass = () => {
    if (fontSize !== 'auto') {
      return FONT_SIZES.find((f) => f.id === fontSize)?.className || 'text-7xl sm:text-8xl'
    }
    const len = String(counter.value).length
    if (len >= 9) return 'text-5xl sm:text-6xl md:text-7xl'
    if (len >= 6) return 'text-6xl sm:text-7xl md:text-8xl'
    return 'text-7xl sm:text-8xl md:text-[6.75rem]'
  }

  const progressPct =
    limitsEnabled && maxValue > minValue
      ? Math.min(100, Math.max(0, Math.round(((counter.value - minValue) / (maxValue - minValue)) * 100)))
      : 0

  const canUndo = (counter.undoStack || []).length > 0 && !readonly
  const canRedo = (counter.redoStack || []).length > 0 && !readonly
  const atMax = limitsEnabled && counter.value >= maxValue
  const atMin = limitsEnabled && counter.value <= minValue
  const isCustomStepActive = !STEP_PRESETS.includes(step)

  // Neutral, cohesive SaaS button tokens
  const iconBtn = lightBg
    ? 'bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border-[#E2E8F0] active:scale-95'
    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-zinc-100 border-zinc-800 active:scale-95'

  const mutedText = lightBg ? 'text-slate-500' : 'text-zinc-400'
  const borderSubtle = lightBg ? 'border-[#E2E8F0]' : 'border-zinc-800'
  const kbdClass = lightBg
    ? 'inline-flex items-center px-1.5 py-0.5 rounded-md bg-slate-100 border border-[#E2E8F0] text-[10px] font-mono font-medium text-slate-600'
    : 'inline-flex items-center px-1.5 py-0.5 rounded-md bg-zinc-800/90 border border-zinc-700 text-[10px] font-mono font-medium text-zinc-300'

  return (
    <div
      ref={containerRef}
      style={hasCustomSurface ? { backgroundColor } : undefined}
      className={`relative rounded-2xl border transition-colors duration-200 ${
        hasCustomSurface
          ? lightBg
            ? 'border-[#E2E8F0] text-slate-900 shadow-sm'
            : 'border-white/15 text-white shadow-sm'
          : 'bg-white dark:bg-[#111113] border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-50 shadow-sm'
      } ${targetFlash ? 'animate-target-flash ring-2 ring-emerald-500' : ''} ${
        isFullscreen
          ? 'fixed inset-0 z-50 rounded-none border-0 flex flex-col justify-between p-5 sm:p-8'
          : 'p-4 sm:px-6 sm:py-5'
      }`}
    >
      {/* Shared Banner (both Read-Only and Editable share links) */}
      {(readonly || isShared) && (
        <div className="animate-toast-in mb-4 px-4 py-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/25 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-blue-900 dark:text-blue-200">
          <span>{readonly ? t('readOnlyBanner') : t('sharedEditableBanner')}</span>
          {onCloneReadonly && (
            <button
              type="button"
              onClick={onCloneReadonly}
              className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold active:scale-95 transition-all"
            >
              {t('cloneCounter')}
            </button>
          )}
        </div>
      )}

      {/* Extra Slot (e.g. Multi-Tally quick tabs on /tally-counter) */}
      {extraHeaderSlot && !isFullscreen && <div className="mb-4">{extraHeaderSlot}</div>}

      {/* Decluttered Top Action Bar */}
      <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-3 pb-4 border-b ${borderSubtle}`}>
        {/* Left: Counters Drawer Button + Editable Counter Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          {onOpenList && !isFullscreen && (
            <button
              type="button"
              onClick={onOpenList}
              className={`h-11 sm:h-9 px-3 rounded-lg border text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 shrink-0 transition-all ${iconBtn}`}
              aria-label={t('openCounterListAria')}
            >
              <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>{t('counters')}</span>
            </button>
          )}

          {isEditingName && !readonly ? (
            <input
              type="text"
              value={nameDraft}
              autoFocus
              onChange={(e) => setNameDraft(e.target.value)}
              onBlur={() => {
                if (nameDraft.trim()) onRename?.(nameDraft.trim())
                setIsEditingName(false)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (nameDraft.trim()) onRename?.(nameDraft.trim())
                  setIsEditingName(false)
                }
                if (e.key === 'Escape') {
                  setNameDraft(counter.name)
                  setIsEditingName(false)
                }
              }}
              className={`h-9 px-3 rounded-lg border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/30 w-44 sm:w-52 ${
                lightBg
                  ? 'bg-slate-50 text-slate-900 border-blue-400 focus:bg-white'
                  : 'bg-zinc-900 text-zinc-50 border-blue-500'
              }`}
            />
          ) : (
            <button
              type="button"
              onClick={() => !readonly && onRename && setIsEditingName(true)}
              className={`group h-11 sm:h-9 px-2 rounded-lg text-sm sm:text-[15px] font-semibold truncate max-w-[200px] sm:max-w-[240px] inline-flex items-center gap-2 transition-colors ${
                lightBg
                  ? 'text-slate-900 hover:bg-slate-100/80'
                  : 'text-zinc-100 hover:bg-zinc-800/70'
              }`}
              title={readonly ? counter.name : t('clickToRename')}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span className="truncate">{counter.name}</span>
              {!readonly && onRename && (
                <svg
                  className="w-3.5 h-3.5 opacity-35 group-hover:opacity-80 shrink-0 transition-opacity"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Right: Grouped Primary Quick-Toggles | Subtle Divider | Secondary Actions */}
        <div className="flex items-center justify-between md:justify-end gap-2 overflow-x-auto no-scrollbar scroll-fade sm:overflow-visible">
          {/* Group 1: Primary Quick-Toggles (Sound, Voice Mic, Dark Mode, Fullscreen) — 36px x 36px */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Sound */}
            <button
              type="button"
              onClick={() => updateSetting('soundEnabled', !soundEnabled)}
              className={`w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-all ${iconBtn}`}
              title={`${t('sound')}: ${soundEnabled ? t('onLabel') : t('offLabel')}`}
              aria-label={t('sound')}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? (
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0 opacity-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              )}
            </button>

            {/* Voice Mic */}
            {voice.supported && !readonly && (
              <button
                type="button"
                onClick={voice.toggle}
                className={`h-11 sm:h-9 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                  voice.listening
                    ? 'px-2.5 bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/40 text-rose-600 dark:text-rose-400 animate-pulse'
                    : `w-11 sm:w-9 ${iconBtn}`
                }`}
                title={t('voiceTooltip')}
                aria-label={t('voice')}
                aria-pressed={voice.listening}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
                {voice.listening && <span>{t('voiceListening')}</span>}
              </button>
            )}

            {/* Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleDark}
              className={`group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-all ${iconBtn}`}
              title={isDark ? t('switchToLight') : t('switchToDark')}
              aria-label={isDark ? t('switchToLight') : t('switchToDark')}
              aria-pressed={isDark}
            >
              {isDark ? (
                <svg className="w-4 h-4 shrink-0 text-amber-400 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:-rotate-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            {/* Fullscreen */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className={`w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-all ${iconBtn}`}
              title={`${isFullscreen ? t('exitFullscreen') : t('fullscreen')} (F)`}
              aria-label={t('fullscreen')}
            >
              {isFullscreen ? (
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 9L4 4m0 0v4m0-4h4m6 0h4m0 0v4m0-4l-5 5M4 20l5-5m-5 5v-4m0 4h4m12 0l-5-5m5 5v-4m0 4h-4" />
                </svg>
              ) : (
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              )}
            </button>
          </div>

          {/* Subtle Vertical Divider */}
          <span
            className={`h-5 w-px shrink-0 ${lightBg ? 'bg-slate-200' : 'bg-zinc-800'}`}
            aria-hidden="true"
          />

          {/* Group 2: Secondary Actions (Undo/Redo, History, Share, Embed, Settings) */}
          <div className="flex items-center gap-1.5 shrink-0">
            {!readonly && (
              <div className={`inline-flex items-center rounded-lg border overflow-hidden ${lightBg ? 'border-[#E2E8F0] bg-white' : 'border-zinc-800 bg-zinc-900'}`}>
                <button
                  type="button"
                  onClick={onUndo}
                  disabled={!canUndo}
                  className={`w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center transition-colors disabled:opacity-30 border-e ${
                    lightBg
                      ? 'border-[#E2E8F0] text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                  }`}
                  title={`${t('undo')} (U)`}
                  aria-label={t('undo')}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M9 14l-4-4m0 0l4-4m-4 4h11a4 4 0 010 8h-1" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onRedo}
                  disabled={!canRedo}
                  className={`w-11 h-11 sm:w-9 sm:h-9 flex items-center justify-center transition-colors disabled:opacity-30 ${
                    lightBg
                      ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
                  }`}
                  title={`${t('redo')} (Ctrl+Y)`}
                  aria-label={t('redo')}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 14l4-4m0 0l-4-4m4 4H8a4 4 0 000 8h1" />
                  </svg>
                </button>
              </div>
            )}

            {onShowHistory && !isFullscreen && (
              <button
                type="button"
                onClick={onShowHistory}
                className={`min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all ${iconBtn}`}
                title={t('history')}
                aria-label={t('history')}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="hidden lg:inline">{t('history')}</span>
              </button>
            )}

            {!isFullscreen && (
              <>
                <button
                  type="button"
                  onClick={() => setShowShare(true)}
                  className={`min-w-[44px] h-11 sm:min-w-0 sm:h-9 px-2.5 rounded-lg border text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-all ${iconBtn}`}
                  title={t('share')}
                  aria-label={t('share')}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  <span className="hidden xl:inline">{t('share')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowEmbed(true)}
                  className={`w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-all ${iconBtn}`}
                  title={t('embed')}
                  aria-label={t('embed')}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </button>
              </>
            )}

            {!readonly && (
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className={`group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center transition-all ${iconBtn}`}
                title={t('settings')}
                aria-label={t('settings')}
              >
                <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.9} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Voice Listening Live Pill / Error Notice */}
      {voice.listening && (
        <div className="animate-toast-in mt-3 text-center text-xs text-rose-600 dark:text-rose-400 font-medium">
          🎙 {t('voiceSayPrefix')} <strong>&ldquo;{voiceWords.add1}&rdquo;</strong> / <strong>&ldquo;{voiceWords.add2}&rdquo;</strong>,{' '}
          <strong>&ldquo;{voiceWords.sub}&rdquo;</strong>, {t('voiceSayOr')} <strong>&ldquo;{voiceWords.reset}&rdquo;</strong>
          {voice.lastHeard ? ` · ${t('voiceLastHeard')} "${voice.lastHeard}"` : ''}
        </div>
      )}
      {!voice.listening && voice.error && (
        <div className="animate-toast-in mt-3 text-center text-xs text-amber-700 dark:text-amber-300 font-medium">
          ⚠ {voice.error}
        </div>
      )}

      {/* Core Counter Display Stage */}
      <div
        onClick={(e) => {
          if (isFullscreen || tapPadMode) {
            spawnStageRipple(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect())
            handleIncrement()
          }
        }}
        className={`relative mt-4 rounded-xl select-none transition-all duration-200 flex flex-col items-center justify-center text-center ${
          isFullscreen
            ? `flex-1 my-4 cursor-pointer px-4 sm:px-8 border ${lightBg ? 'bg-slate-50/70 border-[#E2E8F0]' : 'bg-zinc-900/40 border-zinc-800'}`
            : tapPadMode
            ? `py-5 sm:py-6 px-4 sm:px-8 border-2 border-dashed cursor-pointer active:scale-[0.994] ${
                lightBg
                  ? 'bg-[#F8FAFC] border-blue-200 hover:border-blue-400'
                  : 'bg-zinc-900/40 border-zinc-700 hover:border-blue-500/60'
              }`
            : `py-5 sm:py-6 px-4 sm:px-8 border ${
                lightBg
                  ? 'bg-[#F8FAFC]/80 border-[#E2E8F0]/80'
                  : 'bg-[#09090B]/60 border-zinc-800/80'
              }`
        }`}
      >
        {/* Expanding Tap Ripples (clipped inside stage without clipping popovers) */}
        {stageRipples.length > 0 && (
          <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden" aria-hidden="true">
            {stageRipples.map((r) => (
              <span
                key={r.id}
                style={{ left: r.x, top: r.y, backgroundColor: `${accentColor}26` }}
                className="absolute w-24 h-24 rounded-full animate-tap-ripple"
              />
            ))}
          </div>
        )}
        {/* Top Metadata & Interactive Target Preset Pill */}
        {!isFullscreen && (
          <div className="relative z-20 flex flex-wrap items-center justify-center gap-2 mb-3">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border tabular-nums ${
                lightBg
                  ? 'bg-white border-[#E2E8F0] text-slate-600'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-300'
              }`}
            >
              {t('step')}: +{step}
            </span>

            {/* Interactive Clickable Target Pill */}
            {!readonly && (
              <div className="relative" ref={targetMenuRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowTargetMenu((prev) => !prev)
                    setShowCustomStep(false)
                  }}
                  className={`min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 sm:px-2.5 py-1 rounded-full text-[11px] font-semibold border tabular-nums transition-all active:scale-95 ${
                    atMax
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : limitsEnabled
                      ? lightBg
                        ? 'bg-white hover:bg-blue-50/70 border-[#E2E8F0] hover:border-blue-300 text-slate-700'
                        : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-200'
                      : lightBg
                      ? 'bg-white hover:bg-slate-100 border-dashed border-slate-300 text-slate-500 hover:text-slate-700'
                      : 'bg-zinc-900 hover:bg-zinc-800 border-dashed border-zinc-700 text-zinc-400 hover:text-zinc-200'
                  }`}
                  aria-haspopup="dialog"
                  aria-expanded={showTargetMenu}
                  title={t('clickTargetPreset')}
                >
                  <svg className="w-3 h-3 shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{limitsEnabled ? `${t('target')}: ${formatNumber(maxValue)}` : `${t('target')}: ${t('offLabel')}`}</span>
                  <svg
                    className={`w-3 h-3 opacity-60 transition-transform duration-150 ${showTargetMenu ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Target Quick Presets Popover */}
                {showTargetMenu && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`animate-popover-center-in absolute left-1/2 -translate-x-1/2 mt-2 w-64 rounded-2xl border p-3 z-30 text-start shadow-xl ${
                      lightBg
                        ? 'bg-white border-[#E2E8F0] shadow-slate-900/10'
                        : 'bg-[#18181B] border-zinc-800 shadow-black/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                        {t('targetPresets')}
                      </span>
                      {limitsEnabled && (
                        <button
                          type="button"
                          onClick={() => {
                            updateSetting('limitsEnabled', false)
                            setShowTargetMenu(false)
                          }}
                          className="text-[11px] font-medium text-rose-600 dark:text-rose-400 hover:underline"
                        >
                          {t('turnOff')}
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-1.5 mb-2.5">
                      {TARGET_PRESETS.map((preset) => {
                        const active = limitsEnabled && maxValue === preset
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => applyTargetPreset(preset)}
                            style={active ? { backgroundColor: accentColor } : undefined}
                            className={`py-1.5 rounded-lg text-xs font-semibold tabular-nums border transition-all active:scale-95 ${
                              active
                                ? 'text-white border-transparent shadow-sm'
                                : lightBg
                                ? 'bg-slate-50 hover:bg-slate-100 border-[#E2E8F0] text-slate-700'
                                : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-700 text-zinc-200'
                            }`}
                          >
                            {preset}
                          </button>
                        )
                      })}
                    </div>

                    <form onSubmit={handleCustomTargetSubmit} className="flex items-center gap-1.5">
                      <input
                        type="number"
                        min={minValue + 1}
                        value={customTargetInput}
                        onChange={(e) => setCustomTargetInput(e.target.value)}
                        placeholder={t('customTargetPlaceholder')}
                        className={`flex-1 min-w-0 h-8 px-2.5 rounded-lg border text-xs font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                          lightBg
                            ? 'bg-slate-50 border-[#E2E8F0] text-slate-900 focus:bg-white'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-100'
                        }`}
                      />
                      <button
                        type="submit"
                        style={{ backgroundColor: accentColor }}
                        className="h-8 px-3 rounded-lg text-xs font-semibold text-white hover:brightness-110 active:scale-95 transition-all shrink-0"
                      >
                        {t('setBtn')}
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* Quick Checkpoint Pin Pill */}
            {onAddCheckpoint && !readonly && (
              <div className="relative" ref={checkpointMenuRef}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowCheckpointMenu((prev) => !prev)
                    setShowTargetMenu(false)
                    setShowCustomStep(false)
                  }}
                  className={`min-h-[44px] sm:min-h-0 inline-flex items-center gap-1 px-3 sm:px-2.5 py-1 rounded-full text-[11px] font-medium border transition-all active:scale-95 ${
                    checkpointSaved
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : lightBg
                      ? 'bg-white hover:bg-slate-100 border-[#E2E8F0] text-slate-600 hover:text-slate-900'
                      : 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-zinc-300'
                  }`}
                  title={t('checkpointTooltip')}
                >
                  <span>{checkpointSaved ? t('pinned') : `📌 ${t('pinCheckpoint')}`}</span>
                </button>

                {showCheckpointMenu && (
                  <form
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={(e) => {
                      e.preventDefault()
                      onAddCheckpoint(checkpointNote)
                      setCheckpointNote('')
                      setShowCheckpointMenu(false)
                      setCheckpointSaved(true)
                      if (soundEnabled) playClickSound('up', soundPack)
                      setTimeout(() => setCheckpointSaved(false), 1800)
                    }}
                    className={`animate-popover-center-in absolute left-1/2 -translate-x-1/2 mt-2 w-64 rounded-2xl border p-3 z-30 shadow-xl space-y-2 text-start ${
                      lightBg
                        ? 'bg-white border-[#E2E8F0] shadow-slate-900/10'
                        : 'bg-[#18181B] border-zinc-800 shadow-black/50'
                    }`}
                  >
                    <div className={`text-[11px] font-semibold uppercase tracking-wider ${mutedText}`}>
                      {t('pinCheckpointAt')} {formatNumber(counter.value)}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        autoFocus
                        value={checkpointNote}
                        onChange={(e) => setCheckpointNote(e.target.value)}
                        placeholder={t('checkpointPlaceholder')}
                        className={`flex-1 min-w-0 h-8 px-2.5 rounded-lg border text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                          lightBg
                            ? 'bg-slate-50 border-[#E2E8F0] text-slate-900 focus:bg-white'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-100'
                        }`}
                      />
                      <button
                        type="submit"
                        style={{ backgroundColor: accentColor }}
                        className="h-8 px-3 rounded-lg text-xs font-semibold text-white hover:brightness-110 active:scale-95 transition-all shrink-0"
                      >
                        {t('pinCheckpoint')}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        )}

        {/* Interactive Dial Row: High-Contrast [ − ]   GIANT NUMERAL   Primary Blue [ + ] */}
        <div
          dir="ltr"
          className="relative z-10 w-full max-w-2xl flex items-center justify-center sm:justify-between gap-4 sm:gap-8"
        >
          {/* Desktop / Tablet Minus Button — High-Contrast Slate / Soft-Red */}
          {!readonly ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleDecrement()
              }}
              disabled={atMin}
              className={`group hidden sm:flex w-16 h-16 md:w-[72px] md:h-[72px] rounded-full border-[1.5px] items-center justify-center shrink-0 shadow-sm transition-all duration-200 hover:scale-[1.04] active:scale-[0.92] disabled:hover:scale-100 disabled:cursor-not-allowed touch-manipulation ${
                lightBg
                  ? 'bg-white border-slate-300 text-slate-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 hover:shadow-md disabled:opacity-55 disabled:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400 disabled:hover:shadow-sm'
                  : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-400 disabled:opacity-45 disabled:border-zinc-800 disabled:text-zinc-500'
              }`}
              aria-label={t('decrement')}
              title={`${t('decrement')} (↓)`}
            >
              <svg className="w-7 h-7 transition-transform duration-200 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14" />
              </svg>
            </button>
          ) : (
            <div className="hidden sm:block w-16 shrink-0" />
          )}

          {/* Hero Numeral — Large, Bold, Tabular-Nums (Click to jump directly to any number) */}
          <div className="relative flex-1 min-w-0 flex justify-center py-1">
            {/* Floating +step / -step delta particles */}
            {floatDeltas.length > 0 && (
              <div className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
                {floatDeltas.map((d) => (
                  <span
                    key={d.id}
                    style={{
                      left: `${d.xPct}%`,
                      color: d.dir === 'up' ? accentColor : '#e11d48',
                    }}
                    className={`absolute top-1/2 text-base sm:text-lg font-extrabold tabular-nums drop-shadow-sm select-none ${
                      d.dir === 'up' ? 'animate-float-delta-up' : 'animate-float-delta-down'
                    }`}
                  >
                    {d.label}
                  </span>
                ))}
              </div>
            )}

            {isEditingValue && !readonly ? (
              <form
                onClick={(e) => e.stopPropagation()}
                onSubmit={(e) => {
                  e.preventDefault()
                  const parsed = parseInt(valueDraft, 10)
                  if (Number.isFinite(parsed)) {
                    const nextVal = clampIfLimited(parsed)
                    if (nextVal !== counter.value) {
                      onValueChange(nextVal, 'set')
                    }
                  }
                  setIsEditingValue(false)
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <input
                  type="number"
                  autoFocus
                  value={valueDraft}
                  onChange={(e) => setValueDraft(e.target.value)}
                  onBlur={() => {
                    const parsed = parseInt(valueDraft, 10)
                    if (Number.isFinite(parsed)) {
                      const nextVal = clampIfLimited(parsed)
                      if (nextVal !== counter.value) {
                        onValueChange(nextVal, 'set')
                      }
                    }
                    setIsEditingValue(false)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setValueDraft(String(counter.value))
                      setIsEditingValue(false)
                    }
                  }}
                  style={{ color: accentColor }}
                  className={`w-48 sm:w-64 text-center font-extrabold tabular-nums text-5xl sm:text-6xl rounded-xl border-2 border-blue-500 px-3 py-1 focus:outline-none ${
                    lightBg ? 'bg-white' : 'bg-zinc-900'
                  }`}
                />
                <span className={`text-[11px] font-medium ${mutedText}`}>{t('pressEnterToJump')}</span>
              </form>
            ) : (
              <div
                role={!readonly && !tapPadMode && !isFullscreen ? 'button' : undefined}
                tabIndex={!readonly && !tapPadMode && !isFullscreen ? 0 : undefined}
                onClick={(e) => {
                  if (!readonly && !tapPadMode && !isFullscreen) {
                    e.stopPropagation()
                    setValueDraft(String(counter.value))
                    setIsEditingValue(true)
                  }
                }}
                onKeyDown={(e) => {
                  if (!readonly && !tapPadMode && !isFullscreen && e.key === 'Enter') {
                    e.stopPropagation()
                    setValueDraft(String(counter.value))
                    setIsEditingValue(true)
                  }
                }}
                title={!readonly && !tapPadMode && !isFullscreen ? t('clickNumberToEdit') : undefined}
                className={`font-extrabold tracking-tight leading-none tabular-nums ${getNumberSizeClass()} ${
                  !readonly && !tapPadMode && !isFullscreen ? 'cursor-text hover:opacity-85 transition-opacity rounded-xl px-2' : ''
                }`}
                style={{ color: accentColor }}
                aria-live="polite"
              >
                <span
                  key={countAnim.key}
                  className={`inline-block ${
                    countAnim.dir === 'up'
                      ? 'animate-digit-up'
                      : countAnim.dir === 'down'
                      ? 'animate-digit-down'
                      : countAnim.dir === 'reset'
                      ? 'animate-digit-reset'
                      : ''
                  }`}
                >
                  {formatNumber(counter.value)}
                </span>
              </div>
            )}
          </div>

          {/* Desktop / Tablet Primary Blue Plus Button */}
          {!readonly ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleIncrement()
              }}
              disabled={atMax}
              style={{
                backgroundColor: accentColor,
                boxShadow: `0 10px 24px -6px ${accentColor}55, inset 0 1px 0 rgba(255,255,255,0.22)`,
              }}
              className="group btn-primary-sheen relative hidden sm:flex w-[76px] h-[76px] md:w-[88px] md:h-[88px] rounded-full text-white items-center justify-center shrink-0 hover:brightness-110 hover:scale-[1.05] active:scale-[0.92] disabled:hover:scale-100 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed touch-manipulation overflow-hidden"
              aria-label={t('increment')}
              title={`${t('increment')} (${t('spaceKey')})`}
            >
              <span
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/10"
                aria-hidden="true"
              />
              <svg className="relative z-10 w-9 h-9 md:w-10 md:h-10 transition-transform duration-200 group-hover:scale-110" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.6} d="M12 5v14m-7-7h14" />
              </svg>
            </button>
          ) : (
            <div className="hidden sm:block w-16 shrink-0" />
          )}
        </div>

        {/* Sleek Target Progress Bar */}
        {limitsEnabled && (
          <div className="relative z-10 w-full max-w-md mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium tabular-nums">
              <span className={mutedText}>{t('minShort')}: {formatNumber(minValue)}</span>
              <span
                className={
                  atMax
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                    : lightBg
                    ? 'text-slate-700 font-semibold'
                    : 'text-zinc-200 font-semibold'
                }
              >
                {atMax ? `✓ ${t('targetReached')}` : atMin ? `0% · ${t('minReached')}` : `${progressPct}%`}
              </span>
              <span className={mutedText}>{t('target')}: {formatNumber(maxValue)}</span>
            </div>
            <div className={`h-2 w-full rounded-full overflow-hidden ${lightBg ? 'bg-slate-200/80' : 'bg-zinc-800'}`}>
              <div
                className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  progressPct > 0 && !atMax ? 'progress-bar-shimmer' : ''
                }`}
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: atMax ? '#10b981' : accentColor,
                }}
              />
            </div>
          </div>
        )}

        {(isFullscreen || tapPadMode) && !readonly && (
          <p className={`relative z-10 mt-3 text-xs font-medium ${mutedText}`}>
            {t('tapAnywhere')}
          </p>
        )}
      </div>

      {/* Mobile-Only Thumb-Friendly Controls Triad (< 640px) */}
      {!readonly && (
        <div dir="ltr" className="mt-4 flex sm:hidden items-center justify-center gap-5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleDecrement()
            }}
            disabled={atMin}
            className={`w-[60px] h-[60px] rounded-full border-[1.5px] flex items-center justify-center shadow-sm active:scale-95 transition-all disabled:cursor-not-allowed touch-manipulation ${
              lightBg
                ? 'bg-white border-slate-300 text-slate-700 active:bg-rose-50 active:border-rose-300 active:text-rose-600 disabled:opacity-55 disabled:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400'
                : 'bg-zinc-900 border-zinc-700 text-zinc-200 disabled:opacity-45 disabled:border-zinc-800'
            }`}
            aria-label={t('decrement')}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleIncrement()
            }}
            disabled={atMax}
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 10px 24px -6px ${accentColor}55, inset 0 1px 0 rgba(255,255,255,0.22)`,
            }}
            className="btn-primary-sheen relative w-20 h-20 rounded-full text-white flex items-center justify-center active:scale-[0.91] transition-all duration-150 disabled:opacity-40 touch-manipulation overflow-hidden"
            aria-label={t('increment')}
          >
            <span
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-black/10"
              aria-hidden="true"
            />
            <svg className="relative z-10 w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.6} d="M12 5v14m-7-7h14" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              requestReset()
            }}
            className={`w-[60px] h-[60px] rounded-full border-[1.5px] flex flex-col items-center justify-center gap-0.5 shadow-sm active:scale-95 transition-all touch-manipulation ${
              lightBg
                ? 'bg-white border-slate-300 text-slate-600 active:bg-rose-50 active:border-rose-300 active:text-rose-600'
                : 'bg-zinc-900 border-zinc-700 text-zinc-300'
            }`}
            aria-label={t('reset')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span className="text-[10px] font-semibold leading-tight text-center px-1">{t('reset')}</span>
          </button>
        </div>
      )}

      {/* Bottom Controls Bar: Step Selector (+ Custom) & Reset on Left | Minimal <kbd> Shortcuts on Right */}
      <div className={`mt-4 pt-3.5 border-t ${borderSubtle} flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3`}>
        {!readonly ? (
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {/* Segmented Step Selector */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className={`text-xs font-medium ${mutedText}`}>{t('step')}</span>
              <div
                className={`inline-flex flex-wrap items-center justify-center p-0.5 rounded-xl border ${
                  lightBg ? 'bg-slate-100/90 border-[#E2E8F0]' : 'bg-zinc-900 border-zinc-800'
                }`}
              >
                {STEP_PRESETS.map((s) => {
                  const active = step === s
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        updateSetting('step', s)
                      }}
                      style={active ? { backgroundColor: accentColor } : undefined}
                      className={`min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums transition-all active:scale-95 ${
                        active
                          ? 'text-white shadow-sm'
                          : lightBg
                          ? 'text-slate-600 hover:text-slate-900'
                          : 'text-zinc-400 hover:text-zinc-100'
                      }`}
                    >
                      +{s}
                    </button>
                  )
                })}

                {/* + Custom Step Popover Trigger */}
                <div className="relative" ref={stepMenuRef}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowCustomStep((prev) => !prev)
                      setShowTargetMenu(false)
                    }}
                    style={isCustomStepActive ? { backgroundColor: accentColor } : undefined}
                    className={`min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 px-2.5 py-1 rounded-lg text-xs font-semibold tabular-nums transition-all active:scale-95 ${
                      isCustomStepActive
                        ? 'text-white shadow-sm'
                        : lightBg
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                    aria-haspopup="dialog"
                    aria-expanded={showCustomStep}
                  >
                    {isCustomStepActive ? `+${step}` : t('customStepBtn')}
                  </button>

                  {showCustomStep && (
                    <form
                      onSubmit={handleCustomStepSubmit}
                      onClick={(e) => e.stopPropagation()}
                      className={`animate-popover-up absolute bottom-full mb-2 end-0 w-48 rounded-xl border p-2.5 z-30 shadow-xl flex items-center gap-1.5 ${
                        lightBg
                          ? 'bg-white border-[#E2E8F0] shadow-slate-900/10'
                          : 'bg-[#18181B] border-zinc-800 shadow-black/50'
                      }`}
                    >
                      <input
                        type="number"
                        min="1"
                        autoFocus
                        value={customStepInput}
                        onChange={(e) => setCustomStepInput(e.target.value)}
                        placeholder={t('stepPlaceholder')}
                        className={`flex-1 min-w-0 h-8 px-2 rounded-lg border text-xs font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                          lightBg
                            ? 'bg-slate-50 border-[#E2E8F0] text-slate-900 focus:bg-white'
                            : 'bg-zinc-900 border-zinc-700 text-zinc-100'
                        }`}
                      />
                      <button
                        type="submit"
                        style={{ backgroundColor: accentColor }}
                        className="h-8 px-2.5 rounded-lg text-xs font-semibold text-white hover:brightness-110 active:scale-95 transition-all shrink-0"
                      >
                        {t('setBtn')}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            {/* Reset Pill Button (Desktop/Tablet) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                requestReset()
              }}
              className={`group hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-semibold transition-all active:scale-95 ${
                lightBg
                  ? 'bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 border-[#E2E8F0] text-slate-600'
                  : 'bg-zinc-900 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400 border-zinc-800 text-zinc-300'
              }`}
              aria-label={t('reset')}
              title={`${t('reset')} (R)`}
            >
              <svg className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:-rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{t('reset')}</span>
            </button>
          </div>
        ) : (
          <div />
        )}

        {/* Clean Minimal <kbd> Shortcut Badges */}
        <div className={`hidden sm:flex flex-wrap items-center justify-center lg:justify-end gap-x-3 gap-y-1 text-[11px] ${mutedText}`}>
          <span className="inline-flex items-center gap-1">
            <kbd className={kbdClass}>{t('spaceKey')}</kbd>
            <span>{t('increment')}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={kbdClass}>↓</kbd>
            <span>{t('decrement')}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={kbdClass}>U</kbd>
            <span>{t('undo')}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={kbdClass}>R</kbd>
            <span>{t('reset')}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={kbdClass}>F</kbd>
            <span>{t('fullscreen')}</span>
          </span>
        </div>
      </div>

      {/* Settings Modal (Light + Dark Aware) */}
      {showSettings && (
        <div
          className="animate-backdrop-in fixed inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overscroll-contain"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowSettings(false)
          }}
        >
          <div className="animate-modal-in bg-white dark:bg-[#111113] rounded-2xl border border-[#E2E8F0] dark:border-zinc-800 p-5 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto text-slate-900 dark:text-zinc-50 shadow-2xl space-y-5">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900 dark:text-zinc-50">{t('counterSettings')}</h2>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-zinc-50 flex items-center justify-center transition-colors"
                aria-label={t('close')}
              >
                ✕
              </button>
            </div>

            {/* Value / Start / Step */}
            <div className="grid grid-cols-3 gap-3 bg-[#F8FAFC] dark:bg-zinc-900/70 p-4 rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('currentValue')}</label>
                <input
                  type="number"
                  value={currentDraft}
                  onChange={(e) => setCurrentDraft(e.target.value)}
                  onBlur={() => {
                    const parsed = parseInt(currentDraft, 10)
                    if (Number.isFinite(parsed)) {
                      const nextVal = clampIfLimited(parsed)
                      if (nextVal !== counter.value) onValueChange(nextVal, 'set')
                      setCurrentDraft(String(nextVal))
                    } else {
                      setCurrentDraft(String(counter.value))
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                  className="w-full px-2.5 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-center text-slate-900 dark:text-zinc-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('startValue')}</label>
                <input
                  type="number"
                  value={startDraft}
                  onChange={(e) => {
                    setStartDraft(e.target.value)
                    const parsed = parseInt(e.target.value, 10)
                    if (Number.isFinite(parsed)) updateSetting('startValue', parsed)
                  }}
                  onBlur={() => {
                    const parsed = parseInt(startDraft, 10)
                    if (!Number.isFinite(parsed)) setStartDraft(String(startValue))
                  }}
                  className="w-full px-2.5 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-center text-slate-900 dark:text-zinc-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('step')}</label>
                <input
                  type="number"
                  min="1"
                  value={stepDraft}
                  onChange={(e) => {
                    setStepDraft(e.target.value)
                    const parsed = parseInt(e.target.value, 10)
                    if (Number.isFinite(parsed) && parsed > 0) updateSetting('step', Math.abs(parsed))
                  }}
                  onBlur={() => {
                    const parsed = parseInt(stepDraft, 10)
                    const safe = Number.isFinite(parsed) && parsed > 0 ? Math.abs(parsed) : 1
                    updateSetting('step', safe)
                    setStepDraft(String(safe))
                  }}
                  className="w-full px-2.5 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-center text-slate-900 dark:text-zinc-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                />
              </div>
            </div>

            {/* Target & Limits */}
            <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 p-4 rounded-xl border border-[#E2E8F0] dark:border-zinc-800 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{t('targetLimits')}</span>
                <input
                  type="checkbox"
                  checked={limitsEnabled}
                  onChange={(e) => updateSetting('limitsEnabled', e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
              <div className={`grid grid-cols-2 gap-3 ${limitsEnabled ? '' : 'opacity-40 pointer-events-none'}`}>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('minimum')}</label>
                  <input
                    type="number"
                    value={minDraft}
                    onChange={(e) => {
                      setMinDraft(e.target.value)
                      const parsed = parseInt(e.target.value, 10)
                      if (Number.isFinite(parsed)) {
                        onSettingsChange?.({
                          ...settings,
                          minValue: parsed,
                          maxValue: parsed >= maxValue ? parsed + 1 : maxValue,
                        })
                      }
                    }}
                    onBlur={() => {
                      const parsed = parseInt(minDraft, 10)
                      if (!Number.isFinite(parsed)) setMinDraft(String(minValue))
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-center text-slate-900 dark:text-zinc-50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('targetMax')}</label>
                  <input
                    type="number"
                    value={maxDraft}
                    onChange={(e) => {
                      setMaxDraft(e.target.value)
                      const parsed = parseInt(e.target.value, 10)
                      if (Number.isFinite(parsed)) {
                        onSettingsChange?.({
                          ...settings,
                          maxValue: parsed,
                          minValue: minValue >= parsed ? parsed - 1 : minValue,
                        })
                      }
                    }}
                    onBlur={() => {
                      const parsed = parseInt(maxDraft, 10)
                      if (!Number.isFinite(parsed)) setMaxDraft(String(maxValue))
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-center text-slate-900 dark:text-zinc-50 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Sound Effects & Sound Pack */}
            <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 p-4 rounded-xl border border-[#E2E8F0] dark:border-zinc-800 space-y-3 text-sm font-medium text-slate-700 dark:text-zinc-300">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t('soundEffects')}</span>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => updateSetting('soundEnabled', e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
              {soundEnabled && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
                  {SOUND_PACKS.map((pk) => (
                    <button
                      key={pk.id}
                      type="button"
                      onClick={() => {
                        updateSetting('soundPack', pk.id)
                        playClickSound('up', pk.id)
                      }}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition-colors ${
                        soundPack === pk.id
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                          : 'bg-white dark:bg-zinc-950 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                      }`}
                    >
                      {getSoundPackLabel(pk, lang)}
                    </button>
                  ))}
                </div>
              )}
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t('speakAloud')}</span>
                <input
                  type="checkbox"
                  checked={speechReadout}
                  onChange={(e) => updateSetting('speechReadout', e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t('hapticVibration')}</span>
                <input
                  type="checkbox"
                  checked={vibrationEnabled}
                  onChange={(e) => updateSetting('vibrationEnabled', e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t('confirmBeforeReset')}</span>
                <input
                  type="checkbox"
                  checked={confirmReset}
                  onChange={(e) => updateSetting('confirmReset', e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
              {wakeLock.supported && (
                <label className="flex items-center justify-between cursor-pointer">
                  <span>{t('wakeLock')}</span>
                  <input
                    type="checkbox"
                    checked={wakeLock.active}
                    onChange={wakeLock.toggle}
                    className="w-4 h-4 accent-blue-600"
                  />
                </label>
              )}
            </div>

            {/* Font Size */}
            <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 p-4 rounded-xl border border-[#E2E8F0] dark:border-zinc-800">
              <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100 mb-2.5">{t('numberFontSize')}</div>
              <div className="grid grid-cols-5 gap-2">
                {FONT_SIZES.map((fs) => (
                  <button
                    key={fs.id}
                    type="button"
                    onClick={() => updateSetting('fontSize', fs.id)}
                    className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                      fontSize === fs.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-white dark:bg-zinc-950 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {getFontSizeLabel(fs, lang)}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Themes */}
            <div className="bg-[#F8FAFC] dark:bg-zinc-900/70 p-4 rounded-xl border border-[#E2E8F0] dark:border-zinc-800 space-y-3">
              <div className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{t('colorThemes')}</div>
              <div className="grid grid-cols-2 gap-2">
                {THEMES.map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => applyTheme(theme)}
                    className={`px-3 py-2 rounded-lg border flex items-center gap-2.5 text-start text-xs font-medium transition-all ${
                      settings.themeId === theme.id
                        ? 'border-blue-500 ring-2 ring-blue-500/20 bg-white dark:bg-zinc-950 text-blue-600 dark:text-blue-400'
                        : 'border-[#E2E8F0] dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-slate-300 dark:border-zinc-700 shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: theme.backgroundColor }}
                    >
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: theme.accentColor }} />
                    </span>
                    <span className="truncate">{getThemeName(theme, lang)}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('customAccent')}</label>
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => updateSetting('accentColor', e.target.value)}
                    className="w-full h-10 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">{t('customBackground')}</label>
                  <input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) =>
                      onSettingsChange?.({
                        ...settings,
                        themeId: 'custom',
                        backgroundColor: e.target.value,
                      })
                    }
                    className="w-full h-10 rounded-lg bg-white dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Styled Modals */}
      {showResetConfirm && (
        <ResetConfirmModal
          counterName={counter.name}
          startValue={startValue}
          onConfirm={executeReset}
          onCancel={() => setShowResetConfirm(false)}
        />
      )}

      {showShare && <ShareModal counter={counter} onClose={() => setShowShare(false)} />}
      {showEmbed && <EmbedModal counter={counter} onClose={() => setShowEmbed(false)} />}
    </div>
  )
}

export default Counter
