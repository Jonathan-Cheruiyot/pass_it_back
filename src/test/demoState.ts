// Fixtures for the 2-minute demo (spec §5.7), shared by the demo-script test and screen tests.
import { SEED } from '@/data/seed'
import type { AppData, GearQuery } from '@/data/types'
import { createDonation, createRequest } from '@/store/logic'

export const T0 = Date.UTC(2026, 11, 7, 23)
export const MAYA = { id: 'req-maya', code: 'PK4Y' }
export const DEMO_DROP = { id: 'don-demo', code: 'DR4Y' }
export const CLEATS_4Y: GearQuery = { sport: 'soccer', itemId: 'soccer-cleats', size: '4Y' }

/** The seed after Maya's family asks for 4Y cleats at Eastside. */
export function seedWithMaya(): AppData {
  return createRequest(structuredClone(SEED), { ...CLEATS_4Y, nickname: '  Maya ', hubId: 'eastside' }, { ...MAYA, now: T0 }).data
}

/** Plus the donor's pledge of 4Y cleats (good condition) at Eastside. */
export function seedWithMayaAndPledge(): AppData {
  return createDonation(seedWithMaya(), { ...CLEATS_4Y, condition: 'good', hubId: 'eastside' }, { ...DEMO_DROP, now: T0 + 1 }).data
}
