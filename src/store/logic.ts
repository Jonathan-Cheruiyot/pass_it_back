/*
 * The matching and status rules from spec §5.5, as pure functions.
 * Every function returns new objects and never mutates its input, so the
 * store, the tests and the demo-script test all share one source of truth.
 */
import { normalizeCode } from '@/lib/codes'
import type { AppData, Condition, Donation, GearQuery, GearRequest, Hub } from '@/data/types'

export const THANK_YOUS = ['It fits! Thank you!', "Ready for Saturday's game!", "Can't stop wearing them"] as const

export interface NewRequestInput extends GearQuery { nickname: string; hubId: string }
export interface NewDonationInput extends GearQuery { condition: Condition; hubId: string }
export interface Stamp { id: string; code: string; now: number }
export type CheckInResult =
  | { kind: 'checked-in'; donation: Donation; matched?: GearRequest }
  | { kind: 'already-checked-in'; donation: Donation }
  | { kind: 'not-found' }

const NICKNAME_MAX = 20

const sameGear = (a: GearQuery, b: GearQuery) => a.itemId === b.itemId && a.size === b.size
const byOldest = (a: { createdAt: number }, b: { createdAt: number }) => a.createdAt - b.createdAt

export function normalizeNickname(raw: string): string | null {
  const clean = raw.trim().replace(/\s+/g, ' ').slice(0, NICKNAME_MAX).trim()
  return clean === '' ? null : clean
}

/** Kids still waiting for gear: requests that are waiting or matched (gear on its way). */
export function kidsWaitingCount(d: AppData): number {
  return d.requests.filter(r => r.status === 'waiting' || r.status === 'matched').length
}

/** Items sitting at a hub with no kid linked yet. */
export function itemsReadyCount(d: AppData): number {
  return d.donations.filter(x => x.status === 'received' && !x.requestId).length
}

/** Waiting requests for this exact item and size, at every hub, oldest first. */
export function demandFor(d: AppData, q: GearQuery): GearRequest[] {
  return d.requests.filter(r => r.status === 'waiting' && sameGear(r, q)).sort(byOldest)
}

/** Every hub, sorted by kids waiting there for this size, then by distance. */
export function hubsForDonation(d: AppData, hubs: Hub[], q: GearQuery): { hub: Hub; waitingHere: number }[] {
  const demand = demandFor(d, q)
  return hubs
    .map(hub => ({ hub, waitingHere: demand.filter(r => r.hubId === hub.id).length }))
    .sort((a, b) => b.waitingHere - a.waitingHere || a.hub.distanceMi - b.hub.distanceMi)
}

/** True when one of this device's requests is ready for pickup. */
export function needsAttention(d: AppData): boolean {
  return d.requests.some(r => r.mine && r.status === 'ready')
}

function oldestWaitingAt(d: AppData, hubId: string, q: GearQuery): GearRequest | undefined {
  return demandFor(d, q).find(r => r.hubId === hubId)
}

export function createRequest(d: AppData, input: NewRequestInput, stamp: Stamp): { data: AppData; request: GearRequest } {
  const nickname = normalizeNickname(input.nickname)
  if (!nickname) throw new Error('A nickname is required')

  // Rule 1: gear already sitting at this hub matches right away.
  const available = d.donations
    .filter(x => x.status === 'received' && !x.requestId && x.hubId === input.hubId && sameGear(x, input))
    .sort(byOldest)[0]

  const request: GearRequest = {
    id: stamp.id,
    code: stamp.code,
    sport: input.sport,
    itemId: input.itemId,
    size: input.size,
    nickname,
    hubId: input.hubId,
    status: available ? 'ready' : 'waiting',
    createdAt: stamp.now,
    mine: true,
    ...(available ? { donationId: available.id } : {}),
  }
  const donations = available
    ? d.donations.map(x => (x.id === available.id ? { ...x, requestId: request.id } : x))
    : d.donations
  return { data: { requests: [...d.requests, request], donations }, request }
}

export function createDonation(d: AppData, input: NewDonationInput, stamp: Stamp): { data: AppData; donation: Donation } {
  // Rule 4: a pledge links the oldest kid waiting at that hub for this size.
  const kid = oldestWaitingAt(d, input.hubId, input)
  const donation: Donation = {
    id: stamp.id,
    code: stamp.code,
    sport: input.sport,
    itemId: input.itemId,
    size: input.size,
    condition: input.condition,
    hubId: input.hubId,
    status: 'pledged',
    createdAt: stamp.now,
    mine: true,
    ...(kid ? { requestId: kid.id } : {}),
  }
  const requests = kid
    ? d.requests.map(r => (r.id === kid.id ? { ...r, status: 'matched' as const, donationId: donation.id } : r))
    : d.requests
  return { data: { requests, donations: [...d.donations, donation] }, donation }
}

export function checkInDonation(d: AppData, hubId: string, rawCode: string): { data: AppData; result: CheckInResult } {
  const code = normalizeCode(rawCode)
  const found = d.donations.find(x => x.hubId === hubId && normalizeCode(x.code) === code)
  if (!code || !found) return { data: d, result: { kind: 'not-found' } }
  if (found.status !== 'pledged') return { data: d, result: { kind: 'already-checked-in', donation: found } }

  // Rule 5: linked → that kid is ready; otherwise the oldest kid waiting here; otherwise inventory.
  const linked = found.requestId ? d.requests.find(r => r.id === found.requestId) : undefined
  const kid = linked ?? oldestWaitingAt(d, hubId, found)

  const donation: Donation = { ...found, status: 'received', ...(kid ? { requestId: kid.id } : {}) }
  const matched: GearRequest | undefined = kid ? { ...kid, status: 'ready', donationId: donation.id } : undefined

  return {
    data: {
      requests: matched ? d.requests.map(r => (r.id === matched.id ? matched : r)) : d.requests,
      donations: d.donations.map(x => (x.id === donation.id ? donation : x)),
    },
    result: { kind: 'checked-in', donation, ...(matched ? { matched } : {}) },
  }
}

export function confirmFit(d: AppData, requestId: string, thankYou: string): AppData {
  const request = d.requests.find(r => r.id === requestId)
  if (!request || request.status !== 'ready') return d
  return {
    requests: d.requests.map(r => (r.id === requestId ? { ...r, status: 'fits' } : r)),
    donations: d.donations.map(x =>
      x.id === request.donationId ? { ...x, status: 'picked-up', thankYou } : x,
    ),
  }
}

/** The item + size combinations with the most kids waiting; ties go to the oldest request. */
export function mostNeeded(d: AppData, limit: number): { itemId: string; size: string; count: number }[] {
  const groups = new Map<string, { itemId: string; size: string; count: number; oldest: number }>()
  for (const r of d.requests) {
    if (r.status !== 'waiting') continue
    const key = `${r.itemId}|${r.size}`
    const g = groups.get(key)
    if (g) {
      g.count++
      g.oldest = Math.min(g.oldest, r.createdAt)
    } else {
      groups.set(key, { itemId: r.itemId, size: r.size, count: 1, oldest: r.createdAt })
    }
  }
  return [...groups.values()]
    .sort((a, b) => b.count - a.count || a.oldest - b.oldest)
    .slice(0, limit)
    .map(({ itemId, size, count }) => ({ itemId, size, count }))
}
