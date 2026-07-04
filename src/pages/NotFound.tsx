import { Section, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function NotFound() {
  return (
    <Section className="flex flex-col items-center justify-center py-32 text-center">
      <AnimatedSection>
        <span className="font-display text-8xl font-bold text-accent/20">404</span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Page not found</h1>
        <p className="mt-3 max-w-md text-ink-muted">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Button to="/" className="mt-8" magnetic>
          Back to Home
        </Button>
      </AnimatedSection>
    </Section>
  )
}
