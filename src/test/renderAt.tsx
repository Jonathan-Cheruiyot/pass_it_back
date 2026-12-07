import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { AppRoutes } from '@/App'
import type { AppData } from '@/data/types'
import { StoreProvider } from '@/store/StoreProvider'
import { DataProbe } from './DataProbe'

/** Renders the real routes at `path`, optionally starting from `data` instead of the seed. */
export function renderAt(path: string, data?: AppData) {
  return render(
    <StoreProvider initialData={data}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <DataProbe />
      </MemoryRouter>
    </StoreProvider>,
  )
}

export function readProbe(el: HTMLElement): { requests: number; donations: number; kidsWaiting: number; itemsReady: number } {
  return JSON.parse(el.textContent ?? '{}')
}
