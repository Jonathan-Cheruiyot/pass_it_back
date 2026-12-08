// Saving the demo in this browser. Every storage access is guarded: private browsing,
// junk JSON, an old shape, or records that no longer fit the catalog all fall back to a
// fresh copy of the seed, never a crash.
import { ITEMS } from '@/data/catalog'
import { HUBS } from '@/data/hubs'
import { SEED } from '@/data/seed'
import type { AppData } from '@/data/types'

export const STORAGE_KEY = 'pass-it-back:v1'

function browserStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

const REQUEST_STATUSES = new Set(['waiting', 'matched', 'ready', 'fits'])
const DONATION_STATUSES = new Set(['pledged', 'received', 'picked-up'])
const CONDITIONS = new Set(['like-new', 'good', 'well-loved'])
const HUB_IDS = new Set(HUBS.map(h => h.id))

type Rec = Record<string, unknown>
const isObject = (x: unknown): x is Rec => typeof x === 'object' && x !== null

/** Shared fields: every screen looks these up, so an unknown item, size or hub would crash a render. */
function isGearRecord(x: Rec): boolean {
  if (typeof x.id !== 'string' || typeof x.code !== 'string' || typeof x.createdAt !== 'number') return false
  if (typeof x.itemId !== 'string' || typeof x.size !== 'string' || typeof x.hubId !== 'string') return false
  if (typeof x.mine !== 'boolean' || !HUB_IDS.has(x.hubId)) return false
  const item = ITEMS.find(i => i.id === x.itemId)
  return !!item && item.sport === x.sport && item.sizes.includes(x.size)
}

function isRequest(x: unknown): boolean {
  return isObject(x) && isGearRecord(x) && typeof x.nickname === 'string' && REQUEST_STATUSES.has(x.status as string)
}

function isDonation(x: unknown): boolean {
  return isObject(x) && isGearRecord(x) && DONATION_STATUSES.has(x.status as string) && CONDITIONS.has(x.condition as string)
}

function isAppData(value: unknown): value is AppData {
  if (!isObject(value)) return false
  const { requests, donations } = value
  return Array.isArray(requests) && Array.isArray(donations) && requests.every(isRequest) && donations.every(isDonation)
}

export function loadData(storage: Pick<Storage, 'getItem'> | null = browserStorage()): AppData {
  try {
    const raw = storage?.getItem(STORAGE_KEY)
    if (raw) {
      const parsed: unknown = JSON.parse(raw)
      if (isAppData(parsed)) return parsed
    }
  } catch {
    // Fall through to the seed.
  }
  return structuredClone(SEED)
}

export function saveData(data: AppData, storage: Pick<Storage, 'setItem'> | null = browserStorage()): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch {
    // Storage full or blocked: the app keeps running in memory.
  }
}
