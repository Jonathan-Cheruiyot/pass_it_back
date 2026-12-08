/* Why: the donor's pass mirrors the family's pickup pass (same layout, same ticket) so both
   sides learn one pattern. It says exactly where to go and what to bring, and it is where the
   family's thank-you lands, which closes the loop that makes people give again. */
import { Heart } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { CodePass, PassNotFound } from '@/components/pib/CodePass'
import { StatusChip } from '@/components/pib/StatusChip'
import { gearName, sizeLabel } from '@/data/catalog'
import { hubById } from '@/data/hubs'
import { donationStatusInfo } from '@/lib/labels'
import { usePassItBack } from '@/store/StoreProvider'

export function DropoffPassScreen() {
  const { id } = useParams()
  const { data } = usePassItBack()
  const donation = data.donations.find(x => x.id === id)
  if (!donation) return <PassNotFound />
  const hub = hubById(donation.hubId)
  const kid = donation.requestId ? data.requests.find(r => r.id === donation.requestId) : undefined
  // Only footwear has laces; asking for them on a bat or a ball reads like a form letter.
  const hasLaces = /-(cleats|shoes)$/.test(donation.itemId)

  return (
    <div className="mx-auto max-w-[560px] space-y-5">
      <div className="space-y-3">
        <h1 className="font-display text-4xl leading-tight font-extrabold">Thanks! Drop off at {hub.name}.</h1>
        <p className="text-muted-foreground">
          {gearName(donation.itemId)}, {sizeLabel(donation.size)}
          {kid && donation.status !== 'picked-up' && <> · Matched to {kid.nickname}, who's waiting at this hub.</>}
        </p>
        <div aria-live="polite">
          <StatusChip {...donationStatusInfo(donation.status)} />
        </div>
      </div>

      {donation.thankYou && kid && (
        <section aria-label="Thank-you" className="chamfer-lg flex gap-3 bg-accent p-5 text-accent-foreground">
          <Heart aria-hidden="true" className="mt-1 size-6 shrink-0" fill="currentColor" />
          <p className="font-display text-2xl leading-snug font-bold">{kid.nickname}'s family says: "{donation.thankYou}"</p>
        </section>
      )}

      <CodePass label="Drop-off code" code={donation.code} qrValue={`PASSITBACK:DROPOFF:${donation.code}`} />

      <section aria-labelledby="drop-heading" className="chamfer-lg bg-tint-turf p-5">
        <h2 id="drop-heading" className="label-caps text-sm text-muted-foreground">Drop off at</h2>
        <p className="mt-1 text-lg font-semibold">{hub.name}</p>
        <p>{hub.address}</p>
        <p className="text-sm text-muted-foreground">{hub.hours}</p>
        <p className="mt-3 text-sm">What to bring: clean gear{hasLaces ? ', laces tied together' : ''}.</p>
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
