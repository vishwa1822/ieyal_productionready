import { ArrowRight, MapPin, Heart, BookOpen, Clock } from 'lucide-react'
import { Section, SectionTitle, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const perks = [
  { icon: MapPin, label: 'Remote-first culture' },
  { icon: Heart, label: 'Comprehensive health coverage' },
  { icon: BookOpen, label: 'Annual learning budget' },
  { icon: Clock, label: 'Flexible working hours' },
]

export default function CareerPreview() {
  return (
    <Section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-surface-100 via-surface-50 to-surface" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-10" />

      <div className="relative grid items-center gap-12 lg:grid-cols-2">
        <AnimatedSection>
          <SectionTitle
            eyebrow="Careers"
            title="Build the future with exceptional people"
            description="Join a team of passionate engineers and designers creating enterprise solutions that scale. We invest in people who invest in craft."
            className="mb-0"
          />

          <div className="mt-8 grid grid-cols-2 gap-4">
            {perks.map((perk) => (
              <div key={perk.label} className="flex items-center gap-3 rounded-xl border border-border bg-surface-100/80 px-4 py-3">
                <perk.icon size={18} className="shrink-0 text-accent" />
                <span className="text-sm text-ink-secondary">{perk.label}</span>
              </div>
            ))}
          </div>

          <Button to="/careers" className="mt-8" magnetic>
            View Open Roles
            <ArrowRight size={16} />
          </Button>
        </AnimatedSection>

        <AnimatedSection delay={0.15}>
          <div className="rounded-2xl border border-border bg-surface-100 p-8">
            <div className="text-xs font-semibold uppercase tracking-wider text-accent">Now Hiring</div>
            <h3 className="mt-3 font-display text-xl font-bold text-ink">Senior Full-Stack Engineer</h3>
            <p className="mt-2 text-sm text-ink-muted">Remote · Full-time · Engineering</p>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Lead the architecture and development of our Own product suite. Work with React, Node.js, and cloud-native infrastructure.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {['React', 'Node.js', 'AWS', 'TypeScript'].map((tech) => (
                <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs text-ink-muted">{tech}</span>
              ))}
            </div>
            <Button to="/careers" variant="outline" size="sm" className="mt-6">
              Apply Now
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
