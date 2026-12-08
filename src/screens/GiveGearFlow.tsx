/* Why: the give flow is built around one moment. Before a donor picks a hub, they see how many
   kids nearby need exactly the size in their hands ("4 kids near you need size 4Y cleats"), which
   turns a chore into a reason. Size chips already show "N waiting", hubs sort by kids waiting
   there, and the condition step says up front what we can't pass on. */
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { DemandReveal } from '@/components/pib/DemandReveal'
import { HubCard } from '@/components/pib/HubCard'
import { OptionTile } from '@/components/pib/OptionTile'
import { SizeChip } from '@/components/pib/SizeChip'
import { StepHeader } from '@/components/pib/StepHeader'
import { gearName, itemById, itemsForSport, SPORTS, sportName } from '@/data/catalog'
import { HUBS, hubById } from '@/data/hubs'
import type { Condition, SportId } from '@/data/types'
import { SPORT_ICONS } from '@/lib/labels'
import { useStepper } from '@/lib/useStepper'
import { demandFor, hubsForDonation } from '@/store/logic'
import { usePassItBack } from '@/store/StoreProvider'

const TITLES = ['What sport?', 'What are you giving?', 'What size?', 'What condition?', "Here's who it could help", 'Where will you drop it off?', 'Look good?']

const CONDITIONS: { id: Condition; label: string; description: string }[] = [
  { id: 'like-new', label: 'Like new', description: 'Hardly used' },
  { id: 'good', label: 'Good', description: 'Some wear, works great' },
  { id: 'well-loved', label: 'Well-loved (still works)', description: 'Scuffed, but ready for a season' },
]

const primaryButton =
  'chamfer-sm flex min-h-13 w-full items-center justify-center bg-primary px-5 font-display text-2xl font-bold uppercase tracking-wide text-primary-foreground hover:bg-primary-deep disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'

export function GiveGearFlow() {
  const navigate = useNavigate()
  const { data, giveGear } = usePassItBack()
  const { step, backward, goTo, next, back, advanceSoon } = useStepper(TITLES.length)
  const [sport, setSport] = useState<SportId | null>(null)
  const [itemId, setItemId] = useState<string | null>(null)
  const [size, setSize] = useState<string | null>(null)
  const [condition, setCondition] = useState<Condition | null>(null)
  const [hubId, setHubId] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const sent = useRef(false)

  const item = itemId ? itemById(itemId) : null
  const query = sport && itemId && size ? { sport, itemId, size } : null
  const demand = query ? demandFor(data, query) : []
  const nearest = demand.map(r => hubById(r.hubId)).sort((a, b) => a.distanceMi - b.distanceMi)[0]
  const hubChoices = query ? hubsForDonation(data, HUBS, query) : []
  const closestId = [...HUBS].sort((a, b) => a.distanceMi - b.distanceMi)[0].id

  function submit() {
    if (sent.current || !query || !condition || !hubId) return
    sent.current = true
    setSending(true)
    const donation = giveGear({ ...query, condition, hubId })
    navigate(`/donation/${donation.id}`, { replace: true })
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

      {step === 2 && sport && item && (
        <div className="grid grid-cols-3 gap-2 min-[400px]:grid-cols-4">
          {item.sizes.map(s => (
            <SizeChip
              key={s}
              size={s}
              waiting={demandFor(data, { sport, itemId: item.id, size: s }).length}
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
        <div className="space-y-3">
          {CONDITIONS.map(c => (
            <OptionTile
              key={c.id}
              label={c.label}
              description={c.description}
              selected={condition === c.id}
              onSelect={() => {
                setCondition(c.id)
                advanceSoon()
              }}
            />
          ))}
          <p className="pt-1 text-sm text-muted-foreground">We can't pass on broken gear, helmets or mouthguards.</p>
        </div>
      )}

      {step === 4 && item && size && (
        <DemandReveal
          count={demand.length}
          size={size}
          itemName={item.name}
          fullName={gearName(item.id)}
          initials={demand.map(r => r.nickname.charAt(0).toUpperCase())}
          closest={nearest ? { hubName: nearest.name, distanceMi: nearest.distanceMi } : undefined}
          onContinue={next}
        />
      )}

      {step === 5 && (
        <div className="space-y-3">
          {hubChoices.map(({ hub, waitingHere }) => (
            <HubCard
              key={hub.id}
              hub={hub}
              badges={[
                ...(waitingHere > 0 ? [`${waitingHere} ${waitingHere === 1 ? 'kid' : 'kids'} waiting here`] : []),
                ...(hub.id === closestId ? ['Closest'] : []),
              ]}
              selected={hubId === hub.id}
              onSelect={() => {
                setHubId(hub.id)
                advanceSoon()
              }}
            />
          ))}
        </div>
      )}

      {step === 6 && sport && item && size && condition && hubId && (
        <div className="space-y-5">
          <dl className="chamfer-lg divide-y divide-border bg-card px-5">
            {[
              { term: 'Sport', value: sportName(sport), at: 0 },
              { term: 'Gear', value: item.name, at: 1 },
              { term: 'Size', value: size, at: 2 },
              { term: 'Condition', value: CONDITIONS.find(c => c.id === condition)!.label, at: 3 },
              { term: 'Drop-off hub', value: hubById(hubId).name, at: 5 },
            ].map(row => (
              <div key={row.term} className="flex items-center gap-3 py-3">
                <dt className="label-caps w-28 shrink-0 text-sm text-muted-foreground">{row.term}</dt>
                <dd className="flex-1 font-semibold">{row.value}</dd>
                <button type="button" onClick={() => goTo(row.at)} aria-label={`Change ${row.term.toLowerCase()}`} className="min-h-11 px-2 text-sm font-semibold text-primary-ink underline underline-offset-4">
                  Change
                </button>
              </div>
            ))}
          </dl>
          <button type="button" onClick={submit} disabled={sending} className={primaryButton}>
            Get drop-off code
          </button>
        </div>
      )}
      </div>
    </div>
  )
}
