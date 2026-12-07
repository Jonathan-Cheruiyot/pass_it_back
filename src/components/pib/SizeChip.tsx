import { cn } from '@/lib/utils'

/** A size button. When kids are waiting for it, a badge says how many. */
export function SizeChip({ size, selected, waiting = 0, onSelect }: { size: string; selected?: boolean; waiting?: number; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected ?? false}
      aria-label={waiting > 0 ? `${size}, ${waiting} ${waiting === 1 ? 'kid' : 'kids'} waiting` : undefined}
      onClick={onSelect}
      className={cn(
        'chamfer-sm flex min-h-14 flex-col items-center justify-center px-2 py-1.5',
        selected ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-tint-turf',
      )}
    >
      <span className="font-display text-2xl leading-none font-bold">{size}</span>
      {waiting > 0 && (
        <span className={cn('mt-1 px-1.5 text-xs font-semibold', selected ? 'bg-accent text-accent-foreground' : 'bg-tint-volt text-foreground')}>
          {waiting} waiting
        </span>
      )}
    </button>
  )
}
