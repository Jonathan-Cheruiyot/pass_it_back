export function StatTile({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-lg border border-border bg-background px-4 py-3">
      <p className="font-display text-3xl font-bold leading-none text-primary tabular-nums">{value}</p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
