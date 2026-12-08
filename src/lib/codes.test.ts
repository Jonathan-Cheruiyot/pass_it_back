import { expect, test } from 'vitest'
import { makeCode, makeId, normalizeCode } from './codes'

test('codes are 4 characters from the look-alike-free alphabet', () => {
  for (let i = 0; i < 200; i++) expect(makeCode(new Set())).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ2-9]{4}$/)
})
test('makeCode retries until the code is free', () => {
  const seq = [0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5]; let i = 0
  expect(makeCode(new Set(['AAAA']), () => seq[i++])).toBe('SSSS')
})
test('normalizeCode forgives case, spaces and dashes', () => {
  expect(normalizeCode(' k7q-4 ')).toBe('K7Q4')
})
test('makeId is prefixed and unique', () => {
  const a = makeId('req'), b = makeId('req')
  expect(a.startsWith('req-')).toBe(true); expect(a).not.toBe(b)
})

test('makeId still works where crypto.randomUUID is missing (plain http, older Safari)', () => {
  const original = crypto.randomUUID
  Object.defineProperty(crypto, 'randomUUID', { value: undefined, configurable: true })
  try {
    const a = makeId('don'), b = makeId('don')
    expect(a).toMatch(/^don-[0-9a-f]{8}$/); expect(a).not.toBe(b)
  } finally {
    Object.defineProperty(crypto, 'randomUUID', { value: original, configurable: true })
  }
})
