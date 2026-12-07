import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderAt } from '@/test/renderAt'

test('About explains why, how, what is demo, and who made it, with a real source', () => {
  renderAt('/about')
  for (const h of ['Why this matters', 'How it works', "What's real and what's demo", 'Who made this']) {
    expect(screen.getByRole('heading', { name: h })).toBeTruthy()
  }
  const links = screen.getAllByRole('link') as HTMLAnchorElement[]
  expect(links.some(a => a.href.includes('projectplay.org'))).toBe(true)
})
