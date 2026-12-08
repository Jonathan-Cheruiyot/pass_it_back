import { ArrowRight, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

interface BigChoiceButtonProps {
  to: string
  label: string
  helper: string
  icon: LucideIcon
  variant?: 'primary' | 'accent'
}

/** One of Home's two big doors: a real link styled as a large cut-corner button. */
export function BigChoiceButton({ to, label, helper, icon: Icon, variant = 'primary' }: BigChoiceButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        'chamfer-sm flex min-h-18 flex-1 items-center gap-3 px-4 py-3 transition-[color,background-color,scale] active:duration-0',
        variant === 'primary'
          ? 'bg-primary text-primary-foreground hover:bg-primary-deep'
          : 'bg-accent text-accent-foreground hover:brightness-95',
      )}
    >
      <Icon aria-hidden="true" className="size-7 shrink-0" />
      <span className="flex-1">
        <span className="block font-display text-2xl leading-tight font-bold uppercase tracking-wide">{label}</span>
        <span className="block text-sm opacity-90">{helper}</span>
      </span>
      <ArrowRight aria-hidden="true" className="size-6 shrink-0" />
    </Link>
  )
}
