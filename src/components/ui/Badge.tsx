import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'outline' | 'accent'
}

export default function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
        variant === 'default' && 'bg-accent/10 text-accent border border-accent/20',
        variant === 'outline' && 'border border-border text-ink-muted bg-transparent',
        variant === 'accent' && 'bg-accent text-surface font-semibold',
        className,
      )}
    >
      {children}
    </span>
  )
}
