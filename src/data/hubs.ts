import type { Hub } from './types'

// Fictional hubs: no real organization names. Distances are fixed (no geolocation).
export const HUBS: Hub[] = [
  { id: 'eastside', name: 'Eastside Rec Center', kind: 'Rec center', address: '410 Elm St', distanceMi: 0.8, hours: 'Mon–Fri 3–8 pm, Sat 9 am–1 pm' },
  { id: 'lincoln', name: 'Lincoln Elementary', kind: 'School', address: '22 Lincoln Ave', distanceMi: 1.4, hours: 'Mon–Fri 7:30 am–4 pm' },
  { id: 'riverside', name: 'Riverside Youth Soccer Club', kind: 'Club', address: '9 River Rd', distanceMi: 2.1, hours: 'Tue/Thu 5–8 pm, Sat 8 am–12 pm' },
  { id: 'northgate', name: 'Northgate Library', kind: 'Library', address: '180 North Gate Blvd', distanceMi: 2.9, hours: 'Mon–Sat 10 am–6 pm' },
]

export function hubById(id: string): Hub {
  const hub = HUBS.find(h => h.id === id)
  if (!hub) throw new Error(`Unknown hub: ${id}`)
  return hub
}
