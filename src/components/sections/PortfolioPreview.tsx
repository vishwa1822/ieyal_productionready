import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Section, SectionTitle, Button, Badge } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { portfolioItems } from '@/data/portfolio'

export default function PortfolioPreview() {
  const featured = portfolioItems.slice(0, 3)

  return (
    <Section className="bg-surface-50">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionTitle
          eyebrow="Portfolio"
          title="Results that speak for themselves"
          description="Real projects. Measurable outcomes. Lasting partnerships."
          className="mb-0"
        />
        <Button to="/portfolio" variant="outline" className="shrink-0">
          View All Case Studies
          <ArrowRight size={16} />
        </Button>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        {/* Featured large card */}
        <AnimatedSection className="lg:col-span-7">
          <div className="group relative h-full min-h-[400px] overflow-hidden rounded-2xl border border-border bg-surface-100">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-surface-200 to-surface-100" />
            <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-20" />
            <div className="relative flex h-full flex-col justify-end p-8">
              <Badge>{featured[0].category}</Badge>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">{featured[0].title}</h3>
              <p className="mt-2 max-w-md text-sm text-ink-muted">{featured[0].description}</p>
              {featured[0].results && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {featured[0].results.slice(0, 2).map((r, i) => (
                    <span key={i} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* Side cards */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {featured.slice(1).map((item, idx) => (
            <AnimatedSection key={item.id} delay={0.1 + idx * 0.1}>
              <div className="group flex flex-1 items-center gap-5 rounded-2xl border border-border bg-surface-100 p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-card">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-surface-300 font-display text-lg font-bold text-accent">
                  {(item.client ?? item.title).charAt(0)}
                </div>
                <div className="flex-1">
                  <Badge variant="outline" className="mb-2">{item.category}</Badge>
                  <h3 className="font-display font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs text-ink-muted line-clamp-2">{item.description}</p>
                </div>
                <ArrowUpRight size={18} className="shrink-0 text-ink-faint transition-colors group-hover:text-accent" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </Section>
  )
}
