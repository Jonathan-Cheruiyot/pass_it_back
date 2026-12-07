export type SportId = 'soccer' | 'basketball' | 'baseball' | 'football';
export type Condition = 'like-new' | 'good' | 'well-loved';
export interface Sport { id: SportId; name: string }
export interface ItemType { id: string; sport: SportId; name: string; sizes: string[] }
export interface Hub { id: string; name: string; kind: 'Rec center' | 'School' | 'Club' | 'Library'; address: string; hours: string; distanceMi: number }
export type RequestStatus = 'waiting' | 'matched' | 'ready' | 'fits';
export interface GearRequest { id: string; code: string; sport: SportId; itemId: string; size: string; nickname: string; hubId: string; status: RequestStatus; createdAt: number; donationId?: string; mine: boolean }
export type DonationStatus = 'pledged' | 'received' | 'picked-up';
export interface Donation { id: string; code: string; sport: SportId; itemId: string; size: string; condition: Condition; hubId: string; status: DonationStatus; createdAt: number; requestId?: string; thankYou?: string; mine: boolean }
export interface AppData { requests: GearRequest[]; donations: Donation[] }
export interface GearQuery { sport: SportId; itemId: string; size: string }
