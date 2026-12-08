/* Why: asking for gear should feel like ordering, not applying. One question per step with
   big taps (no typing until the nickname), a visible "Step X of Y", Back everywhere, and a
   review before anything is sent. Only a nickname is asked for: no forms, no proof, no address. */
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { HubCard } from '@/components/pib/HubCard'
import { OptionTile } from '@/components/pib/OptionTile'
import { SizeChip } from '@/components/pib/SizeChip'
import { StepHeader } from '@/components/pib/StepHeader'
import { itemById, itemsForSport, SPORTS, sportName } from '@/data/catalog'
import { HUBS, hubById } from '@/data/hubs'
import type { SportId } from '@/data/types'
import { SPORT_ICONS } from '@/lib/labels'
import { useStepper } from '@/lib/useStepper'
import { normalizeNickname } from '@/store/logic'
import { usePassItBack } from '@/store/StoreProvider'

const TITLES = ['What sport?', 'What do they need?', 'What size?', 'What should we call them?', "Where's easiest to pick up?", 'Look good?']

const primaryButton =
  'chamfer-sm flex min-h-13 w-full items-center justify-center bg-primary px-5 font-display text-2xl font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary-deep disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'

export function NeedGearFlow() {
  const navigate = useNavigate()
  const { askForGear } = usePassItBack()
  const { step, backward, goTo, next, back, advanceSoon } = useStepper(TITLES.length)
  const [sport, setSport] = useState<SportId | null>(null)
  const [itemId, setItemId] = useState<string | null>(null)
  const [size, setSize] = useState<string | null>(null)
  const [nickname, setNickname] = useState('')
  const [hubId, setHubId] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const sent = useRef(false)

  const item = itemId ? itemById(itemId) : null
  const cleanName = normalizeNickname(nickname)
  const hubs = [...HUBS].sort((a, b) => a.distanceMi - b.distanceMi)

  function submit() {
    if (sent.current || !sport || !itemId || !size || !cleanName || !hubId) return
    sent.current = true
    setSending(true)
    const request = askForGear({ sport, itemId, size, nickname: cleanName, hubId })
    navigate(`/request/${request.id}`, { replace: true })
  }

  return (
    <div className="mx-auto max-w-[560px]">
      <StepHeader title={TITLES[step]} step={step + 1} total={TITLES.length} onBack={() => (step === 0 ? navigate('/') : back())} />

      {/* Keyed so each step replays its entrance; the header above stays put. */}
      <div key={step} className={backward ? 'step-in-back' : 'step-in'}>

      {step === 0 && (
        <div className="space-y-3">
          {SPORTS.map(s => (
            <OptionTile
              key={s.id}
              label={s.name}
              icon={SPORT_ICONS[s.id]}
              selected={sport === s.id}
              onSelect={() => {
                if (sport !== s.id) {
                  setItemId(null)
                  setSize(null)
                }
                setSport(s.id)
                advanceSoon()
              }}
            />
          ))}
        </div>
      )}

      {step === 1 && sport && (
        <div className="space-y-3">
          {itemsForSport(sport).map(i => (
            <OptionTile
              key={i.id}
              label={i.name}
              selected={itemId === i.id}
              onSelect={() => {
                if (itemId !== i.id) setSize(null)
                setItemId(i.id)
                advanceSoon()
              }}
            />
          ))}
        </div>
      )}

      {step === 2 && item && (
        <div className="grid grid-cols-3 gap-2 min-[400px]:grid-cols-4">
          {item.sizes.map(s => (
            <SizeChip
              key={s}
              size={s}
              selected={size === s}
              onSelect={() => {
                setSize(s)
                advanceSoon()
              }}
            />
          ))}
        </div>
      )}

      {step === 3 && (
        <form
          className="space-y-4"
          onSubmit={e => {
            e.preventDefault()
            if (cleanName) next()
          }}
        >
          <div className="space-y-2">
            <label htmlFor="nickname" className="block text-lg font-semibold">Kid's nickname</label>
            <input
              id="nickname"
              value={nickname}
              maxLength={20}
              autoComplete="off"
              aria-describedby="nickname-help"
              onChange={e => setNickname(e.target.value)}
              className="chamfer-sm block min-h-13 w-full border-0 bg-card px-4 text-xl ring-2 ring-muted-foreground focus-visible:ring-0"
            />
            <p id="nickname-help" className="text-sm text-muted-foreground">First name or nickname only. No forms, no paperwork.</p>
          </div>
          <button type="submit" disabled={!cleanName} className={primaryButton}>Next</button>
        </form>
      )}

      {step === 4 && (
        <div className="space-y-3">
          {hubs.map((h, i) => (
            <HubCard
              key={h.id}
              hub={h}
              badges={i === 0 ? ['Closest'] : []}
              selected={hubId === h.id}
              onSelect={() => {
                setHubId(h.id)
                advanceSoon()
              }}
            />
          ))}
        </div>
      )}

      {step === 5 && sport && item && size && cleanName && hubId && (
        <div className="space-y-5">
          <dl className="chamfer-lg divide-y divide-border bg-card px-5">
            {[
              { term: 'Sport', value: sportName(sport), at: 0 },
              { term: 'Gear', value: item.name, at: 1 },
              { term: 'Size', value: size, at: 2 },
              { term: 'Nickname', value: cleanName, at: 3 },
              { term: 'Pickup hub', value: hubById(hubId).name, at: 4 },
            ].map(row => (
              <div key={row.term} className="flex items-center gap-3 py-3">
                <dt className="label-caps w-24 shrink-0 text-sm text-muted-foreground">{row.term}</dt>
                <dd className="flex-1 font-semibold">{row.value}</dd>
                <button type="button" onClick={() => goTo(row.at)} aria-label={`Change ${row.term.toLowerCase()}`} className="min-h-11 px-2 text-sm font-semibold text-primary-ink underline underline-offset-4">
                  Change
                </button>
              </div>
            ))}
          </dl>
          <button type="button" onClick={submit} disabled={sending} className={primaryButton}>
            Ask for {item.name.toLowerCase()}
          </button>
        </div>
      )}
      </div>
    </div>
  )
}
