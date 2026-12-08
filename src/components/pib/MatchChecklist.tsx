import { Check } from 'lucide-react'
import { SegmentedBar } from './SegmentedBar'

/** The Grant Helper "Fits N of N" pattern: why these kids are a match, as a checklist. */
export function MatchChecklist({ items }: { items: string[] }) {
  const n = items.length
  return (
    <section aria-labelledby="match-heading" className="chamfer-lg space-y-3 bg-tint-volt p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="match-heading" className="font-display text-2xl font-bold uppercase">Matched by size</h2>
        <p className="label-caps text-sm">{`${n} of ${n} fit`}</p>
      </div>
      <SegmentedBar total={n} filled={n} />
      <ul className="space-y-2">
        {items.map(item => (
          <li key={item} className="flex items-start gap-2">
            <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary-ink" strokeWidth={3} />
            <span>
              <strong className="font-semibold">Fits:</strong> <span>{item}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
