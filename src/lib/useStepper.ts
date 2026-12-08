import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from './useIsDesktop'

/** Taps this soon after a step change are a double tap, not an answer to the new question. */
const DOUBLE_TAP_MS = 300

/**
 * Step state for the ask and give flows. Single-choice steps advance about 150 ms after a tap,
 * so the selection is visible first (immediately under reduced motion).
 */
export function useStepper(total: number) {
  const [step, setStepState] = useState(0)
  // Which way the last move went, so the new step can slide in from that side.
  const [backward, setBackward] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const lastChange = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const setStep = (update: (s: number) => number) => {
    lastChange.current = Date.now()
    setStepState(update)
  }
  const goTo = (i: number) => {
    clearTimeout(timer.current)
    setBackward(i < step)
    setStep(() => Math.max(0, Math.min(total - 1, i)))
  }
  const advanceSoon = () => {
    clearTimeout(timer.current)
    setBackward(false)
    if (prefersReducedMotion()) {
      // No delay to absorb a double tap here, so ignore a second tap that lands on the next step.
      if (Date.now() - lastChange.current < DOUBLE_TAP_MS) return
      setStep(s => Math.min(total - 1, s + 1))
    } else {
      timer.current = setTimeout(() => setStep(s => Math.min(total - 1, s + 1)), 150)
    }
  }
  return { step, backward, goTo, next: () => goTo(step + 1), back: () => goTo(step - 1), advanceSoon }
}
