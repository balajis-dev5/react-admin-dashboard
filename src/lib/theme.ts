import { useCallback, useSyncExternalStore } from 'react'

// Theme state lives on <html class="dark"> (set pre-paint by index.html).
// This store lets any component read/toggle it without a context provider.

const listeners = new Set<() => void>()

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function isDark(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function useTheme(): [boolean, () => void] {
  const dark = useSyncExternalStore(subscribe, isDark)
  const toggle = useCallback(() => {
    const next = !isDark()
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('rad-theme', next ? 'dark' : 'light')
    listeners.forEach((l) => l())
  }, [])
  return [dark, toggle]
}
