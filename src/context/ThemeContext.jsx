import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'nc_color_mode'

const ThemeContext = createContext({
  isDark: false,
  toggleDark: () => {},
  setDark: () => {},
})

export function ThemeProvider({ children }) {
  // Deterministic SSR initial state; hydrates user's saved preference on client mount
  const [isDark, setIsDark] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'dark') {
        setIsDark(true)
      } else if (saved === 'light') {
        setIsDark(false)
      }
    } catch {
      // ignore storage access issues
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined' || !hydrated) return
    const root = document.documentElement
    root.classList.toggle('dark', isDark)

    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#09090b' : '#f8fafc')
    }

    try {
      localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light')
    } catch {
      // ignore storage access issues
    }
  }, [isDark, hydrated])

  const toggleDark = useCallback(() => setIsDark((prev) => !prev), [])
  const setDark = useCallback((val) => setIsDark(Boolean(val)), [])

  return (
    <ThemeContext.Provider value={{ isDark, toggleDark, setDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
