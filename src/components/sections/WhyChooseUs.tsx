import { Shield, Zap, Users, Eye } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const advantages = [
  {
    icon: Shield,
    title: 'Engineering Excellence',
    description: 'Clean architecture, automated testing, and CI/CD pipelines ensure every system we build is maintainable for years.',
    metric: '99.99% uptime SLA',
  },
  {
    icon: Zap,
    title: 'Scalability First',
    description: 'Cloud-native architectures designed to handle 10x your current load without re-engineering.',
    metric: '10x load capacity',
  },
  {
    icon: Users,
    title: 'Strategic Partnership',
    description: 'We act as an extension of your team—advising on technology decisions that align with business outcomes.',
    metric: '50+ enterprise clients',
  },
  {
    icon: Eye,
    title: 'Transparent Process',
    description: 'Full visibility into sprints, codebases, and progress through regular agile ceremonies and detailed reporting.',
    metric: 'Weekly delivery cadence',
  },
]

export default function WhyChooseUs() {
  return (
    <Section className="bg-surface-50">
      <SectionTitle
        eyebrow="The Ieyal Advantage"
        title="Why industry leaders choose us"
        align="center"
        description="Deep technical expertise combined with an unwavering focus on measurable business outcomes."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {advantages.map((adv, idx) => (
          <AnimatedSection key={idx} delay={idx * 0.08}>
            <div className="group flex gap-5 rounded-2xl border border-border bg-surface-100 p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-card">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 transition-colors group-hover:bg-accent/15">
                <adv.icon size={22} className="text-accent" />
              </div>
              <div>
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-lg font-semibold text-ink">{adv.title}</h3>
                  <span className="hidden text-xs font-medium text-accent sm:block">{adv.metric}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{adv.description}</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}
