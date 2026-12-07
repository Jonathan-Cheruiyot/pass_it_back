import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { CLEATS_4Y } from '@/test/demoState'
import { loadData } from './storage'
import { StoreProvider, usePassItBack } from './StoreProvider'

function Asker() {
  const { askForGear } = usePassItBack()
  return <button onClick={() => askForGear({ ...CLEATS_4Y, nickname: 'Maya', hubId: 'eastside' })}>Ask</button>
}
function Count() {
  return <p>waiting {usePassItBack().kidsWaiting}</p>
}

test('a request is saved, and a fresh provider (a reload) starts from it', () => {
  render(<StoreProvider><Asker /></StoreProvider>)
  fireEvent.click(screen.getByRole('button', { name: 'Ask' }))
  const saved = loadData()
  expect(saved.requests).toHaveLength(24)
  expect(saved.requests.some(r => r.nickname === 'Maya')).toBe(true)

  render(<StoreProvider><Count /></StoreProvider>)
  expect(screen.getByText('waiting 24')).toBeTruthy()
})

test('two quick asks create two records (no stale state)', () => {
  function Twice() {
    const { askForGear, data } = usePassItBack()
    return (
      <>
        <button onClick={() => { askForGear({ ...CLEATS_4Y, nickname: 'A', hubId: 'eastside' }); askForGear({ ...CLEATS_4Y, nickname: 'B', hubId: 'eastside' }) }}>Go</button>
        <p>count {data.requests.length}</p>
      </>
    )
  }
  render(<StoreProvider><Twice /></StoreProvider>)
  fireEvent.click(screen.getByRole('button', { name: 'Go' }))
  expect(screen.getByText('count 25')).toBeTruthy()
})
