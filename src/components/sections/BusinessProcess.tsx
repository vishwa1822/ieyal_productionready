import { Section, SectionTitle } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const steps = [
  { number: '01', title: 'Discovery & Strategy', description: 'Align on business goals, technical constraints, and define the architecture blueprint.' },
  { number: '02', title: 'Design & Prototyping', description: 'Craft user-centric interfaces and system designs validated with stakeholders.' },
  { number: '03', title: 'Agile Development', description: 'Iterative engineering sprints with continuous integration and code review.' },
  { number: '04', title: 'QA & Deployment', description: 'Rigorous automated testing and zero-downtime deployment pipelines.' },
  { number: '05', title: 'Scale & Support', description: 'Continuous monitoring, infrastructure scaling, and feature iteration.' },
]

export default function BusinessProcess() {
  return (
    <Section className="relative overflow-hidden bg-surface-50">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-15" />

      <SectionTitle
        eyebrow="How We Work"
        title="A proven methodology from concept to scale"
        align="center"
        description="Transparent, agile, and engineered for predictable delivery."
      />

      <div className="relative mt-4">
        <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent md:block" />

        <div className="grid gap-8 md:grid-cols-5">
          {steps.map((step, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="relative text-center md:text-left">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/20 bg-surface-100 font-display text-lg font-bold text-accent md:mx-0">
                  {step.number}
                </div>
                <h3 className="font-display text-base font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </Section>
  )
}
