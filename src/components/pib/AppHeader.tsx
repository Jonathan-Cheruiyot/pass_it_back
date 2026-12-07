import { RotateCcw } from 'lucide-react'
import { Link } from 'react-router'
import { usePassItBack } from '@/store/StoreProvider'

export function AppHeader() {
  const { attention } = usePassItBack()
  return (
    <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
      <Link to="/" className="flex min-h-11 items-center gap-2 font-display text-lg font-bold text-primary">
        <RotateCcw aria-hidden="true" className="size-5" strokeWidth={2.5} />
        Pass It Back
      </Link>
      <Link to="/activity" className="relative flex min-h-11 items-center gap-2 rounded-md px-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline">
        My activity
        {attention && (
          <>
            <span aria-hidden="true" className="size-2.5 rounded-full bg-warning" />
            <span className="sr-only">(updates)</span>
          </>
        )}
      </Link>
    </header>
  )
}
