import { fireEvent, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { seedWithMaya } from '@/test/demoState'
import { renderAt } from '@/test/renderAt'

async function chooseUpToCondition(size: RegExp | string, condition: RegExp) {
  fireEvent.click(await screen.findByRole('button', { name: /^Soccer/ }))
  await screen.findByRole('heading', { name: 'What are you giving?' })
  fireEvent.click(screen.getByRole('button', { name: /^Cleats/ }))
  await screen.findByRole('heading', { name: 'What size?' })
  fireEvent.click(screen.getByRole('button', { name: size }))
  await screen.findByRole('heading', { name: 'What condition?' })
  fireEvent.click(screen.getByRole('button', { name: condition }))
}

test('a donor gives 4Y cleats, sees the demand, and gets a drop-off pass', async () => {
  renderAt('/give', seedWithMaya())
  fireEvent.click(await screen.findByRole('button', { name: /^Soccer/ }))
  fireEvent.click(await screen.findByRole('button', { name: /^Cleats/ }))
  const chip = await screen.findByRole('button', { name: '4Y, 4 kids waiting' })
  fireEvent.click(chip)
  fireEvent.click(await screen.findByRole('button', { name: /^Good/ }))

  expect(await screen.findByText('4 kids near you need size 4Y cleats')).toBeTruthy()
  for (const t of ['Matched by size', '3 of 3 fit', 'Size 4Y', 'Near you. Closest is Eastside Rec Center, 0.8 mi']) expect(screen.getByText(t)).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Pass it back →' }))
  await screen.findByRole('heading', { name: 'Where will you drop it off?' })
  const hubs = screen.getAllByRole('button', { name: /mi/ })
  expect(hubs[0].textContent).toContain('Eastside Rec Center')
  expect(within(hubs[0]).getByText('1 kid waiting here')).toBeTruthy()
  fireEvent.click(hubs[0])

  fireEvent.click(await screen.findByRole('button', { name: 'Get drop-off code' }))
  expect(await screen.findByRole('heading', { name: 'Thanks! Drop off at Eastside Rec Center.' })).toBeTruthy()
  expect(screen.getByText('Drop-off code')).toBeTruthy()
  expect(screen.getByText('Waiting for drop-off')).toBeTruthy()
})

test('when nobody is waiting, the reveal says so and offers to choose a hub', async () => {
  renderAt('/give')
  await chooseUpToCondition('12', /^Like new/)
  expect(await screen.findByText("No one's waiting for this size yet. We'll hold it at a hub for the next kid who needs it.")).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Choose a hub →' })).toBeTruthy()
  expect(screen.queryByText('Matched by size')).toBeNull()
})

test('one kid waiting reads in the singular', async () => {
  renderAt('/give')
  await chooseUpToCondition('5Y, 1 kid waiting', /^Good/)
  expect(await screen.findByText('1 kid near you needs size 5Y cleats')).toBeTruthy()
})

test('an unknown drop-off pass shows a friendly message', () => {
  renderAt('/donation/nope')
  expect(screen.getByText("We couldn't find that pass")).toBeTruthy()
})
