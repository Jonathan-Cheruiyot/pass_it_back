// Fixes for the screen-file items Evan's A11 review handed to Jon (WORKLOG, 19:00 entry).
import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { SEED } from '@/data/seed'
import { checkInDonation, createDonation, createRequest } from '@/store/logic'
import { T0, seedWithMayaAndPledge } from '@/test/demoState'
import { renderAt } from '@/test/renderAt'

const BALL = { sport: 'soccer' as const, itemId: 'soccer-ball', size: 'Size 5' }
const codeForm = () => screen.getByRole('form', { name: 'Check in by code' })
const codeInput = () => within(codeForm()).getByLabelText('Drop-off code') as HTMLInputElement
const status = () => screen.getByRole('status', { name: 'Check-in result' })

function submitCode(code: string) {
  fireEvent.change(codeInput(), { target: { value: code } })
  fireEvent.click(within(codeForm()).getByRole('button', { name: 'Check in' }))
}

test('the pickup pass says "Size 5" for a ball, never "size Size 5"', () => {
  const data = createRequest(structuredClone(SEED), { ...BALL, nickname: 'Leo', hubId: 'eastside' }, { id: 'req-ball', code: 'BX5Q', now: T0 }).data
  renderAt('/request/req-ball', data)
  expect(document.body.textContent).toContain('Soccer ball, Size 5')
  expect(document.body.textContent).not.toMatch(/size Size/)
})

test('the drop-off pass says "Size 5" for a ball and skips the laces note', () => {
  const data = createDonation(structuredClone(SEED), { ...BALL, condition: 'good', hubId: 'eastside' }, { id: 'don-ball', code: 'DB5Q', now: T0 }).data
  renderAt('/donation/don-ball', data)
  expect(document.body.textContent).toContain('Soccer ball, Size 5')
  expect(document.body.textContent).toContain('What to bring: clean gear.')
  expect(document.body.textContent).not.toContain('laces')
})

test('the drop-off pass for cleats still asks for laces tied together', () => {
  renderAt('/donation/don-demo', seedWithMayaAndPledge())
  expect(document.body.textContent).toContain('Soccer cleats, Size 4Y')
  expect(document.body.textContent).toContain('What to bring: clean gear, laces tied together.')
})

test('Home greets one waiting kid in the singular', () => {
  const one = structuredClone(SEED)
  one.requests = one.requests.slice(0, 1)
  renderAt('/', one)
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('1 kid near you needs gear.')
})

test('hub desk: a wrong code stays in the box and is announced again when repeated', async () => {
  renderAt('/hub', seedWithMayaAndPledge())
  submitCode('ZZZZ')
  expect(status().textContent).toBe('No drop-off with that code at this hub.')
  expect(codeInput().value).toBe('ZZZZ')

  fireEvent.click(within(codeForm()).getByRole('button', { name: 'Check in' }))
  expect(status().textContent).toBe('')
  await waitFor(() => expect(status().textContent).toBe('No drop-off with that code at this hub.'))

  submitCode('DR4Y')
  expect(status().textContent).toBe('Checked in 4Y cleats. Matched to Maya: ready for pickup.')
  expect(codeInput().value).toBe('')
})

test('hub desk: after a row is checked in, focus moves to the result line', async () => {
  renderAt('/hub', seedWithMayaAndPledge())
  const expected = screen.getByRole('region', { name: 'Expected drop-offs' })
  fireEvent.click(within(expected).getByRole('button', { name: 'Check in DR4Y' }))
  await waitFor(() => expect(document.activeElement).toBe(status()))
})

test('My activity: after a thank-you is sent, focus moves to that card\'s heading', async () => {
  const ready = checkInDonation(seedWithMayaAndPledge(), 'eastside', 'DR4Y').data
  renderAt('/activity', ready)
  fireEvent.click(screen.getByRole('button', { name: 'It fits!' }))
  fireEvent.click(screen.getByRole('button', { name: "Ready for Saturday's game!" }))
  await waitFor(() => expect(document.activeElement?.tagName).toBe('H3'))
  expect(screen.getByRole('region', { name: 'Gear I asked for' }).contains(document.activeElement)).toBe(true)
})
