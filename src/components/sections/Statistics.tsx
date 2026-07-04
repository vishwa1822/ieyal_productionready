import { Section, Counter } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { stats } from '@/data/stats'

export default function Statistics() {
  return (
    <Section className="relative overflow-hidden border-y border-border bg-surface-100">
      <div className="absolute inset-0 bg-radial-glow opacity-30" />

      <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
        {stats.map((stat, i) => (
          <AnimatedSection key={stat.id} delay={i * 0.1}>
            <div className="text-center">
              <Counter
                value={stat.value}
                suffix={stat.suffix}
                className="text-accent"
              />
              <p className="mt-2 text-sm text-ink-muted">{stat.label}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}
