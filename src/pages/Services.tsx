import * as Icons from 'lucide-react'
import { ArrowRight, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react'
import { Section, PageHeader, Button, Badge } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { services } from '@/data/services'

const dashboardVariants = ['analytics', 'chat', 'commerce', 'analytics', 'analytics', 'tasks'] as const

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Technology solutions engineered for measurable business outcomes"
        description="We don't sell hours. We solve problems—and deliver results you can measure."
      />

      <div>
        {services.map((service, index) => {
          const Icon = (Icons as unknown as Record<string, typeof Icons.Code2>)[service.icon] ?? Icons.Code2
          const isEven = index % 2 === 0
          const variant = dashboardVariants[index] ?? 'analytics'

          return (
            <Section key={service.id} className={isEven ? '' : 'bg-surface-50'} id={service.id}>
              <div className="grid items-center gap-12 lg:grid-cols-2">
                <AnimatedSection className={!isEven ? 'lg:order-last' : ''}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10">
                      <Icon size={26} className="text-accent" strokeWidth={1.5} />
                    </div>
                    <Badge>{String(index + 1).padStart(2, '0')}</Badge>
                  </div>

                  <h2 className="mt-6 font-display text-3xl font-bold text-ink">{service.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{service.description}</p>

                  {/* Problem → Solution → Outcome */}
                  <div className="mt-8 space-y-4">
                    <div className="rounded-xl border border-border bg-surface-100 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
                        <AlertTriangle size={14} />
                        The Problem
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.problem}</p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-100 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                        <Lightbulb size={14} />
                        Our Solution
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.solution}</p>
                    </div>
                    <div className="rounded-xl border border-accent/20 bg-accent/5 p-5">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                        <TrendingUp size={14} />
                        Business Outcome
                      </div>
                      <p className="mt-2 text-sm font-medium text-ink">{service.businessValue}</p>
                    </div>
                  </div>

                  {service.process && (
                    <div className="mt-8">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-ink-faint">Our Process</h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {service.process.map((step, i) => (
                          <span key={i} className="flex items-center gap-2 text-sm text-ink-muted">
                            {i > 0 && <span className="text-ink-faint">→</span>}
                            {step}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap gap-2">
                    {service.technologies?.map((tech) => (
                      <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs text-ink-muted">{tech}</span>
                    ))}
                  </div>

                  <Button to="/contact" className="mt-8" magnetic>
                    Discuss Your Project
                    <ArrowRight size={16} />
                  </Button>
                </AnimatedSection>

                <AnimatedSection delay={0.15} className={!isEven ? 'lg:order-first' : ''}>
                  <TechDashboard variant={variant} className="shadow-elevated" />
                </AnimatedSection>
              </div>
            </Section>
          )
        })}
      </div>
    </>
  )
}
