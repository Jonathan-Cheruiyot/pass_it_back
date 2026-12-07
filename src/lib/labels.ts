// Status words and icons, in one place so every screen says the same thing (spec §5.5).
// Status is always an icon plus a label, never color alone.
import {
  Baseball,
  Basketball,
  Clock,
  Football,
  Handshake,
  HeartHandshake,
  PackageCheck,
  PartyPopper,
  RugbyBall,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import type { DonationStatus, RequestStatus, SportId } from '@/data/types'

export type Tone = 'waiting' | 'progress' | 'done'
export interface StatusInfo { label: string; icon: LucideIcon; tone: Tone }

const REQUEST: Record<RequestStatus, StatusInfo> = {
  waiting: { label: 'Waiting for a match', icon: Clock, tone: 'waiting' },
  matched: { label: 'Matched: on its way', icon: Handshake, tone: 'progress' },
  ready: { label: 'Ready for pickup', icon: PackageCheck, tone: 'done' },
  fits: { label: 'Picked up: it fits!', icon: PartyPopper, tone: 'done' },
}

const DONATION: Record<DonationStatus, StatusInfo> = {
  pledged: { label: 'Waiting for drop-off', icon: Clock, tone: 'waiting' },
  received: { label: 'At the hub', icon: Warehouse, tone: 'progress' },
  'picked-up': { label: 'Passed back!', icon: HeartHandshake, tone: 'done' },
}

export function requestStatusInfo(s: RequestStatus): StatusInfo {
  return REQUEST[s]
}

export function donationStatusInfo(s: DonationStatus): StatusInfo {
  return DONATION[s]
}

// lucide's "Football" is a soccer ball; "RugbyBall" reads as an American football.
export const SPORT_ICONS: Record<SportId, LucideIcon> = {
  soccer: Football,
  basketball: Basketball,
  baseball: Baseball,
  football: RugbyBall,
}
