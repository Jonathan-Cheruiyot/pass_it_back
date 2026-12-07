import { describe, expect, test } from 'vitest'
import type { AppData, Donation, GearRequest, Hub } from '@/data/types'
import {
  checkInDonation,
  confirmFit,
  createDonation,
  createRequest,
  demandFor,
  hubsForDonation,
  itemsReadyCount,
  kidsWaitingCount,
  needsAttention,
  mostNeeded,
  normalizeNickname,
} from './logic'
import { SEED } from '@/data/seed'
import { seedWithMaya } from '@/test/demoState'

const Q = { sport: 'soccer' as const, itemId: 'soccer-cleats', size: '4Y' }
const HUB_A: Hub = { id: 'a', name: 'Hub A', kind: 'Rec center', address: '1 A St', hours: 'Mon 1–2 pm', distanceMi: 1 }
const HUB_B: Hub = { id: 'b', name: 'Hub B', kind: 'School', address: '2 B St', hours: 'Tue 1–2 pm', distanceMi: 2 }
const HUB_C: Hub = { id: 'c', name: 'Hub C', kind: 'Club', address: '3 C St', hours: 'Wed 1–2 pm', distanceMi: 0.5 }

function r(over: Partial<GearRequest>): GearRequest {
  return { id: 'r', code: 'RRRR', ...Q, nickname: 'Kid', hubId: 'a', status: 'waiting', createdAt: 100, mine: false, ...over }
}
function d(over: Partial<Donation>): Donation {
  return { id: 'd', code: 'DDDD', ...Q, condition: 'good', hubId: 'a', status: 'received', createdAt: 100, mine: false, ...over }
}
const stamp = (id: string, code = 'NEW1', now = 1000) => ({ id, code, now })
const data = (requests: GearRequest[] = [], donations: Donation[] = []): AppData => ({ requests, donations })

describe('normalizeNickname', () => {
  test('trims, collapses spaces, rejects blank, caps at 20', () => {
    expect(normalizeNickname(' Maya ')).toBe('Maya')
    expect(normalizeNickname('Mary   Jo')).toBe('Mary Jo')
    expect(normalizeNickname('   ')).toBeNull()
    expect(normalizeNickname('A'.repeat(30))).toBe('A'.repeat(20))
  })
})

describe('createRequest', () => {
  test('links the oldest unlinked received donation at the same hub and is ready', () => {
    const before = data([], [
      d({ id: 'd-new', code: 'D1', createdAt: 50 }),
      d({ id: 'd-old', code: 'D2', createdAt: 10 }),
      d({ id: 'd-other-hub', code: 'D3', createdAt: 1, hubId: 'b' }),
      d({ id: 'd-linked', code: 'D4', createdAt: 2, requestId: 'x' }),
    ])
    const { data: after, request } = createRequest(before, { ...Q, nickname: 'Maya', hubId: 'a' }, stamp('r1'))
    expect(request.status).toBe('ready')
    expect(request.donationId).toBe('d-old')
    const don = after.donations.find(x => x.id === 'd-old')!
    expect(don.requestId).toBe('r1')
    expect(don.status).toBe('received')
    expect(before.donations.find(x => x.id === 'd-old')!.requestId).toBeUndefined() // input not mutated
  })
  test('with nothing available it waits, is mine and has a normalized nickname', () => {
    const { data: after, request } = createRequest(data(), { ...Q, nickname: '  Mary   Jo ', hubId: 'a' }, stamp('r1', 'PK4Y', 5))
    expect(request).toMatchObject({ status: 'waiting', mine: true, nickname: 'Mary Jo', code: 'PK4Y', createdAt: 5, sport: 'soccer' })
    expect(request.donationId).toBeUndefined()
    expect(after.requests).toHaveLength(1)
  })
  test('a blank nickname throws', () => {
    expect(() => createRequest(data(), { ...Q, nickname: '   ', hubId: 'a' }, stamp('r1'))).toThrow()
  })
})

describe('demandFor', () => {
  test('counts only waiting requests, at all hubs, oldest first', () => {
    const d0 = data([
      r({ id: 'w2', createdAt: 20, hubId: 'b' }),
      r({ id: 'w1', createdAt: 10 }),
      r({ id: 'm', status: 'matched' }),
      r({ id: 'rd', status: 'ready' }),
      r({ id: 'f', status: 'fits' }),
      r({ id: 'other-size', size: '5Y' }),
    ])
    expect(demandFor(d0, Q).map(x => x.id)).toEqual(['w1', 'w2'])
  })
})

describe('hubsForDonation', () => {
  test('sorts by waiting here, then distance, and lists every hub', () => {
    const d0 = data([r({ id: '1', hubId: 'b' }), r({ id: '2', hubId: 'b' }), r({ id: '3', hubId: 'a' })])
    const out = hubsForDonation(d0, [HUB_A, HUB_B, HUB_C], Q)
    expect(out.map(x => [x.hub.id, x.waitingHere])).toEqual([['b', 2], ['a', 1], ['c', 0]])
  })
})

describe('createDonation', () => {
  test('links the oldest waiting request at that hub, which becomes matched', () => {
    const before = data([r({ id: 'new', createdAt: 50 }), r({ id: 'old', createdAt: 10 }), r({ id: 'elsewhere', createdAt: 1, hubId: 'b' })])
    const { data: after, donation } = createDonation(before, { ...Q, condition: 'good', hubId: 'a' }, stamp('d1'))
    expect(donation).toMatchObject({ status: 'pledged', requestId: 'old', mine: true, condition: 'good' })
    const req = after.requests.find(x => x.id === 'old')!
    expect(req.status).toBe('matched'); expect(req.donationId).toBe('d1')
    expect(after.requests.find(x => x.id === 'new')!.status).toBe('waiting')
  })
  test('with nobody waiting it is pledged with no link', () => {
    const { donation } = createDonation(data([r({ hubId: 'b' })]), { ...Q, condition: 'like-new', hubId: 'a' }, stamp('d1'))
    expect(donation.status).toBe('pledged'); expect(donation.requestId).toBeUndefined()
  })
})

describe('checkInDonation', () => {
  test('a linked pledge becomes received and its request ready', () => {
    const d0 = data([r({ id: 'r1', status: 'matched', donationId: 'd1' })], [d({ id: 'd1', code: 'DR4Y', status: 'pledged', requestId: 'r1' })])
    const { data: after, result } = checkInDonation(d0, 'a', 'DR4Y')
    expect(result.kind).toBe('checked-in')
    expect(result.kind === 'checked-in' && result.matched?.id).toBe('r1')
    expect(after.donations[0].status).toBe('received')
    expect(after.requests[0].status).toBe('ready')
  })
  test('an unlinked pledge links the oldest waiting request at the hub, which becomes ready', () => {
    const d0 = data([r({ id: 'new', createdAt: 50 }), r({ id: 'old', createdAt: 10 })], [d({ id: 'd1', code: 'DR4Y', status: 'pledged' })])
    const { data: after, result } = checkInDonation(d0, 'a', 'DR4Y')
    expect(result.kind === 'checked-in' && result.matched?.id).toBe('old')
    expect(after.requests.find(x => x.id === 'old')).toMatchObject({ status: 'ready', donationId: 'd1' })
    expect(after.donations[0]).toMatchObject({ status: 'received', requestId: 'old' })
  })
  test('with nobody waiting it becomes an item ready', () => {
    const d0 = data([], [d({ id: 'd1', code: 'DR4Y', status: 'pledged' })])
    const { data: after, result } = checkInDonation(d0, 'a', 'DR4Y')
    expect(result.kind === 'checked-in' && result.matched).toBeUndefined()
    expect(after.donations[0].requestId).toBeUndefined()
    expect(itemsReadyCount(after)).toBe(itemsReadyCount(d0) + 1)
  })
  test('typed codes forgive case and spaces', () => {
    const d0 = data([], [d({ id: 'd1', code: 'DR4Y', status: 'pledged' })])
    expect(checkInDonation(d0, 'a', ' dr4y ').result.kind).toBe('checked-in')
  })
  test('an unknown code or one from another hub is not found, and nothing changes', () => {
    const d0 = data([], [d({ id: 'd1', code: 'DR4Y', status: 'pledged' })])
    const unknown = checkInDonation(d0, 'a', 'ZZZZ')
    expect(unknown.result.kind).toBe('not-found'); expect(unknown.data).toEqual(d0)
    expect(checkInDonation(d0, 'b', 'DR4Y').result.kind).toBe('not-found')
  })
  test('checking in twice says already checked in, and nothing changes', () => {
    const d0 = data([], [d({ id: 'd1', code: 'DR4Y', status: 'pledged' })])
    const first = checkInDonation(d0, 'a', 'DR4Y').data
    const second = checkInDonation(first, 'a', 'DR4Y')
    expect(second.result.kind).toBe('already-checked-in')
    expect(second.data).toEqual(first)
  })
})

describe('confirmFit', () => {
  test('a ready request fits and its donation is picked up with the thank-you', () => {
    const d0 = data([r({ id: 'r1', status: 'ready', donationId: 'd1' })], [d({ id: 'd1', requestId: 'r1' })])
    const after = confirmFit(d0, 'r1', 'It fits! Thank you!')
    expect(after.requests[0].status).toBe('fits')
    expect(after.donations[0]).toMatchObject({ status: 'picked-up', thankYou: 'It fits! Thank you!' })
  })
  test('a waiting request is left unchanged', () => {
    const d0 = data([r({ id: 'r1' })])
    expect(confirmFit(d0, 'r1', 'It fits! Thank you!')).toEqual(d0)
  })
})

describe('counts and attention', () => {
  test('kids waiting = waiting + matched; items ready = received and unlinked', () => {
    const d0 = data(
      [r({ id: '1' }), r({ id: '2', status: 'matched' }), r({ id: '3', status: 'ready' }), r({ id: '4', status: 'fits' })],
      [d({ id: 'a' }), d({ id: 'b', requestId: '3' }), d({ id: 'c', status: 'pledged' }), d({ id: 'e', status: 'picked-up' })],
    )
    expect(kidsWaitingCount(d0)).toBe(2)
    expect(itemsReadyCount(d0)).toBe(1)
  })
  test('needsAttention only when one of my requests is ready', () => {
    expect(needsAttention(data([r({ status: 'ready', mine: false }), r({ mine: true })]))).toBe(false)
    expect(needsAttention(data([r({ status: 'ready', mine: true })]))).toBe(true)
  })
})

describe('mostNeeded', () => {
  test('groups waiting requests by item and size, most kids first', () => {
    expect(mostNeeded(SEED, 3)[0]).toEqual({ itemId: 'soccer-cleats', size: '4Y', count: 3 })
    expect(mostNeeded(SEED, 3)).toHaveLength(3)
    expect(mostNeeded(seedWithMaya(), 1)[0].count).toBe(4)
  })
  test('ties go to the group with the oldest request; only waiting requests count', () => {
    const d0 = data([
      r({ id: '1', size: '5Y', createdAt: 30 }),
      r({ id: '2', size: '6Y', createdAt: 10 }),
      r({ id: '3', size: '7', status: 'matched', createdAt: 1 }),
      r({ id: '4', size: '7', status: 'ready', createdAt: 1 }),
      r({ id: '5', size: '7', status: 'fits', createdAt: 1 }),
    ])
    expect(mostNeeded(d0, 5)).toEqual([
      { itemId: 'soccer-cleats', size: '6Y', count: 1 },
      { itemId: 'soccer-cleats', size: '5Y', count: 1 },
    ])
  })
})
