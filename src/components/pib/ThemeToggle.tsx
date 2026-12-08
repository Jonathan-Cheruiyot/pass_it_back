import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from '@/lib/useIsDesktop'
import { cn } from '@/lib/utils'

/** Same key as the inline script in index.html, which applies the theme before first paint. */
export const THEME_KEY = 'pass-it-back:theme'
const SYSTEM_DARK = '(prefers-color-scheme: dark)'

function savedTheme(): string | null {
  try {
    return localStorage.getItem(THEME_KEY)
  } catch {
    return null
  }
}

/**
 * Dark mode, as an iOS-style switch: sun on the left when off, moon on the right when on.
 * The `dark` class on <html> is the single source of truth. By default it follows the device
 * setting, live; a tap saves an override, and tapping back to the device setting drops it.
 */
export function ThemeToggle({ compact, className }: { compact?: boolean; className?: string }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const apply = (next: boolean) => {
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
  }

  useEffect(() => {
    const mql = window.matchMedia(SYSTEM_DARK)
    const onChange = () => {
      if (savedTheme()) return
      document.documentElement.classList.toggle('dark', mql.matches)
      setDark(mql.matches)
    }
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !dark
    const flip = () => flushSync(() => apply(next))
    // Crossfade the page rather than jump from light to dark at once (Apple HIG: avoid abrupt brightness
    // changes). Native View Transitions; browsers without it, and reduced motion, switch instantly.
    if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(flip)
    else flip()
    try {
      if (next === window.matchMedia(SYSTEM_DARK).matches) localStorage.removeItem(THEME_KEY)
      else localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {
      // Storage blocked: the choice lasts until reload.
    }
  }

  const Icon = dark ? Moon : Sun
  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      onClick={toggle}
      className={cn('group flex min-h-11 items-center gap-3 text-sm font-semibold', className)}
    >
      <span className={cn('flex-1 text-left', compact && 'sr-only')}>Dark mode</span>
      <span aria-hidden="true" className={cn('relative h-8 w-[52px] shrink-0 rounded-full transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]', dark ? 'bg-primary' : 'bg-muted-foreground/35')}>
        {/* The thumb stays white in both themes, like the iOS switch; `light` keeps its icon green.
            Pressing stretches it toward the far side, as iOS does, so the tap registers before the slide. */}
        <span
          className={cn(
            'light absolute top-0.5 left-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-card text-primary-ink shadow-[0_1px_3px_rgba(0,0,0,0.3)]',
            'transition-[transform,width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-active:w-[34px]',
            dark && 'translate-x-5 group-active:translate-x-[14px]',
          )}
        >
          <Icon className="size-4" strokeWidth={2.5} />
        </span>
      </span>
    </button>
  )
}
