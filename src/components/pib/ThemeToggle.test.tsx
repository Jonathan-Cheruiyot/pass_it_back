import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { THEME_KEY, ThemeToggle } from './ThemeToggle'

afterEach(() => document.documentElement.classList.remove('dark'))

test('dark mode toggles the class on <html> and remembers the choice', () => {
  render(<ThemeToggle />)
  const button = screen.getByRole('button', { name: 'Dark mode' })
  expect(button.getAttribute('aria-pressed')).toBe('false')

  fireEvent.click(button)
  expect(document.documentElement.classList.contains('dark')).toBe(true)
  expect(button.getAttribute('aria-pressed')).toBe('true')
  expect(localStorage.getItem(THEME_KEY)).toBe('dark')

  fireEvent.click(button)
  expect(document.documentElement.classList.contains('dark')).toBe(false)
  expect(localStorage.getItem(THEME_KEY)).toBe('light')
})

test('starts pressed when the page loaded in dark mode', () => {
  document.documentElement.classList.add('dark')
  render(<ThemeToggle compact />)
  expect(screen.getByRole('button', { name: 'Dark mode' }).getAttribute('aria-pressed')).toBe('true')
})
