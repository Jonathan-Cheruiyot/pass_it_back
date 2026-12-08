import { act, renderHook } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { useStepper } from './useStepper'

const realMatchMedia = window.matchMedia
afterEach(() => {
  window.matchMedia = realMatchMedia
  vi.useRealTimers()
})

test('under reduced motion a double tap advances one step, not two', () => {
  vi.useFakeTimers()
  window.matchMedia = ((q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia
  const { result } = renderHook(() => useStepper(6))
  act(() => result.current.advanceSoon())
  act(() => result.current.advanceSoon())
  expect(result.current.step).toBe(1)
  act(() => vi.advanceTimersByTime(400))
  act(() => result.current.advanceSoon())
  expect(result.current.step).toBe(2)
})
