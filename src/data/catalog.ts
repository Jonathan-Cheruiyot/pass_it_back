import type { ItemType, Sport, SportId } from './types'

export const SPORTS: Sport[] = [
  { id: 'soccer', name: 'Soccer' },
  { id: 'basketball', name: 'Basketball' },
  { id: 'baseball', name: 'Baseball' },
  { id: 'football', name: 'Football' },
]

// Kids' (C, Y) then adult shoe sizes, smallest to largest.
export const SHOE_SIZES = ['10C', '11C', '12C', '13C', '1Y', '2Y', '3Y', '4Y', '5Y', '6Y', '7', '8', '9', '10', '11', '12']

export const ITEMS: ItemType[] = [
  { id: 'soccer-cleats', sport: 'soccer', name: 'Cleats', sizes: SHOE_SIZES },
  { id: 'soccer-shin-guards', sport: 'soccer', name: 'Shin guards', sizes: ['XS', 'S', 'M', 'L'] },
  { id: 'soccer-ball', sport: 'soccer', name: 'Ball', sizes: ['Size 3', 'Size 4', 'Size 5'] },
  { id: 'basketball-shoes', sport: 'basketball', name: 'Shoes', sizes: SHOE_SIZES },
  { id: 'basketball-ball', sport: 'basketball', name: 'Ball', sizes: ['Size 5', 'Size 6', 'Size 7'] },
  { id: 'baseball-glove', sport: 'baseball', name: 'Glove', sizes: ['9"', '10"', '11"', '12"'] },
  { id: 'baseball-bat', sport: 'baseball', name: 'Bat', sizes: ['26"', '28"', '30"', '32"'] },
  { id: 'baseball-cleats', sport: 'baseball', name: 'Cleats', sizes: SHOE_SIZES },
  { id: 'football-cleats', sport: 'football', name: 'Cleats', sizes: SHOE_SIZES },
  { id: 'football-gloves', sport: 'football', name: 'Gloves', sizes: ['YS', 'YM', 'YL'] },
]

export function itemById(id: string): ItemType {
  const item = ITEMS.find(i => i.id === id)
  if (!item) throw new Error(`Unknown item: ${id}`)
  return item
}

export function itemsForSport(sport: SportId): ItemType[] {
  return ITEMS.filter(i => i.sport === sport)
}

export function sportName(sport: SportId): string {
  return SPORTS.find(s => s.id === sport)?.name ?? sport
}

/** "Soccer cleats", "Baseball glove": the sport plus the item, for headings and lists. */
export function gearName(itemId: string): string {
  const item = itemById(itemId)
  return `${sportName(item.sport)} ${item.name.toLowerCase()}`
}

/** "Size 4Y" for shoes and gloves; ball sizes already read "Size 5". */
export function sizeLabel(size: string): string {
  return size.startsWith('Size ') ? size : `Size ${size}`
}
