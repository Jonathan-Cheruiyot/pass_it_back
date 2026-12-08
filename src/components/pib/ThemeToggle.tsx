import { Moon } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

/** Same key as the inline script in index.html, which applies the saved choice before first paint. */
export const THEME_KEY = 'pass-it-back:theme'

/** Dark mode on/off. The `dark` class on <html> is the single source of truth; the choice is saved per browser. */
export function ThemeToggle({ compact, className }: { compact?: boolean; className?: string }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {
      // Storage blocked: the choice lasts until reload.
    }
    setDark(next)
  }
  return (
    <button
      type="button"
      aria-pressed={dark}
      onClick={toggle}
      className={cn('flex min-h-11 min-w-11 items-center justify-center gap-2 px-2 text-sm font-semibold hover:bg-muted', className)}
    >
      <Moon aria-hidden="true" className="size-5 shrink-0" />
      <span className={cn(compact && 'sr-only')}>Dark mode</span>
    </button>
  )
}
