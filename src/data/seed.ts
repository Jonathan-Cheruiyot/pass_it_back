/*
 * Demo data. The numbers here are pinned by spec §5.6 and src/data/seed.test.ts:
 * - 23 kids waiting, exactly 3 for 4Y soccer cleats (one each at Lincoln, Riverside, Northgate,
 *   so after Maya asks at Eastside, Eastside sorts first for the donor).
 * - 41 items ready, none of them 4Y soccer cleats, none matching a waiting kid's item and size.
 * - 2 unlinked drop-offs expected at Eastside, so the Hub desk isn't empty.
 * - Nobody waits for size 12 soccer cleats (the give flow's "nobody waiting" path).
 * Codes and timestamps are fixed so "oldest first" is deterministic.
 */
import { itemById } from './catalog'
import type { AppData, Condition, Donation, DonationStatus, GearRequest } from './types'

/** Every seeded createdAt is below this (Dec 7, 2026, 00:00 UTC). */
export const SEED_BEFORE = Date.UTC(2026, 11, 7)

const HOUR = 60 * 60 * 1000

function req(n: number, code: string, itemId: string, size: string, nickname: string, hubId: string): GearRequest {
  return {
    id: `req-seed-${String(n).padStart(2, '0')}`,
    code,
    sport: itemById(itemId).sport,
    itemId,
    size,
    nickname,
    hubId,
    status: 'waiting',
    // Request 1 is the oldest; each later one is 5 hours newer.
    createdAt: SEED_BEFORE - (30 - n) * 5 * HOUR,
    mine: false,
  }
}

function don(n: number, code: string, itemId: string, size: string, condition: Condition, hubId: string, status: DonationStatus = 'received'): Donation {
  return {
    id: `don-seed-${String(n).padStart(2, '0')}`,
    code,
    sport: itemById(itemId).sport,
    itemId,
    size,
    condition,
    hubId,
    status,
    createdAt: SEED_BEFORE - (50 - n) * 3 * HOUR,
    mine: false,
  }
}

const REQUESTS: GearRequest[] = [
  req(1, 'VKT9', 'soccer-cleats', '4Y', 'Leo', 'lincoln'),
  req(2, 'XT57', 'soccer-cleats', '4Y', 'Ava', 'riverside'),
  req(3, 'C9GF', 'soccer-cleats', '4Y', 'Jayden', 'northgate'),
  req(4, '9BNA', 'soccer-shin-guards', 'S', 'Sofia', 'eastside'),
  req(5, 'CX74', 'basketball-shoes', '5Y', 'Kai', 'lincoln'),
  req(6, 'ZBWS', 'baseball-glove', '10"', 'Amara', 'riverside'),
  req(7, 'G6C3', 'soccer-cleats', '2Y', 'Diego', 'eastside'),
  req(8, 'EAZZ', 'football-cleats', '6Y', 'Zoe', 'northgate'),
  req(9, '5442', 'soccer-ball', 'Size 4', 'Mateo', 'lincoln'),
  req(10, 'BMEX', 'basketball-ball', 'Size 6', 'Nia', 'eastside'),
  req(11, 'NK3K', 'baseball-bat', '28"', 'Eli', 'northgate'),
  req(12, '6UGR', 'soccer-cleats', '13C', 'Priya', 'riverside'),
  req(13, 'UPK5', 'football-gloves', 'YM', 'Omar', 'eastside'),
  req(14, 'VMZV', 'soccer-shin-guards', 'XS', 'Lily', 'lincoln'),
  req(15, 'PUHC', 'basketball-shoes', '7', 'Andre', 'riverside'),
  req(16, 'VTRK', 'baseball-cleats', '3Y', 'Hana', 'eastside'),
  req(17, 'RC2G', 'soccer-cleats', '5Y', 'Noah', 'northgate'),
  req(18, 'D5VW', 'soccer-ball', 'Size 3', 'Ivy', 'riverside'),
  req(19, '7HRP', 'football-cleats', '7', 'Malik', 'lincoln'),
  req(20, 'WYHF', 'baseball-glove', '11"', 'Rosa', 'northgate'),
  req(21, 'WAJ3', 'soccer-shin-guards', 'M', 'Theo', 'riverside'),
  req(22, '2QNS', 'basketball-shoes', '4Y', 'Jada', 'eastside'),
  req(23, 'HK5J', 'soccer-cleats', '1Y', 'Sam', 'lincoln'),
]

const DONATIONS: Donation[] = [
  // Items ready (received, unlinked).
  don(1, 'VB6Y', 'soccer-cleats', '10C', 'good', 'eastside'),
  don(2, 'QF4J', 'soccer-cleats', '11C', 'like-new', 'lincoln'),
  don(3, 'GR3N', 'soccer-cleats', '12C', 'well-loved', 'riverside'),
  don(4, 'AQD9', 'soccer-cleats', '3Y', 'good', 'northgate'),
  don(5, 'JUV6', 'soccer-cleats', '3Y', 'good', 'eastside'),
  don(6, 'Z9HH', 'soccer-cleats', '6Y', 'like-new', 'lincoln'),
  don(7, 'SP3S', 'soccer-cleats', '6Y', 'well-loved', 'riverside'),
  don(8, '83S7', 'soccer-cleats', '8', 'good', 'northgate'),
  don(9, 'PV6R', 'soccer-cleats', '9', 'good', 'eastside'),
  don(10, 'M266', 'soccer-cleats', '10', 'well-loved', 'lincoln'),
  don(11, 'FHMB', 'soccer-cleats', '11', 'like-new', 'riverside'),
  don(12, 'EX4H', 'soccer-shin-guards', 'L', 'good', 'northgate'),
  don(13, 'UJFV', 'soccer-shin-guards', 'L', 'like-new', 'eastside'),
  don(14, 'W77H', 'soccer-ball', 'Size 5', 'good', 'lincoln'),
  don(15, 'YD4M', 'soccer-ball', 'Size 5', 'well-loved', 'riverside'),
  don(16, 'KYD5', 'soccer-ball', 'Size 5', 'good', 'northgate'),
  don(17, 'NJVR', 'basketball-shoes', '3Y', 'good', 'eastside'),
  don(18, 'U7Q9', 'basketball-shoes', '6Y', 'like-new', 'lincoln'),
  don(19, 'CVXF', 'basketball-shoes', '8', 'well-loved', 'riverside'),
  don(20, 'V2VB', 'basketball-shoes', '9', 'good', 'northgate'),
  don(21, '6RQ4', 'basketball-shoes', '10', 'good', 'eastside'),
  don(22, '2E6M', 'basketball-ball', 'Size 5', 'good', 'lincoln'),
  don(23, 'DGB2', 'basketball-ball', 'Size 7', 'well-loved', 'riverside'),
  don(24, '2UAP', 'basketball-ball', 'Size 7', 'like-new', 'northgate'),
  don(25, '4QFG', 'baseball-glove', '9"', 'good', 'eastside'),
  don(26, 'EVVK', 'baseball-glove', '12"', 'well-loved', 'lincoln'),
  don(27, 'XD5D', 'baseball-glove', '12"', 'good', 'riverside'),
  don(28, '9EJC', 'baseball-bat', '26"', 'good', 'northgate'),
  don(29, 'YQYA', 'baseball-bat', '30"', 'like-new', 'eastside'),
  don(30, 'BADS', 'baseball-bat', '32"', 'well-loved', 'lincoln'),
  don(31, 'B9KE', 'baseball-cleats', '2Y', 'good', 'riverside'),
  don(32, 'GMRS', 'baseball-cleats', '5Y', 'good', 'northgate'),
  don(33, '9ZVE', 'baseball-cleats', '13C', 'like-new', 'eastside'),
  don(34, 'J32S', 'football-cleats', '5Y', 'well-loved', 'lincoln'),
  don(35, 'CZ2B', 'football-cleats', '8', 'good', 'riverside'),
  don(36, 'DKGJ', 'football-cleats', '9', 'good', 'northgate'),
  don(37, 'WU5T', 'football-cleats', '10', 'like-new', 'eastside'),
  don(38, '5SEW', 'football-gloves', 'YS', 'good', 'lincoln'),
  don(39, 'ST39', 'football-gloves', 'YL', 'good', 'riverside'),
  don(40, 'WY6M', 'football-gloves', 'YL', 'well-loved', 'northgate'),
  don(41, '7S68', 'football-gloves', 'YS', 'like-new', 'eastside'),
  // Expected drop-offs at Eastside (pledged, unlinked).
  don(42, '75TB', 'basketball-ball', 'Size 5', 'good', 'eastside', 'pledged'),
  don(43, 'YCVB', 'soccer-shin-guards', 'L', 'like-new', 'eastside', 'pledged'),
]

export const SEED: AppData = { requests: REQUESTS, donations: DONATIONS }
