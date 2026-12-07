import { cn } from '@/lib/utils'

/** Equal segments, the first `filled` in Pitch Green. With a label it's an image; without, decoration. */
export function SegmentedBar({ total, filled, label, className }: { total: number; filled: number; label?: string; className?: string }) {
  return (
    <div
      className={cn('flex gap-1', className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={cn('h-2 flex-1 -skew-x-12', i < filled ? 'bg-primary' : 'bg-primary/15')} />
      ))}
    </div>
  )
}
