// Saving the demo in this browser. Every storage access is guarded: private browsing,
// junk JSON or an old shape all fall back to a fresh copy of the seed, never a crash.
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

function isRecordList(value: unknown): boolean {
  return (
    Array.isArray(value) &&
    value.every(
      x => typeof x === 'object' && x !== null && typeof (x as { id?: unknown }).id === 'string' && typeof (x as { status?: unknown }).status === 'string',
    )
  )
}

function isAppData(value: unknown): value is AppData {
  if (typeof value !== 'object' || value === null) return false
  const v = value as { requests?: unknown; donations?: unknown }
  return isRecordList(v.requests) && isRecordList(v.donations)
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
