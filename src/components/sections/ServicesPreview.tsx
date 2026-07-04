import * as Icons from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Section, SectionTitle, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { services } from '@/data/services'

export default function ServicesPreview() {
  return (
    <Section className="bg-surface">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionTitle
          eyebrow="Services"
          title="Solutions engineered for business impact"
          description="From concept to scale, we solve the technology challenges that hold enterprises back."
          className="mb-0"
        />
        <Button to="/services" variant="outline" className="shrink-0">
          All Services
          <ArrowRight size={16} />
        </Button>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => {
          const Icon = (Icons as unknown as Record<string, typeof Icons.Code2>)[service.icon] ?? Icons.Code2
          return (
            <AnimatedSection key={service.id} delay={idx * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface-100 p-6 transition-all duration-300 hover:border-accent/25 hover:shadow-elevated">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 transition-transform duration-500 group-hover:scale-150" />
                <Icon className="relative text-accent" size={28} strokeWidth={1.5} />
                <h3 className="relative mt-5 font-display text-lg font-semibold text-ink">{service.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-muted">{service.description}</p>
                <p className="relative mt-4 text-xs font-medium text-accent">{service.businessValue}</p>
              </div>
            </AnimatedSection>
          )
        })}
      </div>
    </Section>
  )
}
