import { Gift, Home, Info, ListChecks, Search, Store, type LucideIcon } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { NavLink } from 'react-router'
import { LIVE_URL } from '@/lib/site'
import { useResetDemo } from '@/lib/useResetDemo'
import { cn } from '@/lib/utils'
import { usePassItBack } from '@/store/StoreProvider'
import { Wordmark } from './AppHeader'
import { ThemeToggle } from './ThemeToggle'

const LINKS: { to: string; label: string; icon: LucideIcon; end?: boolean }[] = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/need', label: 'Ask for gear', icon: Search },
  { to: '/give', label: 'Give gear', icon: Gift },
  { to: '/activity', label: 'My activity', icon: ListChecks },
  { to: '/hub', label: 'For hubs', icon: Store },
  { to: '/about', label: 'About', icon: Info },
]

/** Laptop layout: the Grant Helper sidebar, with a pitch card so showcase visitors can scan the live site. */
export function SideNav() {
  const { kidsWaiting, attention } = usePassItBack()
  const { reset, message } = useResetDemo()
  return (
    <nav aria-label="Main" className="sticky top-0 flex h-dvh w-64 shrink-0 flex-col gap-5 overflow-y-auto border-r border-border bg-card px-4 py-5">
      <Wordmark />
      <ul className="space-y-1">
        {LINKS.map(({ to, label, icon: Icon, end }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'chamfer-sm flex min-h-11 items-center gap-3 px-3 font-semibold',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted',
                )
              }
            >
              <Icon aria-hidden="true" className="size-5 shrink-0" />
              <span className="flex-1">{label}</span>
              {to === '/give' && (
                <span role="img" aria-label={`${kidsWaiting} ${kidsWaiting === 1 ? 'kid' : 'kids'} waiting`} className="chamfer-sm bg-accent px-2 py-0.5 font-display text-sm font-bold text-accent-foreground">
                  {kidsWaiting}
                </span>
              )}
              {to === '/activity' && attention && (
                <>
                  <span aria-hidden="true" className="size-2.5 rounded-full bg-warning" />
                  <span className="sr-only">(updates)</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="chamfer-md mt-auto space-y-3 bg-primary p-4 text-primary-foreground">
        <p className="font-display text-xl leading-tight font-bold">Every season, good cleats sit in closets while kids sit out.</p>
        <div className="light w-fit bg-card p-2">
          <QRCodeSVG value={LIVE_URL} size={112} title="QR code to the live site" fgColor="#063D27" />
        </div>
        <p className="label-caps text-sm text-accent">Scan to try it on your phone</p>
      </div>

      <div>
        <ThemeToggle className="mb-2 w-full border border-border" />
        <button type="button" onClick={reset} className="flex min-h-11 w-full items-center justify-center border border-border px-3 text-sm font-semibold hover:bg-muted">
          Reset demo
        </button>
        <p role="status" aria-live="polite" className="mt-1 min-h-5 text-center text-sm font-semibold text-success">{message}</p>
      </div>
    </nav>
  )
}
