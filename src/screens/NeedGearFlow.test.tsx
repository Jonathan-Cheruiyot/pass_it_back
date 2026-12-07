import { fireEvent, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { readProbe, renderAt } from '@/test/renderAt'

async function walkToReview() {
  renderAt('/need')
  fireEvent.click(await screen.findByRole('button', { name: /^Soccer/ }))
  fireEvent.click(await screen.findByRole('button', { name: /^Cleats/ }))
  await screen.findByRole('heading', { name: 'What size?' })
  fireEvent.click(screen.getByRole('button', { name: '4Y' }))
  await screen.findByRole('heading', { name: 'What should we call them?' })
  fireEvent.change(screen.getByLabelText("Kid's nickname"), { target: { value: '  Maya ' } })
  fireEvent.click(screen.getByRole('button', { name: 'Next' }))
  await screen.findByRole('heading', { name: "Where's easiest to pick up?" })
  const hubs = screen.getAllByRole('button', { name: /mi/ })
  expect(hubs[0].textContent).toContain('Eastside Rec Center')
  expect(within(hubs[0]).getByText('Closest')).toBeTruthy()
  fireEvent.click(hubs[0])
  await screen.findByRole('button', { name: 'Ask for cleats' })
}

test('a family asks for 4Y soccer cleats and gets a pickup pass', async () => {
  await walkToReview()
  for (const t of ['Soccer', 'Cleats', '4Y', 'Maya', 'Eastside Rec Center']) expect(screen.getByText(t)).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Ask for cleats' }))
  expect(await screen.findByRole('heading', { name: "You're on the list, Maya!" })).toBeTruthy()
  expect(screen.getByText('Waiting for a match')).toBeTruthy()
  expect(screen.getByText('Pickup code')).toBeTruthy()
  expect(screen.getByText('410 Elm St')).toBeTruthy()
})

test('the first step shows progress', () => {
  renderAt('/need')
  expect(screen.getByRole('heading', { name: 'What sport?' })).toBeTruthy()
  expect(screen.getByText('Step 1 of 6')).toBeTruthy()
})

test('Back goes to the previous question', async () => {
  renderAt('/need')
  fireEvent.click(screen.getByRole('button', { name: /^Soccer/ }))
  fireEvent.click(await screen.findByRole('button', { name: /^Cleats/ }))
  await screen.findByRole('heading', { name: 'What size?' })
  fireEvent.click(screen.getByRole('button', { name: 'Back' }))
  expect(await screen.findByRole('heading', { name: 'What do they need?' })).toBeTruthy()
})

test('a blank nickname cannot continue', async () => {
  renderAt('/need')
  fireEvent.click(screen.getByRole('button', { name: /^Soccer/ }))
  fireEvent.click(await screen.findByRole('button', { name: /^Cleats/ }))
  fireEvent.click(await screen.findByRole('button', { name: '4Y' }))
  const input = await screen.findByLabelText("Kid's nickname")
  fireEvent.change(input, { target: { value: '   ' } })
  expect((screen.getByRole('button', { name: 'Next' }) as HTMLButtonElement).disabled).toBe(true)
})

test('a double tap on submit creates one request', async () => {
  await walkToReview()
  const submit = screen.getByRole('button', { name: 'Ask for cleats' })
  fireEvent.click(submit)
  fireEvent.click(submit)
  await screen.findByRole('heading', { name: "You're on the list, Maya!" })
  expect(readProbe(screen.getByTestId('probe')).requests).toBe(24)
})

test('an unknown pass shows a friendly message', () => {
  renderAt('/request/nope')
  expect(screen.getByText("We couldn't find that pass")).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Back to home' })).toBeTruthy()
})
