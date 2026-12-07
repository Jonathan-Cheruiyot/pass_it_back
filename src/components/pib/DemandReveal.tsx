import { useEffect, useState } from 'react'
import { sizeLabel } from '@/data/catalog'
import { prefersReducedMotion } from '@/lib/useIsDesktop'
import { MatchChecklist } from './MatchChecklist'

interface DemandRevealProps {
  count: number
  size: string
  /** The item alone, e.g. "Cleats", for the sentence. */
  itemName: string
  /** The sport and item, e.g. "Soccer cleats", for the checklist. */
  fullName?: string
  initials: string[]
  closest?: { hubName: string; distanceMi: number }
  onContinue: () => void
}

function useCountUp(target: number): number {
  const reduce = prefersReducedMotion()
  const [shown, setShown] = useState(0)
  useEffect(() => {
    if (reduce) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 600)
      setShown(Math.round(target * (1 - (1 - t) ** 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, reduce])
  // Under reduced motion the number simply appears.
  return reduce ? target : shown
}

/** The big moment: how many kids nearby need exactly what the donor is holding. */
export function DemandReveal({ count, size, itemName, fullName, initials, closest, onContinue }: DemandRevealProps) {
  const shown = useCountUp(count)
  const item = itemName.toLowerCase()
  const phrase = size.startsWith('Size ') ? size.toLowerCase() : `size ${size}`
  const sentence = count === 1 ? `1 kid near you needs ${phrase} ${item}` : `${count} kids near you need ${phrase} ${item}`

  return (
    <div className="space-y-4">
      {count > 0 ? (
        <>
          <section className="chamfer-lg relative overflow-hidden bg-primary px-5 py-7 text-center text-primary-foreground">
            <p className="sr-only">{sentence}</p>
            <div aria-hidden="true">
              <p className="font-display text-[7.5rem] leading-none font-extrabold text-accent tabular-nums">{shown}</p>
              <p className="label-caps mt-1 text-lg">{count === 1 ? 'Kid near you needs' : 'Kids near you need'}</p>
              <p className="font-display text-3xl font-bold">{sizeLabel(size)} {item}</p>
              <div className="mt-4 flex justify-center gap-2">
                {initials.slice(0, 4).map((ch, i) => (
                  <span key={i} className="chamfer-sm flex size-11 items-center justify-center bg-accent font-display text-xl font-extrabold text-accent-foreground">
                    {ch}
                  </span>
                ))}
                {count > 4 && <span className="flex size-11 items-center justify-center font-display text-xl font-bold">+{count - 4}</span>}
              </div>
            </div>
          </section>
          <MatchChecklist
            items={[
              fullName ?? itemName,
              sizeLabel(size),
              ...(closest ? [`Near you. Closest is ${closest.hubName}, ${closest.distanceMi} mi`] : []),
            ]}
          />
        </>
      ) : (
        <section className="chamfer-lg bg-card p-6">
          <p className="text-lg">No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it.</p>
        </section>
      )}
      <button
        type="button"
        onClick={onContinue}
        className="chamfer-sm flex min-h-14 w-full items-center justify-center gap-2 bg-accent px-5 font-display text-2xl font-extrabold uppercase tracking-wide text-accent-foreground hover:brightness-95"
      >
        {count > 0 ? 'Pass it back →' : 'Choose a hub →'}
      </button>
    </div>
  )
}
