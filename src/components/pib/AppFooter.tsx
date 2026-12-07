import { Link } from 'react-router'
import { useResetDemo } from '@/lib/useResetDemo'

const footerLink = 'flex min-h-11 items-center px-2 text-sm font-semibold underline-offset-4 hover:underline'

/** Phone layout: the hub desk, About, and the demo reset. */
export function AppFooter() {
  const { reset, message } = useResetDemo()
  return (
    <footer className="border-t border-border bg-card px-3 py-2">
      <nav aria-label="More" className="flex flex-wrap items-center justify-center gap-x-2">
        <Link to="/hub" className={footerLink}>For hubs</Link>
        <span aria-hidden="true" className="text-muted-foreground">·</span>
        <Link to="/about" className={footerLink}>About</Link>
        <span aria-hidden="true" className="text-muted-foreground">·</span>
        <button type="button" className={footerLink} onClick={reset}>Reset demo</button>
      </nav>
      <p role="status" aria-live="polite" className="min-h-5 text-center text-sm font-semibold text-success">{message}</p>
    </footer>
  )
}
