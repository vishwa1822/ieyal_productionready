import { cn } from '@/lib/utils'

interface SectionTitleProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  light?: boolean
}

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  light = false,
}: SectionTitleProps) {
  return (
    <div className={cn('mb-12 max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
          <span className="h-px w-6 bg-accent/60" />
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          'font-display text-display-sm md:text-[2.5rem] md:leading-[1.15] text-balance text-ink',
          light ? '' : '',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-4 text-lg leading-relaxed', light ? 'text-ink-secondary' : 'text-ink-muted')}>
          {description}
        </p>
      )}
    </div>
  )
}
