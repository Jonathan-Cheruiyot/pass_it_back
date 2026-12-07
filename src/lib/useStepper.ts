import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './useIsDesktop'

/**
 * Step state for the ask and give flows. Single-choice steps advance about 150 ms after a tap,
 * so the selection is visible first (immediately under reduced motion).
 */
export function useStepper(total: number) {
  const [step, setStep] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const goTo = (i: number) => {
    clearTimeout(timer.current)
    setStep(Math.max(0, Math.min(total - 1, i)))
  }
  const advanceSoon = () => {
    clearTimeout(timer.current)
    if (prefersReducedMotion()) setStep(s => Math.min(total - 1, s + 1))
    else timer.current = setTimeout(() => setStep(s => Math.min(total - 1, s + 1)), 150)
  }
  return { step, goTo, next: () => goTo(step + 1), back: () => goTo(step - 1), advanceSoon }
}
