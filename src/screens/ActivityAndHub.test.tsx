import { fireEvent, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { seedWithMayaAndPledge } from '@/test/demoState'
import { renderAt } from '@/test/renderAt'

const status = () => screen.getByRole('status', { name: 'Check-in result' })
const codeForm = () => screen.getByRole('form', { name: 'Check in by code' })

function typeCode(code: string) {
  fireEvent.change(within(codeForm()).getByLabelText('Drop-off code'), { target: { value: code } })
  fireEvent.click(within(codeForm()).getByRole('button', { name: 'Check in' }))
}

test('the hub desk checks in the demo drop-off and it matches Maya', () => {
  renderAt('/hub', seedWithMayaAndPledge())
  const select = screen.getByLabelText('Hub') as HTMLSelectElement
  expect(select.selectedOptions[0].textContent).toBe('Eastside Rec Center')

  const expected = screen.getByRole('region', { name: 'Expected drop-offs' })
  const rows = within(expected).getAllByRole('listitem')
  expect(rows).toHaveLength(3)
  const demo = rows.find(r => r.textContent?.includes('DR4Y'))!
  expect(demo.textContent).toContain('cleats')

  fireEvent.click(within(demo).getByRole('button', { name: /Check in/ }))
  expect(status().textContent).toBe('Checked in 4Y cleats. Matched to Maya: ready for pickup.')
  const ready = screen.getByRole('region', { name: 'Ready for pickup' })
  expect(within(ready).getByText('Maya')).toBeTruthy()
  expect(within(screen.getByRole('region', { name: 'Expected drop-offs' })).getAllByRole('listitem')).toHaveLength(2)
})

test('typed codes: forgiving input, unknown, already checked in, other hub', () => {
  renderAt('/hub', seedWithMayaAndPledge())
  typeCode('ZZZZ')
  expect(status().textContent).toBe('No drop-off with that code at this hub.')
  typeCode(' dr4y ')
  expect(status().textContent).toBe('Checked in 4Y cleats. Matched to Maya: ready for pickup.')
  typeCode('DR4Y')
  expect(status().textContent).toBe('That drop-off is already checked in.')
})

test('a code from another hub is not found there', () => {
  renderAt('/hub', seedWithMayaAndPledge())
  fireEvent.change(screen.getByLabelText('Hub'), { target: { value: 'lincoln' } })
  typeCode('DR4Y')
  expect(status().textContent).toBe('No drop-off with that code at this hub.')
})

test('an unmatched drop-off joins items ready', () => {
  renderAt('/hub', seedWithMayaAndPledge())
  typeCode('75TB')
  expect(status().textContent).toBe('Checked in Size 5 ball. Added to items ready.')
})

test('My activity: "It fits!", a thank-you, and the donor sees it', async () => {
  renderAt('/hub', seedWithMayaAndPledge())
  typeCode('DR4Y')
  fireEvent.click(screen.getByRole('link', { name: /My activity/ }))

  const asked = await screen.findByRole('region', { name: 'Gear I asked for' })
  expect(within(asked).getByText('Ready for pickup')).toBeTruthy()
  fireEvent.click(within(asked).getByRole('button', { name: 'It fits!' }))
  const group = within(asked).getByRole('group', { name: 'Choose a thank-you' })
  expect(within(group).getAllByRole('button')).toHaveLength(3)
  fireEvent.click(within(group).getByRole('button', { name: "Ready for Saturday's game!" }))
  expect(within(asked).getByText('Picked up: it fits!')).toBeTruthy()

  const gave = screen.getByRole('region', { name: 'Gear I gave' })
  expect(within(gave).getByText(`Maya's family says: "Ready for Saturday's game!"`)).toBeTruthy()
})

test('My activity is empty on a fresh demo', () => {
  renderAt('/activity')
  expect(screen.getByText('Nothing here yet. Ask for gear or give some.')).toBeTruthy()
})
