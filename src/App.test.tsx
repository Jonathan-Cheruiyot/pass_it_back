import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders the app with its wordmark', () => {
  render(<App />)
  expect(screen.getByRole('link', { name: 'Pass It Back' })).toBeTruthy()
})
