/* Why: the About page is for the showcase visitor who asks "why does this matter?" It leads
   with one cited statistic (quoted as research, the only place that wording appears), says
   plainly what is real and what is sample data, and names the people who made it. */
import { ExternalLink } from 'lucide-react'
import { useResetDemo } from '@/lib/useResetDemo'

const cardTitle = 'font-display text-2xl leading-tight font-bold uppercase tracking-wide'

export function AboutScreen() {
  const { reset, message } = useResetDemo()
  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl font-extrabold">About Pass It Back</h1>
      <div className="flex flex-wrap gap-4">
        <section aria-labelledby="why-heading" className="chamfer-lg flex-[2_1_420px] space-y-3 bg-primary p-5 text-primary-foreground sm:p-7">
          <h2 id="why-heading" className="label-caps text-base text-accent">Why this matters</h2>
          <blockquote className="font-display text-3xl leading-tight font-bold">
            “Kids from low-income homes quit sports because of cost at six times the rate of kids from high-income homes.”
          </blockquote>
          <p className="text-sm">
            Aspen Institute Project Play and Utah State University, national parent survey.{' '}
            <a
              href="https://projectplay.org/news/low-income-kids-are-6-times-more-likely-to-quit-sports-due-to-costs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"
            >
              Read the study summary
              <ExternalLink aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
          <p>Every season, good cleats sit in closets while kids sit out. Pass It Back moves them by size to a kid nearby.</p>
        </section>

        <section aria-labelledby="about-how-heading" className="chamfer-lg flex-[1_1_260px] bg-card p-5">
          <h2 id="about-how-heading" className={cardTitle}>How it works</h2>
          <ol className="mt-3 space-y-3">
            <li><span className="font-display text-2xl font-extrabold text-primary-ink">01 </span><strong>Ask.</strong> A family picks the sport, the gear and the size, and gives a nickname. No forms, no paperwork.</li>
            <li><span className="font-display text-2xl font-extrabold text-primary-ink">02 </span><strong>Give.</strong> A donor sees how many kids nearby need that exact size, then drops it off at a hub.</li>
            <li><span className="font-display text-2xl font-extrabold text-primary-ink">03 </span><strong>Pick up.</strong> The hub checks it in, it's matched to the next kid waiting, and the family picks it up with a code.</li>
          </ol>
        </section>

        <section aria-labelledby="real-heading" className="chamfer-lg flex-[1_1_300px] bg-tint-volt p-5">
          <h2 id="real-heading" className={cardTitle}>What's real and what's demo</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>The hubs, kids, gifts and counts are sample data.</li>
            <li>There are no accounts, text messages or servers.</li>
            <li>Everything is saved in this browser only.</li>
            <li>
              <button type="button" onClick={reset} className="font-semibold underline underline-offset-4">Reset demo</button> restores the starting data.{' '}
              <span role="status" aria-live="polite" className="font-semibold text-success">{message}</span>
            </li>
          </ul>
        </section>

        <section aria-labelledby="who-heading" className="chamfer-lg flex-[1_1_300px] bg-tint-turf p-5">
          <h2 id="who-heading" className={cardTitle}>Who made this</h2>
          <ul className="mt-3 space-y-1 font-semibold">
            <li>Jonathan Cheruiyot</li>
            <li>Evan Soreefan</li>
            <li>Sai Porumamilla</li>
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Project 3, UI for Good. University of Cincinnati. We've refereed at Food for Kicks, and this is another way to give back through the sport we love.
          </p>
        </section>
      </div>
    </div>
  )
}
