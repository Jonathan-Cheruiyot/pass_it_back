import { render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { DemoErrorBoundary } from './DemoErrorBoundary'

function Boom(): never {
  throw new Error('bad saved data')
}

test('a render crash shows a way out instead of a white screen', () => {
  const quiet = vi.spyOn(console, 'error').mockImplementation(() => {})
  render(<DemoErrorBoundary><Boom /></DemoErrorBoundary>)
  expect(screen.getByRole('heading', { name: 'Something went wrong' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Reset demo' })).toBeTruthy()
  quiet.mockRestore()
})
