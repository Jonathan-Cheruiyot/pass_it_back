import { QRCodeSVG } from 'qrcode.react'
import { Link } from 'react-router'

/** A white ticket (white in dark mode too, for scanners): QR plus the code printed big below it, so it works without a scanner too. */
export function CodePass({ label, code, qrValue }: { label: 'Pickup code' | 'Drop-off code'; code: string; qrValue: string }) {
  return (
    <div className="chamfer-lg flex flex-col items-center gap-3 border-2 border-dashed border-primary/30 bg-card px-5 light py-6">
      <QRCodeSVG value={qrValue} size={168} title={`${label} ${code}`} fgColor="#063D27" marginSize={1} />
      <p className="label-caps text-sm text-muted-foreground">{label}</p>
      <p className="font-mono text-5xl font-bold tracking-[0.2em]">{code}</p>
    </div>
  )
}

/** Shown for a stale or mistyped pass link, never a blank screen. */
export function PassNotFound() {
  return (
    <div className="chamfer-lg mx-auto max-w-[560px] space-y-3 bg-card p-6">
      <h1 className="font-display text-3xl font-extrabold">We couldn't find that pass</h1>
      <p className="text-muted-foreground">It may be from before the demo was reset.</p>
      <Link to="/" className="chamfer-sm inline-flex min-h-11 items-center bg-primary px-4 font-semibold text-primary-foreground">
        Back to home
      </Link>
    </div>
  )
}
