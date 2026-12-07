import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Where the gear is, in order. Done steps get a check, the current one is marked for screen readers. */
export function StatusTimeline({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="space-y-0">
      {steps.map((label, i) => {
        const done = i < current
        const now = i === current
        return (
          <li key={label} aria-current={now ? 'step' : undefined} className="relative flex items-center gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden="true" className={cn('absolute top-7 left-[13px] h-[calc(100%-1.75rem)] w-0.5', done ? 'bg-primary' : 'bg-border')} />
            )}
            <span
              aria-hidden="true"
              className={cn(
                'chamfer-sm flex size-7 shrink-0 items-center justify-center',
                done ? 'bg-primary text-accent' : now ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground',
              )}
            >
              {done ? <Check className="size-4" strokeWidth={3} /> : <span className="text-xs font-bold">{i + 1}</span>}
            </span>
            <span className={cn(now ? 'font-bold' : done ? 'font-medium' : 'text-muted-foreground')}>
              {label}
              {done && <span className="sr-only"> (done)</span>}
              {now && <span className="sr-only"> (now)</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
