import { Check, MapPin } from 'lucide-react'
import type { Hub } from '@/data/types'
import { cn } from '@/lib/utils'

/** A hub to choose: name, kind, distance and hours, plus badges like "Closest". */
export function HubCard({ hub, badges = [], selected, onSelect }: { hub: Hub; badges?: string[]; selected?: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={selected ?? false}
      onClick={onSelect}
      className={cn('chamfer-md flex w-full gap-3 px-4 py-3 text-left', selected ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-tint-turf')}
    >
      <MapPin aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
      <span className="flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-semibold">{hub.name}</span>
          {badges.map(b => (
            <span key={b} className={cn('chamfer-sm px-2 py-0.5 text-xs font-semibold', selected ? 'bg-accent text-accent-foreground' : 'bg-tint-volt text-foreground')}>
              {b}
            </span>
          ))}
        </span>
        <span className={cn('block text-sm', selected ? 'opacity-90' : 'text-muted-foreground')}>
          {hub.kind} · {hub.distanceMi} mi
        </span>
        <span className={cn('block text-sm', selected ? 'opacity-90' : 'text-muted-foreground')}>{hub.hours}</span>
      </span>
      {selected && <Check aria-hidden="true" className="size-6 shrink-0 text-accent" />}
    </button>
  )
}
