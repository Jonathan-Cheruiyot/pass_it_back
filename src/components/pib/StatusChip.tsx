import type { StatusInfo, Tone } from '@/lib/labels'
import { cn } from '@/lib/utils'

const TONES: Record<Tone, string> = {
  waiting: 'bg-warning-bg text-warning border-warning/30',
  progress: 'bg-accent text-accent-foreground border-primary/25',
  done: 'bg-success-bg text-success border-success/30',
}

/** A status is always an icon plus words, never color alone. */
export function StatusChip({ label, icon: Icon, tone, className }: StatusInfo & { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold', TONES[tone], className)}>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {label}
    </span>
  )
}
