import { usePassItBack } from '@/store/StoreProvider'

/** Test-only: exposes record counts so screen tests can assert what actually changed in the store. */
export function DataProbe() {
  const { data, kidsWaiting, itemsReady } = usePassItBack()
  return (
    <output data-testid="probe">
      {JSON.stringify({ requests: data.requests.length, donations: data.donations.length, kidsWaiting, itemsReady })}
    </output>
  )
}

