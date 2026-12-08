import { RotateCcw } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'
import { usePassItBack } from '@/store/StoreProvider'
import { ThemeToggle } from './ThemeToggle'

/** Phone layout: wordmark home, plus "My activity" with a dot when something needs attention. */
export function AppHeader() {
  const { attention } = usePassItBack()
  return (
    <header className="flex items-center gap-2 border-b border-border bg-card px-4 py-2">
      <Wordmark className="text-xl" />
      <Link to="/activity" className="ml-auto flex min-h-11 whitespace-nowrap items-center gap-2 px-2 text-sm font-semibold underline-offset-4 hover:underline">
        My activity
        {attention && (
          <>
            <span aria-hidden="true" className="size-2.5 rounded-full bg-warning" />
            <span className="sr-only">(updates)</span>
          </>
        )}
      </Link>
      <ThemeToggle compact />
    </header>
  )
}

/** The logo link home; the sidebar reuses it. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('flex min-h-11 items-center gap-2 font-display text-2xl font-extrabold uppercase tracking-wide text-primary-ink', className)}>
      <span aria-hidden="true" className="chamfer-sm flex size-8 items-center justify-center bg-primary text-accent">
        <RotateCcw className="size-5" strokeWidth={2.75} />
      </span>
      {/* On the smallest phones (320 px) the header also holds My activity and the dark-mode switch. */}
      <span className="max-[359px]:sr-only">Pass It Back</span>
    </Link>
  )
}
