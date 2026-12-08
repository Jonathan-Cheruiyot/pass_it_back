import { Check, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface OptionTileProps {
  label: string
  description?: string
  icon?: LucideIcon
  selected?: boolean
  onSelect: () => void
}

/** A big tappable answer. Selected state is shown with a fill and a check, not color alone. */
export function OptionTile({ label, description, icon: Icon, selected, onSelect }: OptionTileProps) {
  return (
    <button
      type="button"
      aria-pressed={selected ?? false}
      onClick={onSelect}
      className={cn(
        'chamfer-md flex min-h-16 w-full items-center gap-4 px-4 py-3 text-left transition-[color,background-color,scale] active:duration-0',
        selected ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-tint-turf',
      )}
    >
      {Icon && <Icon aria-hidden="true" className="size-7 shrink-0" />}
      <span className="flex-1">
        <span className="block text-lg font-semibold">{label}</span>
        {description && <span className={cn('block text-sm', selected ? 'opacity-90' : 'text-muted-foreground')}>{description}</span>}
      </span>
      {selected && <Check aria-hidden="true" className="size-6 shrink-0 text-accent" />}
    </button>
  )
}
