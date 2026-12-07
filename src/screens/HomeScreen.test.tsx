import { fireEvent, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { seedWithMaya } from '@/test/demoState'
import { readProbe, renderAt } from '@/test/renderAt'

test('Home shows the name, the live counts and the two choices', () => {
  renderAt('/')
  expect(screen.getByRole('heading', { name: 'Pass It Back' })).toBeTruthy()
  expect(screen.getByText('23')).toBeTruthy(); expect(screen.getByText('kids waiting')).toBeTruthy()
  expect(screen.getByText('41')).toBeTruthy(); expect(screen.getByText('items ready')).toBeTruthy()
  expect(screen.getByRole('link', { name: /I need gear/ })).toBeTruthy()
  expect(screen.getByRole('link', { name: /I have gear to give/ })).toBeTruthy()
})

test('"I need gear" starts the ask flow', async () => {
  renderAt('/')
  fireEvent.click(screen.getByRole('link', { name: /I need gear/ }))
  expect(await screen.findByRole('heading', { name: 'What sport?' })).toBeTruthy()
})

test('Reset demo restores the seed', () => {
  renderAt('/', seedWithMaya())
  expect(screen.getByText('24')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Reset demo' }))
  expect(screen.getByText('23')).toBeTruthy()
  expect(readProbe(screen.getByTestId('probe')).requests).toBe(23)
  expect(screen.getByText('Demo reset')).toBeTruthy()
})

test('an unknown route shows Home', () => {
  renderAt('/nope')
  expect(screen.getByRole('heading', { name: 'Pass It Back' })).toBeTruthy()
})
