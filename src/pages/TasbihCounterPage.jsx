import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'
import { DHIKR_PRESETS, DHIKR_CATEGORIES, TASBIH_TARGETS } from '../data/dhikrPresets'
import { playClickSound, playTargetChime, triggerVibration } from '../utils/sound'
import { fireConfetti } from '../utils/confetti'
import { useWakeLock } from '../hooks/useWakeLock'
import { useI18n } from '../i18n/I18nContext'
import { trackEvent } from '../utils/analytics'

const STORAGE_KEY = 'tasbih_counter_state_v1'
const FATIMAH_SEQUENCE = [
  { id: 'subhanallah', target: 33 },
  { id: 'alhamdulillah', target: 33 },
  { id: 'allahuakbar', target: 34 },
]

function TasbihInner() {
  const { t, lang } = useI18n()
  const [dhikrs, setDhikrs] = useState(DHIKR_PRESETS)
  const [selectedId, setSelectedId] = useState(DHIKR_PRESETS[0].id)
  const [favoriteIds, setFavoriteIds] = useState(['subhanallah', 'alhamdulillah', 'allahuakbar', 'astaghfirullah', 'durood', 'la-ilaha-illallah'])
  const [countsById, setCountsById] = useState({})
  const [roundsById, setRoundsById] = useState({})
  const [lifetimeById, setLifetimeById] = useState({})
  const [target, setTarget] = useState(33)
  const [viewMode, setViewMode] = useState('ring') // 'ring' | 'beads'
  const [fatimahMode, setFatimahMode] = useState(false)
  const [fatimahStep, setFatimahStep] = useState(0)
  const [soundOn, setSoundOn] = useState(true)
  const [vibrateOn, setVibrateOn] = useState(true)
  const [roundFlash, setRoundFlash] = useState(false)
  const [lastCompletedUndo, setLastCompletedUndo] = useState(null)

  // Searchable 54+ Dhikr Library Modal
  const [showLibrary, setShowLibrary] = useState(false)
  const [libraryQuery, setLibraryQuery] = useState('')
  const [libraryCategory, setLibraryCategory] = useState('all')

  const [showCustomModal, setShowCustomModal] = useState(false)
  const [customTranslit, setCustomTranslit] = useState('')
  const [customArabic, setCustomArabic] = useState('')
  const [customUrdu, setCustomUrdu] = useState('')
  const [hydrated, setHydrated] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef(null)

  const wakeLock = useWakeLock()

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (saved) {
        if (Array.isArray(saved.customDhikrs) && saved.customDhikrs.length > 0) {
          setDhikrs([...DHIKR_PRESETS, ...saved.customDhikrs])
        }
        if (Array.isArray(saved.favoriteIds) && saved.favoriteIds.length > 0) {
          setFavoriteIds(saved.favoriteIds)
        }
        if (saved.selectedId) setSelectedId(saved.selectedId)
        if (saved.countsById) setCountsById(saved.countsById)
        if (saved.roundsById) setRoundsById(saved.roundsById)
        if (saved.lifetimeById) setLifetimeById(saved.lifetimeById)
        if (typeof saved.target === 'number') setTarget(saved.target)
        if (saved.viewMode) setViewMode(saved.viewMode)
        if (typeof saved.soundOn === 'boolean') setSoundOn(saved.soundOn)
        if (typeof saved.vibrateOn === 'boolean') setVibrateOn(saved.vibrateOn)
      }
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      const customDhikrs = dhikrs.filter((d) => !DHIKR_PRESETS.some((p) => p.id === d.id))
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          customDhikrs,
          favoriteIds,
          selectedId,
          countsById,
          roundsById,
          lifetimeById,
          target,
          viewMode,
          soundOn,
          vibrateOn,
        })
      )
    } catch {
      // ignore
    }
  }, [hydrated, dhikrs, favoriteIds, selectedId, countsById, roundsById, lifetimeById, target, viewMode, soundOn, vibrateOn])

  const activeDhikr = dhikrs.find((d) => d.id === selectedId) || dhikrs[0]
  const currentCount = countsById[activeDhikr.id] || 0
  const completedRounds = roundsById[activeDhikr.id] || 0
  const lifetimeCount = lifetimeById[activeDhikr.id] || 0
  const totalAllDhikr = Object.values(lifetimeById).reduce((sum, n) => sum + (Number(n) || 0), 0)
  const isActiveFavorited = favoriteIds.includes(activeDhikr.id)

  // Quick-access top bar shows favorites + active dhikr + top presets so bar stays fast & scrollable
  const quickBarDhikrs = useMemo(() => {
    const ordered = []
    const seen = new Set()
    const pushItem = (d) => {
      if (d && !seen.has(d.id)) {
        seen.add(d.id)
        ordered.push(d)
      }
    }
    pushItem(activeDhikr)
    favoriteIds.forEach((fid) => pushItem(dhikrs.find((d) => d.id === fid)))
    dhikrs.slice(0, 12).forEach(pushItem)
    return ordered
  }, [dhikrs, favoriteIds, activeDhikr])

  const filteredLibraryDhikrs = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase()
    return dhikrs.filter((d) => {
      if (libraryCategory === 'favorites' && !favoriteIds.includes(d.id)) return false
      if (libraryCategory !== 'all' && libraryCategory !== 'favorites' && (d.category || 'essential') !== libraryCategory) {
        return false
      }
      if (!q) return true
      return (
        (d.transliteration || '').toLowerCase().includes(q) ||
        (d.english || '').toLowerCase().includes(q) ||
        (d.arabic || '').includes(libraryQuery.trim()) ||
        (d.urdu || '').includes(libraryQuery.trim())
      )
    })
  }, [dhikrs, favoriteIds, libraryCategory, libraryQuery])

  const toggleFavorite = (id) => {
    setFavoriteIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]))
  }

  const handleSelectDhikr = (dhikr) => {
    setFatimahMode(false)
    setLastCompletedUndo(null)
    setSelectedId(dhikr.id)
    if (dhikr.defaultTarget) setTarget(dhikr.defaultTarget)
    setShowLibrary(false)
  }

  const toggleFatimahSequence = () => {
    if (!fatimahMode) {
      const hasProgress =
        (countsById.subhanallah || 0) > 0 ||
        (countsById.alhamdulillah || 0) > 0 ||
        (countsById.allahuakbar || 0) > 0
      if (hasProgress && !window.confirm('Start Tasbih-e-Fatimah (33-33-34) from 0? Current round counts for those 3 dhikrs will reset.')) {
        return
      }
      setFatimahMode(true)
      setFatimahStep(0)
      setLastCompletedUndo(null)
      setSelectedId(FATIMAH_SEQUENCE[0].id)
      setTarget(FATIMAH_SEQUENCE[0].target)
      setCountsById((prev) => ({ ...prev, subhanallah: 0, alhamdulillah: 0, allahuakbar: 0 }))
    } else {
      setFatimahMode(false)
    }
  }

  const handleTap = useCallback(() => {
    const id = activeDhikr.id
    const prevCount = countsById[id] || 0
    const nextCount = prevCount + 1

    setLifetimeById((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
    trackEvent('count', { tool: 'tasbih', dhikr: id })

    if (target > 0 && nextCount >= target) {
      setLastCompletedUndo({
        dhikrId: id,
        prevCount,
        prevTarget: target,
        wasFatimah: fatimahMode,
        prevFatimahStep: fatimahStep,
      })
      setCountsById((prev) => ({ ...prev, [id]: 0 }))
      setRoundsById((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
      setRoundFlash(true)
      if (soundOn) playTargetChime()
      if (vibrateOn) triggerVibration([45, 70, 90])

      if (fatimahMode) {
        if (fatimahStep < FATIMAH_SEQUENCE.length - 1) {
          const nextStepIdx = fatimahStep + 1
          setFatimahStep(nextStepIdx)
          setSelectedId(FATIMAH_SEQUENCE[nextStepIdx].id)
          setTarget(FATIMAH_SEQUENCE[nextStepIdx].target)
        } else {
          fireConfetti({ particleCount: 75 })
          setFatimahStep(0)
          setSelectedId(FATIMAH_SEQUENCE[0].id)
          setTarget(FATIMAH_SEQUENCE[0].target)
        }
      } else {
        fireConfetti({ particleCount: 45 })
      }

      setTimeout(() => setRoundFlash(false), 1200)
    } else {
      setLastCompletedUndo(null)
      setCountsById((prev) => ({ ...prev, [id]: nextCount }))
      if (soundOn) playClickSound('up', 'wood')
      if (vibrateOn) triggerVibration(14)
    }
  }, [activeDhikr.id, countsById, target, soundOn, vibrateOn, fatimahMode, fatimahStep])

  const handleUndo = useCallback(() => {
    const id = activeDhikr.id
    const prevCount = countsById[id] || 0
    if (prevCount > 0) {
      setLastCompletedUndo(null)
      setCountsById((prev) => ({ ...prev, [id]: prevCount - 1 }))
      setLifetimeById((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) - 1) }))
      if (soundOn) playClickSound('down', 'wood')
      return
    }
    // Allow undoing a just-completed round (fixes accidental double-tap at 33/33)
    if (lastCompletedUndo) {
      const { dhikrId, prevCount: restoredCount, prevTarget, wasFatimah, prevFatimahStep } = lastCompletedUndo
      setLastCompletedUndo(null)
      if (wasFatimah) {
        setFatimahMode(true)
        setFatimahStep(prevFatimahStep)
      }
      setSelectedId(dhikrId)
      setTarget(prevTarget)
      setCountsById((prev) => ({ ...prev, [dhikrId]: restoredCount }))
      setRoundsById((prev) => ({ ...prev, [dhikrId]: Math.max(0, (prev[dhikrId] || 0) - 1) }))
      setLifetimeById((prev) => ({ ...prev, [dhikrId]: Math.max(0, (prev[dhikrId] || 0) - 1) }))
      if (soundOn) playClickSound('down', 'wood')
    }
  }, [activeDhikr.id, countsById, lastCompletedUndo, soundOn])

  const handleResetRound = () => {
    if (currentCount > 0 && !window.confirm(`Reset current round (${currentCount}) back to 0?`)) return
    setLastCompletedUndo(null)
    setCountsById((prev) => ({ ...prev, [activeDhikr.id]: 0 }))
    if (soundOn) playClickSound('reset')
  }

  const downloadTasbihCard = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 960
    canvas.height = 540
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#ecfdf5'
    ctx.fillRect(0, 0, 960, 540)

    ctx.fillStyle = '#ffffff'
    ctx.strokeStyle = '#a7f3d0'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(40, 40, 880, 460, 28)
    ctx.fill()
    ctx.stroke()

    ctx.fillStyle = '#059669'
    ctx.beginPath()
    ctx.roundRect(40, 40, 880, 10, [28, 28, 0, 0])
    ctx.fill()

    ctx.fillStyle = '#047857'
    ctx.font = '700 20px Inter, system-ui, sans-serif'
    ctx.fillText('DIGITAL TASBIH · NUMBER-COUNTER.COM', 84, 106)

    ctx.fillStyle = '#064e3b'
    ctx.font = '700 44px "Noto Naskh Arabic", serif'
    ctx.fillText(String(activeDhikr.arabic || activeDhikr.transliteration).slice(0, 46), 84, 190)

    ctx.fillStyle = '#059669'
    ctx.font = '700 24px Inter, system-ui, sans-serif'
    ctx.fillText(String(activeDhikr.transliteration).slice(0, 54), 84, 240)

    ctx.fillStyle = '#0f172a'
    ctx.font = '800 92px Inter, system-ui, sans-serif'
    ctx.fillText(`${lifetimeCount.toLocaleString()}`, 84, 366)

    ctx.fillStyle = '#475569'
    ctx.font = '600 21px Inter, system-ui, sans-serif'
    ctx.fillText(`Lifetime Count  ·  Completed Rounds: ${completedRounds}  ·  All Dhikr Total: ${totalAllDhikr.toLocaleString()}`, 84, 424)

    ctx.fillStyle = '#94a3b8'
    ctx.font = '500 17px Inter, system-ui, sans-serif'
    ctx.fillText('https://www.number-counter.com/tasbih-counter', 84, 466)

    const a = document.createElement('a')
    a.download = `tasbih-${activeDhikr.id}-${lifetimeCount}.png`
    a.href = canvas.toDataURL('image/png')
    a.click()
  }

  const handleAddCustom = (e) => {
    e.preventDefault()
    if (!customTranslit.trim() && !customArabic.trim()) return
    const newDhikr = {
      id: `custom-${Date.now()}`,
      category: 'essential',
      transliteration: customTranslit.trim() || customArabic.trim(),
      arabic: customArabic.trim() || customTranslit.trim(),
      urdu: customUrdu.trim() || '',
      english: customTranslit.trim(),
      defaultTarget: target || 33,
      accentColor: '#059669',
    }
    setDhikrs((prev) => [...prev, newDhikr])
    setFavoriteIds((prev) => [newDhikr.id, ...prev])
    setSelectedId(newDhikr.id)
    setCustomTranslit('')
    setCustomArabic('')
    setCustomUrdu('')
    setShowCustomModal(false)
  }

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen()
      } else if (document.fullscreenElement) {
        await document.exitFullscreen()
      } else {
        setIsFullscreen((v) => !v)
      }
    } catch {
      setIsFullscreen((v) => !v)
    }
  }

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    return () => document.removeEventListener('fullscreenchange', onFs)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setShowLibrary(false)
        setShowCustomModal(false)
        return
      }
      if (showCustomModal || showLibrary || ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return
      if (e.key === 'Enter' && ['BUTTON', 'A'].includes(e.target?.tagName)) return
      if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'Enter') {
        e.preventDefault()
        handleTap()
      } else if (e.key === 'ArrowDown' || e.key === 'Backspace' || e.key.toLowerCase() === 'u') {
        e.preventDefault()
        handleUndo()
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showCustomModal, showLibrary, handleTap, handleUndo])

  const progress = target > 0 ? Math.min(1, currentCount / target) : 0
  const ringRadius = 108
  const ringCircumference = 2 * Math.PI * ringRadius
  const ringOffset = ringCircumference * (1 - progress)
  const beadCount = 11

  const allTasbihLabel =
    lang === 'ur'
      ? `تمام تسبیحات (${dhikrs.length})`
      : lang === 'ar'
      ? `كل الأذكار (${dhikrs.length})`
      : `All Tasbihs (${dhikrs.length})`

  return (
    <div
      ref={containerRef}
      className={`rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm transition-all ${
        roundFlash ? 'ring-2 ring-emerald-500 animate-target-flash' : ''
      } ${isFullscreen ? 'fixed inset-0 z-50 rounded-none p-6 flex flex-col justify-between overflow-y-auto' : 'p-4 sm:p-6 space-y-5'}`}
    >
      {/* Quick Dhikr Strip + 54+ Library Button + Guided Mode */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setShowLibrary(true)}
          className="h-10 px-3.5 rounded-xl text-xs font-bold border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/25 shrink-0 inline-flex items-center gap-1.5 transition-colors"
        >
          <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h10" />
          </svg>
          <span>{allTasbihLabel}</span>
        </button>

        <button
          type="button"
          onClick={toggleFatimahSequence}
          className={`h-10 px-3.5 rounded-xl text-xs font-semibold border shrink-0 transition-all ${
            fatimahMode
              ? 'bg-amber-600 border-amber-600 text-white shadow-sm'
              : 'bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100'
          }`}
          title="Auto-advances SubhanAllah (33) → Alhamdulillah (33) → Allahu Akbar (34)"
        >
          ✦ {t('tasbihFatimah')} {fatimahMode ? `(${fatimahStep + 1}/3)` : ''}
        </button>

        {quickBarDhikrs.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => handleSelectDhikr(d)}
            className={`h-10 px-3.5 rounded-xl text-xs sm:text-sm font-semibold border shrink-0 max-w-[200px] truncate transition-all ${
              d.id === activeDhikr.id
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-zinc-800'
            }`}
          >
            {lang === 'ar' || lang === 'ur' ? (
              <span className="font-arabic text-base">{d.arabic}</span>
            ) : (
              <span>{d.transliteration}</span>
            )}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setShowCustomModal(true)}
          className="h-10 px-3.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-zinc-900 hover:bg-emerald-50 dark:hover:bg-zinc-800 border border-dashed border-emerald-400 text-emerald-700 dark:text-emerald-400 shrink-0 transition-colors"
        >
          {t('tasbihCustom')}
        </button>
      </div>

      {/* Top Stats & Mode Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30">
            <span className="text-emerald-700 dark:text-emerald-300 font-medium">{t('tasbihRounds')}: </span>
            <strong className="text-emerald-950 dark:text-emerald-200 tabular-nums">{completedRounds}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#F8FAFC] dark:bg-zinc-900 border border-[#E2E8F0] dark:border-zinc-800">
            <span className="text-slate-500 dark:text-zinc-400 font-medium">{t('tasbihLifetime')}: </span>
            <strong className="text-slate-900 dark:text-zinc-100 tabular-nums">{lifetimeCount.toLocaleString()}</strong>
          </div>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <div className="flex bg-slate-100 dark:bg-zinc-900 p-0.5 rounded-lg border border-[#E2E8F0] dark:border-zinc-800 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('ring')}
              className={`h-8 px-3 rounded-md font-semibold transition-all ${
                viewMode === 'ring' ? 'bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 shadow-sm' : 'text-slate-600 dark:text-zinc-400'
              }`}
            >
              {t('tasbihRing')}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('beads')}
              className={`h-8 px-3 rounded-md font-semibold transition-all ${
                viewMode === 'beads' ? 'bg-white dark:bg-zinc-800 text-emerald-700 dark:text-emerald-300 shadow-sm' : 'text-slate-600 dark:text-zinc-400'
              }`}
            >
              {t('tasbihBeads')}
            </button>
          </div>

          <button
            type="button"
            onClick={() => toggleFavorite(activeDhikr.id)}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center text-sm transition-colors ${
              isActiveFavorited
                ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-500'
                : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-400 hover:text-amber-500'
            }`}
            title={isActiveFavorited ? 'Remove from Favorites' : 'Pin to Favorites'}
            aria-label="Toggle favorite dhikr"
          >
            {isActiveFavorited ? '★' : '☆'}
          </button>

          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 flex items-center justify-center"
            title={t('sound')}
            aria-label={t('sound')}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>

          <button
            type="button"
            onClick={() => setVibrateOn((v) => !v)}
            className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
              vibrateOn
                ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-300 dark:border-emerald-500/40 text-emerald-700 dark:text-emerald-300'
                : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-400'
            }`}
            title={t('vibration')}
            aria-label={t('vibration')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2zM3 9v6m18-6v6" />
            </svg>
          </button>

          {wakeLock.supported && (
            <button
              type="button"
              onClick={wakeLock.toggle}
              className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                wakeLock.active
                  ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 text-amber-700 dark:text-amber-300'
                  : 'bg-white dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300'
              }`}
              title={t('wakeLock')}
              aria-label={t('wakeLock')}
            >
              ☀
            </button>
          )}

          <button
            type="button"
            onClick={downloadTasbihCard}
            className="h-9 px-2.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            title="Download Tasbih Progress PNG Card"
          >
            ↓ PNG
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            className="w-9 h-9 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 flex items-center justify-center text-slate-700 dark:text-zinc-200"
            title={t('fullscreen')}
            aria-label={t('fullscreen')}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>
        </div>
      </div>

      {/* Arabic, Transliteration & Urdu/English Banner */}
      <div className="text-center space-y-1.5 max-w-2xl mx-auto">
        <div className="font-arabic text-2xl sm:text-4xl font-bold text-emerald-900 dark:text-emerald-300 leading-relaxed" dir="rtl">
          {activeDhikr.arabic}
        </div>
        <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
          {activeDhikr.transliteration}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm">
          {activeDhikr.urdu && (
            <span className="font-arabic text-slate-600 dark:text-zinc-300 text-sm sm:text-base" dir="rtl">
              {activeDhikr.urdu}
            </span>
          )}
          {activeDhikr.english && lang === 'en' && (
            <span className="text-slate-500 dark:text-zinc-400">· {activeDhikr.english}</span>
          )}
        </div>
      </div>

      {/* Interactive Tap Zone (Ring or Beads View) */}
      <div className="flex flex-col items-center justify-center py-1">
        {viewMode === 'ring' ? (
          <button
            type="button"
            onClick={handleTap}
            className="relative w-60 h-60 sm:w-72 sm:h-72 rounded-full flex items-center justify-center select-none cursor-pointer active:scale-95 transition-transform touch-manipulation focus:outline-none focus:ring-4 focus:ring-emerald-500/25 shadow-md"
            aria-label={t('tasbihTap')}
          >
            <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240">
              <circle
                cx="120"
                cy="120"
                r={ringRadius}
                fill="none"
                className="stroke-emerald-100 dark:stroke-zinc-800"
                strokeWidth="12"
              />
              {target > 0 && (
                <circle
                  cx="120"
                  cy="120"
                  r={ringRadius}
                  fill="none"
                  stroke="#059669"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-200"
                />
              )}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl sm:text-7xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">
                {currentCount}
              </span>
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
                {target > 0 ? `/ ${target}` : t('tasbihUnlimited')}
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-zinc-400 mt-2">
                {roundFlash ? `✓ ${t('tasbihRoundDone')}` : t('tasbihTap')}
              </span>
            </div>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleTap}
            className="w-full max-w-md py-8 px-4 rounded-2xl bg-[#F8FAFC] dark:bg-zinc-900/70 border-2 border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-400 active:scale-[0.99] transition-all flex flex-col items-center gap-6 cursor-pointer select-none touch-manipulation"
            aria-label={t('tasbihTap')}
          >
            <div className="relative w-full flex items-center justify-center gap-2 overflow-hidden py-3">
              <div className="absolute inset-x-4 h-0.5 bg-emerald-300 dark:bg-emerald-700 top-1/2 -translate-y-1/2" />
              {Array.from({ length: beadCount }).map((_, idx) => {
                const center = Math.floor(beadCount / 2)
                const dist = Math.abs(idx - center)
                const isActiveBead = idx === center
                const shifted = (currentCount + idx) % 2 === 0
                return (
                  <span
                    key={idx}
                    className={`relative z-10 rounded-full transition-all duration-150 shadow-sm ${
                      isActiveBead
                        ? 'w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 ring-4 ring-emerald-200 dark:ring-emerald-900 scale-110'
                        : dist <= 2
                        ? `w-8 h-8 ${shifted ? 'bg-emerald-500' : 'bg-teal-600'}`
                        : `w-5 h-5 ${shifted ? 'bg-emerald-300 dark:bg-emerald-700' : 'bg-teal-400 dark:bg-teal-800'}`
                    }`}
                  />
                )
              })}
            </div>

            <div className="text-center">
              <div className="text-6xl font-extrabold text-slate-900 dark:text-zinc-50 tabular-nums">{currentCount}</div>
              <div className="text-sm font-medium text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
                {target > 0 ? `/ ${target}` : t('tasbihUnlimited')} · {roundFlash ? `✓ ${t('tasbihRoundDone')}` : t('tasbihTap')}
              </div>
            </div>
          </button>
        )}
      </div>

      {/* Target Pills & Bottom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-slate-500 dark:text-zinc-400 me-1">{t('target')}:</span>
          {TASBIH_TARGETS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setFatimahMode(false)
                setTarget(val)
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                target === val
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                  : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
              }`}
            >
              {val === 0 ? t('tasbihUnlimited') : val}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={currentCount === 0 && !lastCompletedUndo}
            className="h-9 px-3.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xs font-semibold text-slate-700 dark:text-zinc-200 disabled:opacity-35"
          >
            ↶ {t('undo')}
          </button>
          <button
            type="button"
            onClick={handleResetRound}
            className="h-9 px-3.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-[#E2E8F0] dark:border-zinc-800 hover:border-rose-200 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:text-rose-600"
          >
            {t('reset')}
          </button>
        </div>
      </div>

      <div className="text-center text-xs text-slate-500 dark:text-zinc-400 tabular-nums">
        {t('tasbihAllTotal')}: <strong className="text-emerald-700 dark:text-emerald-400">{totalAllDhikr.toLocaleString()}</strong> ·{' '}
        <button
          type="button"
          onClick={() => setShowLibrary(true)}
          className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
        >
          {t('tasbihBrowseAll')} ({dhikrs.length}) →
        </button>
      </div>

      {/* Searchable 54+ Dhikr Library Modal */}
      {showLibrary && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLibrary(false)
          }}
        >
          <div className="w-full max-w-3xl max-h-[86vh] rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden">
            {/* Header & Search */}
            <div className="p-4 sm:p-5 border-b border-[#E2E8F0] dark:border-zinc-800 space-y-3 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-zinc-50">
                    {allTasbihLabel}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">
                    {t('tasbihLibrarySub')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLibrary(false)}
                  className="w-9 h-9 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-500 dark:text-zinc-400 flex items-center justify-center"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <input
                type="text"
                autoFocus
                value={libraryQuery}
                onChange={(e) => setLibraryQuery(e.target.value)}
                placeholder={t('tasbihSearchPlaceholder')}
                className="w-full h-10 px-3.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-sm text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />

              {/* Category Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                {DHIKR_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setLibraryCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border shrink-0 transition-colors ${
                      libraryCategory === cat.id
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-[#F8FAFC] dark:bg-zinc-900 border-[#E2E8F0] dark:border-zinc-800 text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {lang === 'ur' ? cat.ur : lang === 'ar' ? cat.ar : cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Grid of Dhikr Cards */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5">
              {filteredLibraryDhikrs.length === 0 ? (
                <div className="text-center py-12 text-sm text-slate-500 dark:text-zinc-400">
                  No matching Tasbih found. Try another keyword or add a custom dhikr.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredLibraryDhikrs.map((d) => {
                    const isSelected = d.id === activeDhikr.id
                    const isFav = favoriteIds.includes(d.id)
                    const life = lifetimeById[d.id] || 0
                    return (
                      <div
                        key={d.id}
                        onClick={() => handleSelectDhikr(d)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSelectDhikr(d)
                        }}
                        className={`p-4 rounded-xl border text-start cursor-pointer transition-all flex flex-col justify-between gap-2 ${
                          isSelected
                            ? 'bg-emerald-50/80 dark:bg-emerald-500/15 border-emerald-400 dark:border-emerald-500/50 ring-1 ring-emerald-200 dark:ring-emerald-500/20'
                            : 'bg-[#F8FAFC] dark:bg-zinc-900/70 hover:bg-white dark:hover:bg-zinc-800/80 border-[#E2E8F0] dark:border-zinc-800 hover:border-emerald-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-arabic text-xl font-bold text-emerald-950 dark:text-emerald-300 leading-relaxed flex-1" dir="rtl">
                            {d.arabic}
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleFavorite(d.id)
                            }}
                            className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 text-sm transition-colors ${
                              isFav ? 'text-amber-500 bg-amber-50 dark:bg-amber-500/15' : 'text-slate-400 hover:text-amber-500'
                            }`}
                            title={isFav ? 'Remove favorite' : 'Add to favorites'}
                            aria-label="Toggle favorite"
                          >
                            {isFav ? '★' : '☆'}
                          </button>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-zinc-100">
                            {d.transliteration}
                          </div>
                          {d.urdu && (
                            <div className="font-arabic text-xs text-slate-600 dark:text-zinc-300 mt-0.5" dir="rtl">
                              {d.urdu}
                            </div>
                          )}
                          {d.english && (
                            <div className="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 line-clamp-2">
                              {d.english}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-1.5 border-t border-slate-200/70 dark:border-zinc-800 text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums">
                          <span>Target: <strong className="text-emerald-700 dark:text-emerald-400">{d.defaultTarget}</strong></span>
                          {life > 0 && <span>Lifetime: <strong>{life.toLocaleString()}</strong></span>}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Custom Dhikr Modal */}
      {showCustomModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCustomModal(false)
          }}
        >
          <form
            onSubmit={handleAddCustom}
            className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 p-6 space-y-4 shadow-2xl"
          >
            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50">{t('tasbihAddCustomTitle')}</h2>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">Title / Transliteration</label>
              <input
                type="text"
                required
                value={customTranslit}
                onChange={(e) => setCustomTranslit(e.target.value)}
                placeholder="e.g., SubhanAllahi wa bihamdihi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">Arabic Text (Optional)</label>
              <input
                type="text"
                dir="rtl"
                value={customArabic}
                onChange={(e) => setCustomArabic(e.target.value)}
                placeholder="سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-base font-arabic focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-zinc-400 mb-1">Urdu / English Meaning (Optional)</label>
              <input
                type="text"
                value={customUrdu}
                onChange={(e) => setCustomUrdu(e.target.value)}
                placeholder="Optional meaning"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="h-10 px-4 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-sm font-medium"
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
              >
                {t('tasbihAddBtn')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default function TasbihCounterPage({ routeId = 'tasbih-counter' }) {
  const route = ROUTE_BY_ID[routeId] || ROUTE_BY_ID['tasbih-counter']
  return (
    <ToolPageLayout route={route}>
      <TasbihInner />
    </ToolPageLayout>
  )
}
