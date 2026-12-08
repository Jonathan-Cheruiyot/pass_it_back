import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { THEME_KEY, ThemeToggle } from './ThemeToggle'

/** A device color setting the test can flip, firing `change` like a real MediaQueryList. */
function fakeSystem(dark: boolean) {
  const listeners = new Set<() => void>()
  const mql = {
    get matches() { return dark },
    addEventListener: (_: string, fn: () => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: () => void) => listeners.delete(fn),
  }
  vi.spyOn(window, 'matchMedia').mockReturnValue(mql as unknown as MediaQueryList)
  return (next: boolean) => {
    dark = next
    act(() => listeners.forEach(fn => fn()))
  }
}

const isDark = () => document.documentElement.classList.contains('dark')
const button = () => screen.getByRole('switch', { name: 'Dark mode' })
const icon = () => button().querySelector('svg')!.getAttribute('class')
const thumb = () => button().querySelector('svg')!.parentElement!.className

afterEach(() => {
  document.documentElement.classList.remove('dark')
  vi.restoreAllMocks()
})

test('follows the device setting live until the visitor picks, with a sun in light and a moon in dark', () => {
  const setSystem = fakeSystem(false)
  render(<ThemeToggle />)
  expect(button().getAttribute('aria-checked')).toBe('false')
  expect(icon()).toContain('lucide-sun')
  expect(thumb()).not.toContain('translate-x-5') // thumb on the left

  setSystem(true)
  expect(isDark()).toBe(true)
  expect(button().getAttribute('aria-checked')).toBe('true')
  expect(icon()).toContain('lucide-moon')
  expect(thumb()).toContain('translate-x-5') // thumb slid right
  expect(localStorage.getItem(THEME_KEY)).toBeNull()
})

test('a tap overrides the device; tapping back to match it follows the device again', () => {
  const setSystem = fakeSystem(false)
  render(<ThemeToggle />)

  fireEvent.click(button())
  expect(isDark()).toBe(true)
  expect(localStorage.getItem(THEME_KEY)).toBe('dark')
  setSystem(false) // the saved choice wins over a device change
  expect(isDark()).toBe(true)

  fireEvent.click(button())
  expect(isDark()).toBe(false)
  expect(localStorage.getItem(THEME_KEY)).toBeNull()
  setSystem(true)
  expect(isDark()).toBe(true)
})

test('starts pressed when the page loaded in dark mode', () => {
  fakeSystem(true)
  document.documentElement.classList.add('dark')
  render(<ThemeToggle compact />)
  expect(button().getAttribute('aria-checked')).toBe('true')
})
