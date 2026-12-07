// One context holds the demo data. Screens read and change it only through usePassItBack(),
// so the Figma Make look can be ported onto them without touching the rules.
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { SEED } from '@/data/seed'
import type { AppData, Donation, GearRequest } from '@/data/types'
import { makeCode, makeId } from '@/lib/codes'
import {
  checkInDonation,
  confirmFit as confirmFitRule,
  createDonation,
  createRequest,
  itemsReadyCount,
  kidsWaitingCount,
  needsAttention,
  type CheckInResult,
  type NewDonationInput,
  type NewRequestInput,
} from './logic'
import { loadData, saveData } from './storage'

export interface PassItBackStore {
  data: AppData
  kidsWaiting: number
  itemsReady: number
  attention: boolean
  askForGear(input: NewRequestInput): GearRequest
  giveGear(input: NewDonationInput): Donation
  checkIn(hubId: string, code: string): CheckInResult
  confirmFit(requestId: string, thankYou: string): void
  resetDemo(): void
}

const StoreContext = createContext<PassItBackStore | null>(null)

function takenCodes(d: AppData): Set<string> {
  return new Set([...d.requests.map(r => r.code), ...d.donations.map(x => x.code)])
}

export function StoreProvider({ children, initialData }: { children: ReactNode; initialData?: AppData }) {
  const [data, setData] = useState<AppData>(() => initialData ?? loadData())
  // The latest data, so two quick actions in a row never read stale state.
  const latest = useRef(data)

  const commit = useCallback((next: AppData) => {
    latest.current = next
    saveData(next)
    setData(next)
  }, [])

  const askForGear = useCallback((input: NewRequestInput) => {
    const d = latest.current
    const out = createRequest(d, input, { id: makeId('req'), code: makeCode(takenCodes(d)), now: Date.now() })
    commit(out.data)
    return out.request
  }, [commit])

  const giveGear = useCallback((input: NewDonationInput) => {
    const d = latest.current
    const out = createDonation(d, input, { id: makeId('don'), code: makeCode(takenCodes(d)), now: Date.now() })
    commit(out.data)
    return out.donation
  }, [commit])

  const checkIn = useCallback((hubId: string, code: string) => {
    const out = checkInDonation(latest.current, hubId, code)
    if (out.data !== latest.current) commit(out.data)
    return out.result
  }, [commit])

  const confirmFit = useCallback((requestId: string, thankYou: string) => {
    commit(confirmFitRule(latest.current, requestId, thankYou))
  }, [commit])

  const resetDemo = useCallback(() => commit(structuredClone(SEED)), [commit])

  const value = useMemo<PassItBackStore>(
    () => ({
      data,
      kidsWaiting: kidsWaitingCount(data),
      itemsReady: itemsReadyCount(data),
      attention: needsAttention(data),
      askForGear,
      giveGear,
      checkIn,
      confirmFit,
      resetDemo,
    }),
    [data, askForGear, giveGear, checkIn, confirmFit, resetDemo],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePassItBack(): PassItBackStore {
  const store = useContext(StoreContext)
  if (!store) throw new Error('usePassItBack must be used inside <StoreProvider>')
  return store
}
