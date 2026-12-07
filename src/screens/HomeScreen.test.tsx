import { fireEvent, screen, within } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import { seedWithMaya } from '@/test/demoState'
import { readProbe, renderAt } from '@/test/renderAt'

const realMatchMedia = window.matchMedia
afterEach(() => {
  window.matchMedia = realMatchMedia
})

test('Home greets with the live count, the scoreboard and the two choices', () => {
  renderAt('/')
  const h1 = screen.getByRole('heading', { level: 1 })
  expect(h1.textContent).toContain('23 kids')
  expect(h1.textContent).toContain('near you need gear.')

  const now = screen.getByRole('region', { name: 'Right now' })
  for (const t of ['23', 'Kids waiting', '41', 'Items ready']) expect(within(now).getByText(t)).toBeTruthy()

  const most = screen.getByRole('region', { name: 'Most needed right now' })
  const first = within(most).getAllByRole('listitem')[0]
  for (const t of ['Soccer cleats', '4Y', '3 kids']) expect(within(first).getByText(t)).toBeTruthy()

  expect(screen.getByRole('link', { name: /I need gear/ }).getAttribute('href')).toBe('/need')
  expect(screen.getByRole('link', { name: /I have gear to give/ }).getAttribute('href')).toBe('/give')
})

test('Reset demo restores the seed', () => {
  renderAt('/', seedWithMaya())
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('24 kids')
  fireEvent.click(screen.getByRole('button', { name: 'Reset demo' }))
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('23 kids')
  expect(readProbe(screen.getByTestId('probe')).requests).toBe(23)
  expect(screen.getByText('Demo reset')).toBeTruthy()
})

test('an unknown route shows Home', () => {
  renderAt('/nope')
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('near you need gear.')
})

test('the laptop layout has the side navigation, the count chip, the QR card and reset', () => {
  window.matchMedia = ((query: string) => ({
    matches: true, media: query, onchange: null,
    addListener: () => {}, removeListener: () => {}, addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia
  renderAt('/')
  const nav = screen.getByRole('navigation', { name: 'Main' })
  expect(within(nav).getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBe('page')
  const give = within(nav).getByRole('link', { name: /Give gear/ })
  expect(within(give).getByLabelText('23 kids waiting')).toBeTruthy()
  expect(screen.getByTitle('QR code to the live site')).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Reset demo' })).toBeTruthy()
})
