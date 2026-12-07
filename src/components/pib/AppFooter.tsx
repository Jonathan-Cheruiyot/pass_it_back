import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { usePassItBack } from '@/store/StoreProvider'

const footerLink = 'flex min-h-11 items-center px-2 text-sm font-semibold underline-offset-4 hover:underline'

export function AppFooter() {
  const { resetDemo } = usePassItBack()
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => setMessage(''), 3000)
    return () => clearTimeout(t)
  }, [message])

  return (
    <footer className="border-t border-border px-3 py-2">
      <nav aria-label="More" className="flex flex-wrap items-center justify-center gap-x-2">
        <Link to="/hub" className={footerLink}>For hubs</Link>
        <span aria-hidden="true" className="text-muted-foreground">·</span>
        <Link to="/about" className={footerLink}>About</Link>
        <span aria-hidden="true" className="text-muted-foreground">·</span>
        <button
          type="button"
          className={footerLink}
          onClick={() => {
            resetDemo()
            setMessage('Demo reset')
          }}
        >
          Reset demo
        </button>
      </nav>
      <p role="status" aria-live="polite" className="min-h-5 text-center text-sm text-success">
        {message}
      </p>
    </footer>
  )
}
