import { expect, test } from 'vitest'
import { itemById } from './catalog'
import { hubById } from './hubs'
import { SEED, SEED_BEFORE } from './seed'

const waiting = SEED.requests.filter(r => r.status === 'waiting')
const received = SEED.donations.filter(d => d.status === 'received')
const pledged = SEED.donations.filter(d => d.status === 'pledged')
const is4YCleats = (x: { itemId: string; size: string }) => x.itemId === 'soccer-cleats' && x.size === '4Y'

test('23 kids are waiting, exactly 3 for 4Y soccer cleats, none of them at Eastside', () => {
  expect(SEED.requests).toHaveLength(23); expect(waiting).toHaveLength(23)
  const c = waiting.filter(is4YCleats)
  expect(c).toHaveLength(3); expect(c.every(r => r.hubId !== 'eastside')).toBe(true)
})
test('41 items are ready, none of them 4Y soccer cleats, and none linked', () => {
  expect(received).toHaveLength(41)
  expect(received.some(is4YCleats)).toBe(false); expect(received.every(d => !d.requestId)).toBe(true)
})
test('2 unlinked drop-offs are expected at Eastside, neither 4Y soccer cleats', () => {
  expect(pledged).toHaveLength(2)
  expect(pledged.every(d => d.hubId === 'eastside' && !d.requestId && !is4YCleats(d))).toBe(true)
  expect(SEED.donations).toHaveLength(43)
})
test('every record is valid and not "mine"', () => {
  for (const x of [...SEED.requests, ...SEED.donations]) {
    const item = itemById(x.itemId)
    expect(x.mine).toBe(false); expect(hubById(x.hubId)).toBeTruthy()
    expect(item.sport).toBe(x.sport); expect(item.sizes).toContain(x.size)
    expect(x.createdAt).toBeLessThan(SEED_BEFORE)
  }
})
test('codes are unique and well-formed; no seeded "Maya"', () => {
  const codes = [...SEED.requests, ...SEED.donations].map(x => x.code)
  expect(new Set(codes).size).toBe(66)
  codes.forEach(c => expect(c).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{4}$/))
  expect(SEED.requests.some(r => r.nickname.toLowerCase() === 'maya')).toBe(false)
})
test('no waiting kid already has matching gear sitting at their hub', () => {
  for (const r of waiting) expect(received.some(d => d.itemId === r.itemId && d.size === r.size && d.hubId === r.hubId)).toBe(false)
})
