import { useSyncExternalStore } from 'react'

// The theme lives on <html data-theme="…">. index.html sets it before first
// paint (saved choice, else the OS preference); this hook reads and changes it.
const STORAGE_KEY = 'theme'
const listeners = new Set()

const getTheme = () =>
  document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'

const subscribe = listener => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', theme === 'light' ? '#f4f6f9' : '#0B1120')
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage blocked (private mode…): the choice just won't persist.
  }
  listeners.forEach(listener => listener())
}

export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light')
  return { theme, toggleTheme }
}
