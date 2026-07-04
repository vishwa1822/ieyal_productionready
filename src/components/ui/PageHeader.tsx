import { cn } from '@/lib/utils'
import Container from './Container'
import AnimatedSection from '@/components/motion/AnimatedSection'

interface PageHeaderProps {
  title: string
  description?: string
  className?: string
  eyebrow?: string
}

export default function PageHeader({ title, description, className, eyebrow }: PageHeaderProps) {
  return (
    <div className={cn('relative overflow-hidden border-b border-border bg-surface-50 py-20 md:py-28', className)}>
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
      <div className="absolute inset-0 bg-radial-glow" />
      <Container className="relative">
        <AnimatedSection>
          {eyebrow && (
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent">
              <span className="h-px w-6 bg-accent/60" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-display-md md:text-display-lg text-balance max-w-4xl text-ink">{title}</h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg text-ink-secondary leading-relaxed">{description}</p>
          )}
        </AnimatedSection>
      </Container>
    </div>
  )
}
