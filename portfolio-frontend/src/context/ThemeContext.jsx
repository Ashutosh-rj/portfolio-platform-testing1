import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const ThemeContext = createContext()

function resolveInitialTheme() {
  try {
    const saved = localStorage.getItem('portfolio-theme')
    if (saved === 'dark' || saved === 'light') return saved
  } catch (_) {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(resolveInitialTheme)

  const applyTheme = useCallback(t => {
    const root = document.documentElement
    root.setAttribute('data-theme', t)
    root.classList.toggle('dark',  t === 'dark')
    root.classList.toggle('light', t === 'light')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#0f0f0f' : '#ffffff')
    try { localStorage.setItem('portfolio-theme', t) } catch (_) {}
  }, [])

  useEffect(() => { applyTheme(theme) }, [theme, applyTheme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = e => {
      const saved = localStorage.getItem('portfolio-theme')
      if (!saved) setTheme(e.matches ? 'dark' : 'light')
    }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const toggle = useCallback(() => setTheme(t => t === 'dark' ? 'light' : 'dark'), [])
  const setExplicit = useCallback(t => { if (t === 'dark' || t === 'light') setTheme(t) }, [])

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggle, setExplicit }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
