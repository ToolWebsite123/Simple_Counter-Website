import { useState, useEffect, useRef } from 'react'

function Counter({ counter, onValueChange, onSettingsChange, onHistoryAction, onShowHistory }) {
    const [showSettings, setShowSettings] = useState(false)
    const [settings, setSettings] = useState(counter.settings || {
        limitsEnabled: false,
        minValue: 0,
        maxValue: 100,
        accentColor: '#6366f1',
        backgroundColor: '#111827'
    })
    const [valueAnimation, setValueAnimation] = useState('')
    const prevValueRef = useRef(counter.value)

    // Update settings when counter prop changes (from external source)
    useEffect(() => {
        if (counter.settings) {
            setSettings(counter.settings)
        }
    }, [counter.settings])

    // Animate counter value change
    useEffect(() => {
        if (prevValueRef.current !== counter.value) {
            const diff = counter.value - prevValueRef.current
            if (diff > 0) {
                setValueAnimation('animate-pulse-scale-up')
            } else if (diff < 0) {
                setValueAnimation('animate-pulse-scale-down')
            }
            prevValueRef.current = counter.value

            // Reset animation after it completes
            const timer = setTimeout(() => {
                setValueAnimation('')
            }, 300)
            return () => clearTimeout(timer)
        }
    }, [counter.value])

    // Prevent body scroll when settings panel is open
    useEffect(() => {
        if (showSettings) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [showSettings])

    // Keyboard support
    useEffect(() => {
        const handleKeyPress = (event) => {
            // Don't handle keys when settings panel is open or when typing in inputs
            if (showSettings || event.target.tagName === 'INPUT') {
                return
            }

            // Spacebar increases counter
            if (event.code === 'Space') {
                event.preventDefault() // Prevent page scroll
                handleIncrement()
            }
            // Minus key decreases counter
            if (event.key === '-' || event.key === '_') {
                event.preventDefault()
                handleDecrement()
            }
        }

        window.addEventListener('keydown', handleKeyPress)

        // Cleanup event listener on unmount
        return () => {
            window.removeEventListener('keydown', handleKeyPress)
        }
    }, [showSettings, settings.limitsEnabled, settings.minValue, settings.maxValue, counter.value])

    const handleIncrement = () => {
        const newValue = counter.value + 1
        if (settings.limitsEnabled && newValue > settings.maxValue) {
            return // Don't exceed max
        }
        if (onHistoryAction) {
            onHistoryAction('increment', counter.value, newValue)
        }
        onValueChange(newValue)
    }

    const handleDecrement = () => {
        const newValue = counter.value - 1
        if (settings.limitsEnabled && newValue < settings.minValue) {
            return // Don't go below min
        }
        if (onHistoryAction) {
            onHistoryAction('decrement', counter.value, newValue)
        }
        onValueChange(newValue)
    }

    const reset = () => {
        const confirmed = window.confirm('Are you sure you want to reset this counter to 0?')
        if (confirmed) {
            if (onHistoryAction) {
                onHistoryAction('reset', counter.value, 0)
            }
            onValueChange(0)
        }
    }

    const handleSettingsChange = (key, value) => {
        const newSettings = {
            ...settings,
            [key]: value
        }
        setSettings(newSettings)
        // Immediately save to parent
        onSettingsChange(newSettings)
    }

    const accentColorStyle = {
        color: settings.accentColor,
        borderColor: settings.accentColor
    }

    const backgroundColorStyle = {
        backgroundColor: settings.backgroundColor || '#111827'
    }

    // Check if background is light (white or very light colors)
    const isLightBackground = () => {
        const bg = settings.backgroundColor || '#111827'
        try {
            // Convert hex to RGB
            let hex = bg.replace('#', '')
            // Handle 3-character hex codes
            if (hex.length === 3) {
                hex = hex.split('').map(char => char + char).join('')
            }
            if (hex.length !== 6) return false

            const r = parseInt(hex.substr(0, 2), 16)
            const g = parseInt(hex.substr(2, 2), 16)
            const b = parseInt(hex.substr(4, 2), 16)
            // Calculate luminance
            const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
            return luminance > 0.5
        } catch (e) {
            return false
        }
    }

    const buttonStyle = isLightBackground()
        ? 'bg-black/10 hover:bg-black/20 active:bg-black/30 text-black border-black/20 hover:border-black/30'
        : 'bg-white/5 hover:bg-white/10 active:bg-white/15 text-white border-white/10 hover:border-white/20'

    return (
        <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative" style={backgroundColorStyle}>
            {/* Counter Name */}
            <div className={`absolute top-4 sm:top-6 left-1/2 transform -translate-x-1/2 text-sm sm:text-base font-light tracking-wide z-10 ${isLightBackground() ? 'text-gray-700' : 'text-gray-300'}`}>
                {counter.name}
            </div>

            {/* History Button */}
            {onShowHistory && (
                <div className="absolute top-4 sm:top-6 right-16 sm:right-20 group z-10">
                    <button
                        onClick={onShowHistory}
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl backdrop-blur-sm transition-all duration-200 border flex items-center justify-center touch-manipulation ${isLightBackground() ? 'bg-black/10 hover:bg-black/20 active:bg-black/30 text-gray-700 hover:text-black border-black/20 hover:border-black/30' : 'bg-white/5 hover:bg-white/10 active:bg-white/15 text-gray-300 hover:text-white border-white/10 hover:border-white/20'}`}
                        aria-label="History"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Settings Button */}
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 group z-10">
                <button
                    onClick={() => setShowSettings(!showSettings)}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl backdrop-blur-sm transition-all duration-200 border flex items-center justify-center touch-manipulation ${isLightBackground() ? 'bg-black/10 hover:bg-black/20 active:bg-black/30 text-gray-700 hover:text-black border-black/20 hover:border-black/30' : 'bg-white/5 hover:bg-white/10 active:bg-white/15 text-gray-300 hover:text-white border-white/10 hover:border-white/20'}`}
                    aria-label="Settings"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </button>
            </div>

            {/* Settings Panel */}
            {showSettings && (
                <div
                    className="fixed inset-0 bg-black flex items-center justify-center z-50 p-4 sm:p-6 overscroll-contain"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) {
                            setShowSettings(false)
                        }
                    }}
                >
                    <div className="bg-black/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto overscroll-contain shadow-[0_0_40px_rgba(255,255,255,0.05)]">
                        {/* Header */}
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">Settings</h2>
                            <button
                                onClick={() => setShowSettings(false)}
                                className="text-gray-500 hover:text-white active:text-white transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-white/5"
                                aria-label="Close"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-4">
                            {/* Set Count Input Card */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 sm:p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <label className="text-white text-sm sm:text-base font-light">Set count =</label>
                                </div>
                                <input
                                    type="number"
                                    value={counter.value}
                                    onChange={(e) => {
                                        const newValue = parseInt(e.target.value) || 0
                                        onValueChange(newValue)
                                    }}
                                    className="w-full px-4 py-3 bg-white text-gray-900 rounded-xl text-center text-lg sm:text-xl font-light border border-white/20 focus:outline-none focus:border-white/40 focus:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all min-h-[44px]"
                                />
                            </div>

                            {/* Limits Toggle and Maximum Input Card */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 sm:p-6">
                                {/* Limits Toggle */}
                                <label className="flex items-center justify-between mb-4 cursor-pointer" htmlFor="limits-toggle">
                                    <div className="text-white text-sm sm:text-base font-light">
                                        Limits <span className={!settings.limitsEnabled ? 'underline' : ''}>Off</span> / <span className={settings.limitsEnabled ? 'underline' : ''}>On</span>
                                    </div>
                                    <div className="relative">
                                        <input
                                            id="limits-toggle"
                                            type="checkbox"
                                            checked={settings.limitsEnabled}
                                            onChange={(e) => {
                                                e.stopPropagation()
                                                handleSettingsChange('limitsEnabled', e.target.checked)
                                            }}
                                            className="sr-only"
                                        />
                                        <div className={`w-14 h-8 rounded-full transition-all duration-300 ease-in-out pointer-events-none ${settings.limitsEnabled ? 'bg-indigo-600' : 'bg-white/10'}`}>
                                            <div className={`w-7 h-7 bg-white rounded-full transition-all duration-300 ease-in-out shadow-lg ${settings.limitsEnabled ? 'translate-x-6' : 'translate-x-0.5'} mt-0.5`}></div>
                                        </div>
                                    </div>
                                </label>

                                {/* Minimum Input */}
                                <div className={`transition-opacity duration-300 mb-4 ${settings.limitsEnabled ? 'opacity-100' : 'opacity-40'}`}>
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-white text-sm sm:text-base font-light">Minimum =</label>
                                    </div>
                                    <input
                                        type="number"
                                        value={settings.minValue}
                                        onChange={(e) => handleSettingsChange('minValue', parseInt(e.target.value) || 0)}
                                        disabled={!settings.limitsEnabled}
                                        className="w-full px-4 py-3 bg-white text-gray-900 rounded-xl text-center text-lg sm:text-xl font-light border border-white/20 focus:outline-none focus:border-white/40 focus:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                </div>

                                {/* Maximum Input */}
                                <div className={`transition-opacity duration-300 ${settings.limitsEnabled ? 'opacity-100' : 'opacity-40'}`}>
                                    <div className="flex items-center justify-between mb-4">
                                        <label className="text-white text-sm sm:text-base font-light">Maximum =</label>
                                    </div>
                                    <input
                                        type="number"
                                        value={settings.maxValue}
                                        onChange={(e) => handleSettingsChange('maxValue', parseInt(e.target.value) || 100)}
                                        disabled={!settings.limitsEnabled}
                                        className="w-full px-4 py-3 bg-white text-gray-900 rounded-xl text-center text-lg sm:text-xl font-light border border-white/20 focus:outline-none focus:border-white/40 focus:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
                                    />
                                </div>
                            </div>

                            {/* Accent Color Card */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 sm:p-6">
                                <label className="block text-white text-sm sm:text-base font-light mb-4">Accent Color</label>
                                <div className="grid grid-cols-4 gap-2 mb-4">
                                    {['#000000', '#ffffff', '#ec4899', '#8b5cf6', '#a855f7', '#3b82f6', '#06b6d4', '#14b8a6', '#6b7280', '#ef4444', '#f59e0b', '#10b981'].map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => handleSettingsChange('accentColor', color)}
                                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 transition-all duration-300 touch-manipulation relative ${settings.accentColor === color
                                                ? 'border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] ring-2 ring-white/30'
                                                : 'border-white/20 hover:border-white/40 hover:scale-[1.02]'
                                                }`}
                                            style={{ backgroundColor: color }}
                                            aria-label={`Select accent color ${color}`}
                                        >
                                            {settings.accentColor === color && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <svg className="w-5 h-5 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <input
                                    type="color"
                                    value={settings.accentColor}
                                    onChange={(e) => handleSettingsChange('accentColor', e.target.value)}
                                    className="w-full h-12 rounded-xl cursor-pointer bg-white/5 border border-white/10 touch-manipulation"
                                />
                            </div>

                            {/* Background Color Card */}
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-5 sm:p-6">
                                <label className="block text-white text-sm sm:text-base font-light mb-4">Background Color</label>
                                <div className="grid grid-cols-4 gap-2 mb-4">
                                    {['#000000', '#ffffff', '#ec4899', '#8b5cf6', '#a855f7', '#3b82f6', '#06b6d4', '#14b8a6', '#6b7280', '#ef4444', '#f59e0b', '#10b981'].map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => handleSettingsChange('backgroundColor', color)}
                                            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 transition-all duration-300 touch-manipulation relative ${settings.backgroundColor === color
                                                ? 'border-white scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)] ring-2 ring-white/30'
                                                : 'border-white/20 hover:border-white/40 hover:scale-[1.02]'
                                                }`}
                                            style={{ backgroundColor: color }}
                                            aria-label={`Select background color ${color}`}
                                        >
                                            {settings.backgroundColor === color && (
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <svg className="w-5 h-5 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <input
                                    type="color"
                                    value={settings.backgroundColor || '#000000'}
                                    onChange={(e) => handleSettingsChange('backgroundColor', e.target.value)}
                                    className="w-full h-12 rounded-xl cursor-pointer bg-white/5 border border-white/10 touch-manipulation"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="text-center w-full px-4 pt-8">
                {/* Large number display */}
                <div className="mb-8 sm:mb-12">
                    <div
                        className={`text-8xl sm:text-9xl md:text-[12rem] lg:text-[14rem] font-bold mb-3 tracking-tighter leading-none transition-transform duration-300 ${valueAnimation}`}
                        style={accentColorStyle}
                    >
                        {counter.value}
                    </div>

                    {/* Difference from limit */}
                    {settings.limitsEnabled && (
                        <div className={`text-2xl sm:text-3xl md:text-4xl font-light mb-2 ${isLightBackground() ? 'text-gray-600' : 'text-white/50'}`}>
                            {counter.value >= settings.maxValue
                                ? `-${counter.value - settings.maxValue}`
                                : counter.value <= settings.minValue
                                    ? `${counter.value - settings.minValue}`
                                    : ''}
                        </div>
                    )}

                    {/* Limit Reached Message */}
                    {settings.limitsEnabled && (
                        <div className={`text-xs sm:text-sm md:text-base font-light uppercase tracking-wider ${isLightBackground() ? 'text-gray-600' : 'text-gray-500'}`}>
                            {(counter.value >= settings.maxValue || counter.value <= settings.minValue) && 'Limit Reached'}
                        </div>
                    )}
                </div>

                {/* Buttons */}
                <div className="flex flex-col gap-5 sm:gap-6 items-center">
                    <div className="flex gap-6 sm:gap-8 justify-center items-center">
                        <button
                            onClick={handleDecrement}
                            disabled={settings.limitsEnabled && counter.value <= settings.minValue}
                            className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full backdrop-blur-sm text-3xl sm:text-4xl font-light transition-all duration-200 border active:scale-95 hover:scale-105 flex items-center justify-center shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 touch-manipulation ${buttonStyle}`}
                            aria-label="Decrement"
                            title={settings.limitsEnabled && counter.value <= settings.minValue ? `Minimum limit reached (${settings.minValue})` : 'Decrement'}
                        >
                            −
                        </button>

                        <button
                            onClick={handleIncrement}
                            disabled={settings.limitsEnabled && counter.value >= settings.maxValue}
                            className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full backdrop-blur-sm text-3xl sm:text-4xl font-light transition-all duration-200 border active:scale-95 hover:scale-105 flex items-center justify-center shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 touch-manipulation ${buttonStyle}`}
                            aria-label="Increment"
                            title={settings.limitsEnabled && counter.value >= settings.maxValue ? `Maximum limit reached (${settings.maxValue})` : 'Increment'}
                        >
                            +
                        </button>
                    </div>

                    <button
                        onClick={reset}
                        className={`px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl backdrop-blur-sm text-sm sm:text-base font-light transition-all duration-200 border active:scale-95 hover:scale-105 shadow-md hover:shadow-lg touch-manipulation min-h-[44px] ${buttonStyle}`}
                        aria-label="Reset"
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Counter
