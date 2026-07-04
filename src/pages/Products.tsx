import { Check, ArrowRight } from 'lucide-react'
import { Section, PageHeader, Badge, Button } from '@/components/ui'
import TechDashboard from '@/components/visuals/TechDashboard'
import EcosystemHub from '@/components/visuals/EcosystemHub'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { products } from '@/data/products'

const dashboardVariants = ['chat', 'commerce', 'tasks', 'analytics'] as const

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Product Ecosystem"
        title="The Own Suite — interconnected platforms for modern business"
        description="Four products. One unified data layer. Built to scale from startup to enterprise."
      />

      {/* Ecosystem overview */}
      <Section className="section-padding-sm">
        <AnimatedSection>
          <div className="rounded-3xl border border-border bg-surface-50 p-8 md:p-12">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink md:text-3xl">One ecosystem. Infinite possibilities.</h2>
                <p className="mt-4 text-ink-secondary leading-relaxed">
                  Each Own product is powerful alone—but together, they create a seamless operational backbone.
                  Shared authentication, unified analytics, and cross-platform workflows eliminate silos.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {['Shared Auth', 'Unified Analytics', 'Cross-Platform APIs', 'Single Dashboard'].map((f) => (
                    <span key={f} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">{f}</span>
                  ))}
                </div>
              </div>
              <EcosystemHub />
            </div>
          </div>
        </AnimatedSection>
      </Section>

      {/* Individual products */}
      <div>
        {products.map((product, index) => {
          const isEven = index % 2 === 0
          const variant = dashboardVariants[index] ?? 'analytics'
          return (
            <Section
              key={product.id}
              className={index % 2 !== 0 ? 'bg-surface-50' : ''}
              id={product.id}
            >
              <div className={`grid items-center gap-12 lg:grid-cols-2 ${!isEven ? '' : ''}`}>
                <AnimatedSection className={!isEven ? 'lg:order-last' : ''}>
                  <div className="flex items-center gap-3">
                    <Badge>{product.category}</Badge>
                    {product.isComingSoon && (
                      <Badge variant="outline">Coming Soon</Badge>
                    )}
                  </div>
                  <h2 className="mt-4 font-display text-3xl font-bold text-ink md:text-4xl">{product.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink-secondary">{product.overview}</p>

                  {product.features && (
                    <ul className="mt-8 space-y-3">
                      {product.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-ink-secondary">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10">
                            <Check size={12} className="text-accent" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  {product.benefits && (
                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                      {product.benefits.map((benefit, i) => (
                        <div key={i} className="rounded-xl border border-border bg-surface-100 p-4">
                          <p className="text-xs font-medium text-ink">{benefit}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {product.targetAudience && (
                    <p className="mt-6 text-sm text-ink-muted">
                      <span className="font-medium text-ink-secondary">Built for:</span> {product.targetAudience}
                    </p>
                  )}

                  <Button to="/contact" className="mt-8" magnetic>
                    {product.isComingSoon ? 'Join Waitlist' : 'Request Demo'}
                    <ArrowRight size={16} />
                  </Button>
                </AnimatedSection>

                <AnimatedSection delay={0.15} className={!isEven ? 'lg:order-first' : ''}>
                  <TechDashboard variant={variant} className="shadow-elevated" />
                  {product.roadmap && (
                    <div className="mt-4 rounded-xl border border-border bg-surface-100 p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-accent">Roadmap</h4>
                      <ul className="mt-3 space-y-2">
                        {product.roadmap.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 text-sm text-ink-muted">
                            <span className="h-1 w-1 rounded-full bg-accent" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </AnimatedSection>
              </div>
            </Section>
          )
        })}
      </div>
    </>
  )
}
