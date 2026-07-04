import { Section, PageHeader } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import AnimatedSection from '@/components/motion/AnimatedSection'
import TechExpertise from '@/components/sections/TechExpertise'
import BusinessProcess from '@/components/sections/BusinessProcess'

export default function Technology() {
  return (
    <>
      <PageHeader
        eyebrow="Technology"
        title="Engineered for high performance, security, and absolute scale"
        description="We combine modern frameworks, zero-trust cloud architectures, and strict platform testing to build systems that last."
      />

      {/* Engineering Principles Section */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          {[
            {
              title: 'Zero-Trust Architecture',
              desc: 'Security is not an afterthought. We implement zero-trust configurations, encrypted storage, and strict identity control from day one.'
            },
            {
              title: 'Edge-First Delivery',
              desc: 'By rendering and caching content at the edge close to your users, we eliminate latencies, reduce cloud bills, and scale infinitely.'
            },
            {
              title: 'Type-Safe Engineering',
              desc: 'Using TypeScript and statically compiled backends like Go prevents entire classes of runtime errors before they even reach production.'
            }
          ].map((principle, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="relative group rounded-2xl border border-border bg-surface-50 p-8 hover:border-accent/30 hover:bg-surface-100 transition-all duration-300">
                <div className="text-display-sm font-bold text-accent-secondary/20 mb-4">0{i + 1}</div>
                <h3 className="font-display text-xl font-bold text-ink mb-3">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{principle.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Interactive Tech Stacks Section */}
      <TechExpertise />

      {/* Dashboard showcase detailing metrics */}
      <Section className="bg-surface-50">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Monitoring</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-ink">Real-time system observability</h2>
            <p className="mt-4 text-ink-secondary leading-relaxed">
              We provide full-stack monitoring across all microservices, checking queries, load times, and database metrics under simulated workloads. Observing platform behavior lets us optimize architecture before bottlenecks occur.
            </p>
            <div className="mt-6 space-y-3">
              {[
                'Automated scaling policies dynamically adapting to load spikes.',
                'Sub-50ms query response times using layered key-value caching.',
                'Continuous integration pipeline testing every code change in containerized environments.'
              ].map((item, i) => (
                <div key={i} className="flex gap-3 text-sm text-ink-muted">
                  <span className="text-accent">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <TechDashboard variant="tasks" className="shadow-elevated border-accent/20" />
          </AnimatedSection>
        </div>
      </Section>

      {/* Development Process Timeline */}
      <BusinessProcess />
    </>
  )
}
