import { ArrowRight, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

interface BigChoiceButtonProps {
  to: string
  label: string
  helper: string
  icon: LucideIcon
  variant?: 'primary' | 'secondary'
}

/** One of Home's two big doors: a real link styled as a large button. */
export function BigChoiceButton({ to, label, helper, icon: Icon, variant = 'primary' }: BigChoiceButtonProps) {
  return (
    <Link
      to={to}
      className={cn(
        'flex min-h-20 items-center gap-4 rounded-lg border-2 px-4 py-4 transition-colors',
        variant === 'primary'
          ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/90'
          : 'border-primary bg-background text-foreground hover:bg-accent',
      )}
    >
      <Icon aria-hidden="true" className="size-8 shrink-0" />
      <span className="flex-1">
        <span className="block text-lg font-bold">{label}</span>
        <span className={cn('block text-sm', variant === 'primary' ? 'text-primary-foreground/90' : 'text-muted-foreground')}>{helper}</span>
      </span>
      <ArrowRight aria-hidden="true" className="size-6 shrink-0" />
    </Link>
  )
}
