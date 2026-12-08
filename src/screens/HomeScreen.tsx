/* Why: Home is a dashboard, not a landing page. The greeting puts the real count of kids
   waiting in the headline so the need is concrete, the two big doors are the only two jobs,
   the scoreboard and "most needed" make it feel live, and the hubs show pickup is local and public. */
import { ArrowRight, PackageOpen, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { BigChoiceButton } from '@/components/pib/BigChoiceButton'
import { SegmentedBar } from '@/components/pib/SegmentedBar'
import { StatTile } from '@/components/pib/StatTile'
import { gearName } from '@/data/catalog'
import { HUBS } from '@/data/hubs'
import { mostNeeded } from '@/store/logic'
import { usePassItBack } from '@/store/StoreProvider'

function greeting(hour: number): string {
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

const HOW = [
  { n: '01', title: 'Ask', text: 'Pick a sport and a size.' },
  { n: '02', title: 'Give', text: 'See who needs your size.' },
  { n: '03', title: 'Pick up', text: 'Show your code at the hub.' },
]

const cardTitle = 'font-display text-2xl leading-tight font-bold uppercase tracking-wide'

export function HomeScreen() {
  const { data, kidsWaiting, itemsReady } = usePassItBack()
  const [hour] = useState(() => new Date().getHours())
  const needed = mostNeeded(data, 3)
  const hubs = [...HUBS].sort((a, b) => a.distanceMi - b.distanceMi)

  return (
    <div className="flex flex-wrap gap-4">
      {/* 1. Greeting */}
      <section className="chamfer-lg relative flex-[2_1_520px] overflow-hidden bg-card p-5 sm:p-7">
        <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -top-16 -right-16 size-56 text-primary-ink/10">
          {[30, 55, 80, 98].map(r => (
            <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="2" />
          ))}
        </svg>
        <h1 className="relative font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl">
          {greeting(hour)}.{' '}
          <mark className="bg-accent px-1.5 text-accent-foreground">{kidsWaiting} {kidsWaiting === 1 ? 'kid' : 'kids'}</mark> near you {kidsWaiting === 1 ? 'needs' : 'need'} gear.
        </h1>
        <p className="relative mt-3 max-w-prose text-lg text-muted-foreground">
          Outgrown gear, matched by size and picked up at a hub nearby. No forms, no paperwork.
        </p>
        <div className="relative mt-5 flex flex-wrap gap-3">
          <BigChoiceButton to="/need" label="I need gear" helper="Ask by sport and size" icon={Search} />
          <BigChoiceButton to="/give" label="I have gear to give" helper="Pass on what they outgrew" icon={PackageOpen} variant="accent" />
        </div>
      </section>

      {/* 2. Scoreboard */}
      <section aria-labelledby="now-heading" className="chamfer-lg flex flex-[1_1_300px] flex-col gap-4 bg-primary p-5 text-primary-foreground sm:p-7">
        <h2 id="now-heading" className="label-caps text-base text-accent">Right now</h2>
        <div className="grid grid-cols-2 gap-4">
          <StatTile value={kidsWaiting} label="Kids waiting" />
          <StatTile value={itemsReady} label="Items ready" />
        </div>
        <div className="mt-auto space-y-1 border-t border-primary-foreground/25 pt-3 text-sm">
          <p>Sample data · resets anytime</p>
          <p>4 hubs, all within 3 miles</p>
        </div>
      </section>

      {/* 3. Most needed */}
      <section aria-labelledby="most-heading" className="chamfer-lg flex-[5_1_320px] bg-tint-volt p-5">
        <h2 id="most-heading" className={cardTitle}>Most needed right now</h2>
        <ul className="mt-3 divide-y divide-primary/15">
          {needed.map(({ itemId, size, count }) => (
            <li key={`${itemId}-${size}`} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 py-3">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{gearName(itemId)}</span>
                <span className="chamfer-sm bg-card px-2 py-0.5 font-display text-base font-bold">{size}</span>
              </span>
              <span className="text-sm font-semibold">{count === 1 ? '1 kid' : `${count} kids`}</span>
              <SegmentedBar total={5} filled={Math.min(count, 5)} className="col-span-2" />
            </li>
          ))}
        </ul>
        <Link to="/give" className="mt-2 inline-flex min-h-11 items-center gap-1 font-semibold text-primary-deep-ink underline underline-offset-4">
          Give one <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      {/* 4. Hubs */}
      <section aria-labelledby="hubs-heading" className="chamfer-lg flex-[4_1_280px] bg-tint-turf p-5">
        <h2 id="hubs-heading" className={cardTitle}>Hubs near you</h2>
        <ul className="mt-3 space-y-3">
          {hubs.map((hub, i) => (
            <li key={hub.id} className="flex items-start justify-between gap-3">
              <span>
                <span className="flex flex-wrap items-center gap-2 font-semibold">
                  {hub.name}
                  {i === 0 && <span className="chamfer-sm bg-primary px-2 py-0.5 label-caps text-xs text-primary-foreground">Closest</span>}
                </span>
                <span className="block text-sm text-muted-foreground">{hub.kind} · {hub.hours}</span>
              </span>
              <span className="shrink-0 font-display text-lg font-bold">{hub.distanceMi} mi</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. How it works */}
      <section aria-labelledby="how-heading" className="chamfer-lg flex-[3_1_240px] bg-card p-5">
        <h2 id="how-heading" className={cardTitle}>How it works</h2>
        <ol className="mt-3 space-y-3">
          {HOW.map(({ n, title, text }) => (
            <li key={n} className="flex gap-3">
              <span aria-hidden="true" className="font-display text-3xl leading-none font-extrabold text-primary-ink">{n}</span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-muted-foreground">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
