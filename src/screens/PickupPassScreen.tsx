/* Why: the pass is what a family shows at the hub, so the code is huge and printed under the QR
   (no scanner needed), the hub's address and hours are right there, and the timeline answers
   "where is it now?" with words and checks, never color alone. */
import { Link, useParams } from 'react-router'
import { CodePass, PassNotFound } from '@/components/pib/CodePass'
import { StatusChip } from '@/components/pib/StatusChip'
import { StatusTimeline } from '@/components/pib/StatusTimeline'
import { gearName, sizeLabel } from '@/data/catalog'
import { hubById } from '@/data/hubs'
import type { RequestStatus } from '@/data/types'
import { requestStatusInfo } from '@/lib/labels'
import { usePassItBack } from '@/store/StoreProvider'

const STEP: Record<RequestStatus, number> = { waiting: 0, matched: 1, ready: 2, fits: 3 }

function heading(status: RequestStatus, nickname: string): string {
  if (status === 'ready') return `Ready for pickup, ${nickname}!`
  if (status === 'fits') return `${nickname} is all set!`
  return `You're on the list, ${nickname}!`
}

export function PickupPassScreen() {
  const { id } = useParams()
  const { data } = usePassItBack()
  const request = data.requests.find(r => r.id === id)
  if (!request) return <PassNotFound />
  const hub = hubById(request.hubId)

  return (
    <div className="mx-auto max-w-[560px] space-y-5">
      <div className="space-y-3">
        <h1 className="font-display text-4xl leading-tight font-extrabold">{heading(request.status, request.nickname)}</h1>
        <p className="text-muted-foreground">{gearName(request.itemId)}, {sizeLabel(request.size)}</p>
        <div aria-live="polite">
          <StatusChip {...requestStatusInfo(request.status)} />
        </div>
      </div>

      <CodePass label="Pickup code" code={request.code} qrValue={`PASSITBACK:PICKUP:${request.code}`} />

      <section aria-labelledby="hub-heading" className="chamfer-lg bg-tint-turf p-5">
        <h2 id="hub-heading" className="label-caps text-sm text-muted-foreground">Pick up at</h2>
        <p className="mt-1 text-lg font-semibold">{hub.name}</p>
        <p>{hub.address}</p>
        <p className="text-sm text-muted-foreground">{hub.hours}</p>
      </section>

      <section aria-labelledby="where-heading" className="chamfer-lg bg-card p-5">
        <h2 id="where-heading" className="mb-3 font-display text-2xl font-bold uppercase">Where it is</h2>
        <StatusTimeline steps={['Requested', 'Matched', 'Ready for pickup', 'Picked up']} current={STEP[request.status]} />
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/activity" className="chamfer-sm flex min-h-12 flex-1 items-center justify-center bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary-deep">
          See my activity
        </Link>
        <Link to="/" className="chamfer-sm flex min-h-12 flex-1 items-center justify-center bg-card px-4 font-semibold hover:bg-muted">
          Done
        </Link>
      </div>
    </div>
  )
}
