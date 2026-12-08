/* Why: hub staff are busy volunteers at a front desk. The expected drop-offs are listed so most
   check-ins are one tap, a typed code forgives case and spaces, and every result is one plain
   sentence in a live region ("No drop-off with that code at this hub."), never a silent failure. */
import { type FormEvent, useRef, useState } from 'react'
import { itemById, sizeLabel } from '@/data/catalog'
import { HUBS } from '@/data/hubs'
import type { CheckInResult } from '@/store/logic'
import { usePassItBack } from '@/store/StoreProvider'

const sectionTitle = 'font-display text-2xl font-bold uppercase tracking-wide'
const checkInButton = 'chamfer-sm inline-flex min-h-11 items-center bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary-deep'

/** "4Y cleats" and '10" glove' for numbered sizes; "Size 5 ball" and "Size L shin guards" otherwise. */
function gearPhrase(itemId: string, size: string): string {
  const item = itemById(itemId).name.toLowerCase()
  return /^\d/.test(size) ? `${size} ${item}` : `${sizeLabel(size)} ${item}`
}

function describe(result: CheckInResult): string {
  if (result.kind === 'not-found') return 'No drop-off with that code at this hub.'
  if (result.kind === 'already-checked-in') return 'That drop-off is already checked in.'
  const what = gearPhrase(result.donation.itemId, result.donation.size)
  return result.matched
    ? `Checked in ${what}. Matched to ${result.matched.nickname}: ready for pickup.`
    : `Checked in ${what}. Added to items ready.`
}

export function HubDeskScreen() {
  const { data, checkIn } = usePassItBack()
  const [hubId, setHubId] = useState('eastside')
  const [code, setCode] = useState('')
  const [message, setMessage] = useState('')

  const expected = data.donations.filter(x => x.hubId === hubId && x.status === 'pledged').sort((a, b) => a.createdAt - b.createdAt)
  const ready = data.requests.filter(r => r.hubId === hubId && r.status === 'ready').sort((a, b) => a.createdAt - b.createdAt)

  const resultRef = useRef<HTMLParagraphElement>(null)

  // A live region stays silent when the same sentence is set twice, so a repeated result is
  // blanked first and set again a beat later; staff hear "No drop-off…" every time they try.
  const announce = (text: string) => {
    if (text === message) {
      setMessage('')
      window.setTimeout(() => setMessage(text), 60)
    } else {
      setMessage(text)
    }
  }
  const run = (raw: string): CheckInResult => {
    const result = checkIn(hubId, raw)
    announce(describe(result))
    return result
  }
  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    // Keep a wrong code in the box so a typo can be fixed; clear it only after a check-in.
    if (run(code).kind === 'checked-in') setCode('')
  }

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        <p className="label-caps text-sm text-muted-foreground">For hubs</p>
        <h1 className="font-display text-4xl font-extrabold">Hub desk</h1>
        <div className="space-y-1">
          <label htmlFor="hub-select" className="block font-semibold">Hub</label>
          <select
            id="hub-select"
            value={hubId}
            onChange={e => {
              setHubId(e.target.value)
              setMessage('')
            }}
            className="chamfer-sm min-h-12 w-full max-w-sm bg-card px-3 text-lg ring-2 ring-muted-foreground focus-visible:ring-0"
          >
            {HUBS.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>
      </div>

      <form aria-label="Check in by code" onSubmit={onSubmit} className="chamfer-lg flex flex-wrap items-end gap-3 bg-tint-volt p-4">
        <div className="min-w-0 flex-1 space-y-1">
          <label htmlFor="code-input" className="block font-semibold">Drop-off code</label>
          <input
            id="code-input"
            value={code}
            onChange={e => setCode(e.target.value)}
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            placeholder="e.g. K7Q4"
            className="chamfer-sm block min-h-12 w-full bg-card px-3 font-mono text-xl tracking-widest uppercase placeholder:normal-case placeholder:tracking-normal ring-2 ring-muted-foreground focus-visible:ring-0"
          />
        </div>
        <button type="submit" className={checkInButton}>Check in</button>
      </form>

      <p ref={resultRef} tabIndex={-1} role="status" aria-live="polite" aria-label="Check-in result" className="min-h-6 font-semibold text-primary-deep-ink">{message}</p>

      <div className="grid gap-5 min-[900px]:grid-cols-2">
        <section aria-labelledby="expected-heading" className="chamfer-lg space-y-3 bg-card p-5">
          <h2 id="expected-heading" className={sectionTitle}>Expected drop-offs</h2>
          {expected.length === 0 ? (
            <p className="text-muted-foreground">No drop-offs expected right now.</p>
          ) : (
            <ul className="divide-y divide-border">
              {expected.map(x => (
                <li key={x.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block font-semibold">{gearPhrase(x.itemId, x.size)}</span>
                    <span className="block font-mono text-sm tracking-widest text-muted-foreground">{x.code}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      run(x.code)
                      // This row (and its button) disappears, so focus goes to the result line.
                      window.setTimeout(() => resultRef.current?.focus(), 0)
                    }}
                    aria-label={`Check in ${x.code}`}
                    className={checkInButton}
                  >
                    Check in
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section aria-labelledby="ready-heading" className="chamfer-lg space-y-3 bg-tint-turf p-5">
          <h2 id="ready-heading" className={sectionTitle}>Ready for pickup</h2>
          {ready.length === 0 ? (
            <p className="text-muted-foreground">Nothing waiting for pickup.</p>
          ) : (
            <ul className="divide-y divide-primary/15">
              {ready.map(r => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3">
                  <span>
                    <span className="block font-semibold">{r.nickname}</span>
                    <span className="block text-sm">{gearPhrase(r.itemId, r.size)}</span>
                  </span>
                  <span className="font-mono tracking-widest">{r.code}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
