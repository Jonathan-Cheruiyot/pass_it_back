import { expect, test } from 'vitest'
import { SEED } from '@/data/seed'
import { createRequest } from './logic'
import { loadData, saveData, STORAGE_KEY } from './storage'

function fake(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial))
  return { getItem: (k: string) => map.get(k) ?? null, setItem: (k: string, v: string) => void map.set(k, v) }
}

test('a missing key falls back to the seed', () => {
  expect(loadData(fake())).toEqual(SEED)
})
test('junk JSON falls back to the seed', () => {
  expect(loadData(fake({ [STORAGE_KEY]: '{not json' }))).toEqual(SEED)
})
test('a wrong shape falls back to the seed', () => {
  expect(loadData(fake({ [STORAGE_KEY]: '{"requests":"x"}' }))).toEqual(SEED)
  expect(loadData(fake({ [STORAGE_KEY]: '{"requests":[{"id":1}],"donations":[]}' }))).toEqual(SEED)
  expect(loadData(fake({ [STORAGE_KEY]: 'null' }))).toEqual(SEED)
})
test('a getItem that throws falls back to the seed without throwing', () => {
  const broken = { getItem: () => { throw new Error('denied') } }
  expect(() => loadData(broken)).not.toThrow()
  expect(loadData(broken)).toEqual(SEED)
})
test('no storage at all falls back to the seed', () => {
  expect(loadData(null)).toEqual(SEED)
})
test('save then load round-trips', () => {
  const store = fake()
  const { data } = createRequest(structuredClone(SEED), { sport: 'soccer', itemId: 'soccer-cleats', size: '4Y', nickname: 'Maya', hubId: 'eastside' }, { id: 'r1', code: 'PK4Y', now: 1 })
  saveData(data, store)
  expect(loadData(store)).toEqual(data)
})
test('a setItem that throws does not throw from saveData', () => {
  expect(() => saveData(SEED, { setItem: () => { throw new Error('quota') } })).not.toThrow()
  expect(() => saveData(SEED, null)).not.toThrow()
})
test('loadData returns a copy of the seed', () => {
  const d = loadData(fake())
  d.requests[0].nickname = 'Changed'
  d.requests.pop()
  expect(SEED.requests).toHaveLength(23)
  expect(SEED.requests[0].nickname).toBe('Leo')
})

test('records that no longer fit the catalog fall back to the seed (an old shape never crashes)', () => {
  const good = structuredClone(SEED)
  const variants: ((d: typeof good) => void)[] = [
    d => { d.requests[0].itemId = 'renamed-item' },
    d => { d.requests[0].hubId = 'closed-hub' },
    d => { d.requests[0].size = 'XXL' },
    d => { (d.requests[0] as { status: string }).status = 'lost' },
    d => { (d.donations[0] as { status: string }).status = 'gone' },
    d => { (d.donations[0] as { condition: string }).condition = 'mint' },
    d => { (d.requests[0] as { nickname: unknown }).nickname = 7 },
    d => { (d.donations[0] as { code: unknown }).code = null },
    d => { (d.requests[0] as { createdAt: unknown }).createdAt = 'yesterday' },
  ]
  for (const breakIt of variants) {
    const d = structuredClone(good)
    breakIt(d)
    expect(loadData(fake({ [STORAGE_KEY]: JSON.stringify(d) }))).toEqual(SEED)
  }
  expect(loadData(fake({ [STORAGE_KEY]: JSON.stringify(good) }))).toEqual(good)
})
