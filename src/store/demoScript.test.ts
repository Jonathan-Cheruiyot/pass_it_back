// Replays the 2-minute showcase demo (spec §5.7). If this fails, fix the seed or the logic, never these numbers.
import { expect, test } from 'vitest'
import { HUBS } from '@/data/hubs'
import { SEED } from '@/data/seed'
import { CLEATS_4Y, DEMO_DROP, MAYA, T0 } from '@/test/demoState'
import { checkInDonation, confirmFit, createDonation, createRequest, demandFor, hubsForDonation, itemsReadyCount, kidsWaitingCount } from './logic'

test('the 2-minute showcase demo adds up', () => {
  let d = structuredClone(SEED)
  expect(kidsWaitingCount(d)).toBe(23); expect(itemsReadyCount(d)).toBe(41)

  const asked = createRequest(d, { ...CLEATS_4Y, nickname: '  Maya ', hubId: 'eastside' }, { ...MAYA, now: T0 })
  d = asked.data
  expect(asked.request.status).toBe('waiting'); expect(asked.request.nickname).toBe('Maya')
  expect(kidsWaitingCount(d)).toBe(24)

  expect(demandFor(d, CLEATS_4Y)).toHaveLength(4)                    // "4 kids near you need size 4Y cleats"
  const [first] = hubsForDonation(d, HUBS, CLEATS_4Y)
  expect(first.hub.id).toBe('eastside'); expect(first.waitingHere).toBe(1)

  const gave = createDonation(d, { ...CLEATS_4Y, condition: 'good', hubId: 'eastside' }, { ...DEMO_DROP, now: T0 + 1 })
  d = gave.data
  expect(gave.donation.requestId).toBe('req-maya')
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('matched')
  expect(kidsWaitingCount(d)).toBe(24); expect(demandFor(d, CLEATS_4Y)).toHaveLength(3)

  const checked = checkInDonation(d, 'eastside', 'dr4y')
  d = checked.data
  expect(checked.result.kind).toBe('checked-in')
  expect(checked.result.kind === 'checked-in' && checked.result.matched?.id).toBe('req-maya')
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('ready')
  expect(kidsWaitingCount(d)).toBe(23); expect(itemsReadyCount(d)).toBe(41)

  d = confirmFit(d, 'req-maya', "Ready for Saturday's game!")
  expect(d.requests.find(r => r.id === 'req-maya')!.status).toBe('fits')
  const don = d.donations.find(x => x.id === 'don-demo')!
  expect(don.status).toBe('picked-up'); expect(don.thankYou).toBe("Ready for Saturday's game!")
})
