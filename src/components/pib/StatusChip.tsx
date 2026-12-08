import type { StatusInfo, Tone } from '@/lib/labels'
import { cn } from '@/lib/utils'

const TONES: Record<Tone, string> = {
  waiting: 'bg-warning-bg text-warning',
  progress: 'bg-tint-turf text-primary-deep-ink',
  done: 'bg-success-bg text-success',
}

/** A status is always an icon plus words, never color alone. */
export function StatusChip({ label, icon: Icon, tone, className }: StatusInfo & { className?: string }) {
  return (
    <span className={cn('chamfer-sm inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold', TONES[tone], className)}>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      {label}
    </span>
  )
}
