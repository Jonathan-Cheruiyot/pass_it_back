import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SegmentedBar } from './SegmentedBar'

/** One question per step: back, "Step X of Y", the segmented bar, then the question itself. */
export function StepHeader({ title, step, total, onBack }: { title: string; step: number; total: number; onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  const first = useRef(true)
  // Move focus to the new question so keyboard and screen-reader users land on it (not on first load).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    heading.current?.focus()
  }, [title])

  return (
    <div className="mb-5 space-y-3">
      <div className="flex items-center gap-3">
        <button type="button" aria-label="Back" onClick={onBack} className="chamfer-sm flex size-11 shrink-0 items-center justify-center bg-card hover:bg-muted">
          <ArrowLeft aria-hidden="true" className="size-5" />
        </button>
        <p className="label-caps text-sm text-muted-foreground">Step {step} of {total}</p>
      </div>
      <SegmentedBar total={total} filled={step} />
      <h1 ref={heading} tabIndex={-1} className="font-display text-4xl leading-tight font-extrabold outline-none">
        {title}
      </h1>
    </div>
  )
}
