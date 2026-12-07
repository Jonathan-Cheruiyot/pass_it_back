/** A scoreboard number: big Volt numerals on Pitch Green. */
export function StatTile({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <p className="font-display text-6xl leading-none font-extrabold text-accent tabular-nums">{value}</p>
      <p className="label-caps mt-1 text-sm text-primary-foreground">{label}</p>
    </div>
  )
}
