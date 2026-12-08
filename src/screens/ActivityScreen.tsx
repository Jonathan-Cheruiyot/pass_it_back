/* Why: with no accounts, "My activity" is the memory of this device: every pass is one tap away
   (recognition over recall), and the one action that matters right now ("It fits!") sits on the
   card itself. Thank-yous are presets, so nothing needs moderating and nobody has to find words. */
import { Heart, Smile, Trophy, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { ActivityCard } from '@/components/pib/ActivityCard'
import { gearName } from '@/data/catalog'
import { hubById } from '@/data/hubs'
import { donationStatusInfo, requestStatusInfo } from '@/lib/labels'
import { THANK_YOUS } from '@/store/logic'
import { usePassItBack } from '@/store/StoreProvider'

const THANK_ICONS: LucideIcon[] = [Heart, Trophy, Smile]
const sectionTitle = 'font-display text-2xl font-bold uppercase tracking-wide'
const smallLink = 'chamfer-sm inline-flex min-h-11 items-center bg-muted px-4 text-sm font-semibold hover:bg-tint-turf'

export function ActivityScreen() {
  const { data, confirmFit } = usePassItBack()
  const [choosing, setChoosing] = useState<string | null>(null)
  const [thanked, setThanked] = useState('')
  const asked = data.requests.filter(r => r.mine).sort((a, b) => b.createdAt - a.createdAt)
  const gave = data.donations.filter(x => x.mine).sort((a, b) => b.createdAt - a.createdAt)

  return (
    <div className="space-y-5">
      <h1 className="font-display text-4xl font-extrabold">My activity</h1>
      {asked.length === 0 && gave.length === 0 && (
        <div className="chamfer-lg space-y-3 bg-card p-5">
          <p className="text-lg">Nothing here yet. Ask for gear or give some.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/need" className="chamfer-sm inline-flex min-h-11 items-center bg-primary px-4 font-semibold text-primary-foreground">I need gear</Link>
            <Link to="/give" className="chamfer-sm inline-flex min-h-11 items-center bg-accent px-4 font-semibold text-accent-foreground">I have gear to give</Link>
          </div>
        </div>
      )}
      <p role="status" aria-live="polite" className="sr-only">{thanked}</p>

      <div className="grid gap-5 min-[900px]:grid-cols-2">
        <section aria-labelledby="asked-heading" className="space-y-3">
          <h2 id="asked-heading" className={sectionTitle}>Gear I asked for</h2>
          {asked.length === 0 && <p className="text-muted-foreground">No requests on this device yet.</p>}
          {asked.map(r => (
            <ActivityCard key={r.id} title={`${gearName(r.itemId)} · ${r.size}`} subtitle={`For ${r.nickname} · ${hubById(r.hubId).name}`} status={requestStatusInfo(r.status)}>
              <div className="flex flex-wrap gap-2">
                <Link to={`/request/${r.id}`} className={smallLink}>Show pickup code</Link>
                {r.status === 'ready' && choosing !== r.id && (
                  <button type="button" onClick={() => setChoosing(r.id)} className="chamfer-sm inline-flex min-h-11 items-center bg-accent px-4 text-sm font-bold text-accent-foreground">
                    It fits!
                  </button>
                )}
              </div>
              {r.status === 'ready' && choosing === r.id && (
                <div role="group" aria-label="Choose a thank-you" className="space-y-2 border-t border-border pt-3">
                  <p className="text-sm font-semibold">Send the donor a thank-you:</p>
                  {THANK_YOUS.map((t, i) => {
                    const Icon = THANK_ICONS[i]
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={e => {
                          const heading = e.currentTarget.closest('article')?.querySelector<HTMLElement>('h3')
                          confirmFit(r.id, t)
                          setChoosing(null)
                          setThanked(`Thank-you sent: ${t}`)
                          // These buttons disappear, so focus returns to the card instead of the page top.
                          window.setTimeout(() => heading?.focus(), 0)
                        }}
                        className="chamfer-sm flex min-h-11 w-full items-center gap-3 bg-tint-volt px-4 text-left font-semibold hover:bg-accent"
                      >
                        <Icon aria-hidden="true" className="size-5 shrink-0" />
                        {t}
                      </button>
                    )
                  })}
                </div>
              )}
            </ActivityCard>
          ))}
        </section>

        <section aria-labelledby="gave-heading" className="space-y-3">
          <h2 id="gave-heading" className={sectionTitle}>Gear I gave</h2>
          {gave.length === 0 && <p className="text-muted-foreground">No gifts on this device yet.</p>}
          {gave.map(x => {
            const kid = x.requestId ? data.requests.find(r => r.id === x.requestId) : undefined
            return (
              <ActivityCard key={x.id} title={`${gearName(x.itemId)} · ${x.size}`} subtitle={`Drop off at ${hubById(x.hubId).name}`} status={donationStatusInfo(x.status)}>
                {x.status === 'picked-up' && x.thankYou && kid && (
                  <p className="chamfer-sm flex items-start gap-2 bg-accent px-3 py-2 font-semibold text-accent-foreground">
                    <Heart aria-hidden="true" className="mt-0.5 size-5 shrink-0" fill="currentColor" />
                    <span>{`${kid.nickname}'s family says: "${x.thankYou}"`}</span>
                  </p>
                )}
                <Link to={`/donation/${x.id}`} className={smallLink}>Show drop-off code</Link>
              </ActivityCard>
            )
          })}
        </section>
      </div>
    </div>
  )
}
