/* Why: Home answers "what is this and what do I do?" in one screen. Two big doors
   (ask / give) because those are the only two jobs, live counts so the need feels real,
   and a three-word "how it works" instead of a paragraph nobody reads. */
import { Gift, MapPin, PackageOpen, Search } from 'lucide-react'
import { BigChoiceButton } from '@/components/pib/BigChoiceButton'
import { StatTile } from '@/components/pib/StatTile'
import { usePassItBack } from '@/store/StoreProvider'

const STEPS = [
  { icon: Search, title: 'Ask', text: 'Pick the sport, the gear and the size.' },
  { icon: Gift, title: 'Give', text: 'See how many kids need what you have.' },
  { icon: MapPin, title: 'Pick up at a hub', text: 'A rec center, school or library nearby.' },
]

export function HomeScreen() {
  const { kidsWaiting, itemsReady } = usePassItBack()
  return (
    <div className="space-y-7">
      <section className="space-y-2 pt-2">
        <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">Pass It Back</h1>
        <p className="text-xl leading-snug text-muted-foreground">Outgrown gear → a kid who needs it.</p>
      </section>

      <section aria-label="Right now" className="grid grid-cols-2 gap-3">
        <StatTile value={kidsWaiting} label="kids waiting" />
        <StatTile value={itemsReady} label="items ready" />
      </section>

      <nav aria-label="Get started" className="space-y-3">
        <BigChoiceButton to="/need" label="I need gear" helper="Cleats, balls, gloves and more, by size" icon={Search} />
        <BigChoiceButton to="/give" label="I have gear to give" helper="Pass on what your kid outgrew" icon={PackageOpen} variant="secondary" />
      </nav>

      <section aria-labelledby="how-heading" className="rounded-lg bg-muted px-4 py-4">
        <h2 id="how-heading" className="text-lg font-bold">How it works</h2>
        <ol className="mt-3 space-y-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-background text-sm font-bold text-primary">
                {i + 1}
              </span>
              <span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <Icon aria-hidden="true" className="size-4 text-primary" />
                  {title}
                </span>
                <span className="block text-sm text-muted-foreground">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
