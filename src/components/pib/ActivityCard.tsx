import { useId, type ReactNode } from 'react'
import type { StatusInfo } from '@/lib/labels'
import { StatusChip } from './StatusChip'

/** One request or gift: what it is, where it stands (icon + words), and what you can do next. */
export function ActivityCard({ title, subtitle, status, children }: { title: string; subtitle: string; status: StatusInfo; children?: ReactNode }) {
  const id = useId()
  return (
    <article aria-labelledby={id} className="chamfer-md space-y-3 bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          {/* tabIndex -1: the screen can move focus here when a button inside the card disappears. */}
          <h3 id={id} tabIndex={-1} className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <span aria-live="polite">
          <StatusChip {...status} />
        </span>
      </div>
      {children}
    </article>
  )
}
