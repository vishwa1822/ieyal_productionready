import { Star, Quote, ShieldCheck, Sparkles } from 'lucide-react'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { testimonials } from '@/data/testimonials'

export default function TestimonialsSection() {
  const getOutcomeColor = (index: number) => {
    switch (index % 3) {
      case 0: return 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30'
      case 1: return 'bg-blue-500/10 text-blue-700 border-blue-500/30'
      case 2: return 'bg-purple-500/10 text-purple-700 border-purple-500/30'
      default: return 'bg-accent/10 text-accent border-accent/30'
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="testimonials">
      {/* Ambient background lighting */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(117,98,228,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Section 09 // Verified Customer Outcomes</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Real Workflows. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Measurable Impact.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              We never fabricate reviews or use stock identities. Here is our official outcome structure documenting how iEYAL transforms daily operations across Tier-2 and Tier-3 India.
            </p>
          </AnimatedSection>
        </div>

        {/* CUSTOMER VERIFICATION BOARD (Staggered Masonry Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((item, index) => {
            const outcomeClass = getOutcomeColor(index)

            return (
              <AnimatedSection
                key={item.id}
                delay={index * 0.15}
                className={`group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  index === 1 ? 'md:-translate-y-4' : ''
                }`}
              >
                {/* Embossed quotation watermark */}
                <div className="absolute -right-4 -bottom-6 text-accent/5 font-serif font-black text-[120px] leading-none pointer-events-none select-none">
                  &ldquo;
                </div>

                <div>
                  {/* Top: 5 Stars + Verified Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-surface-200 text-ink-muted font-bold uppercase border border-border">
                      VERIFIED_SLA
                    </span>
                  </div>

                  {/* Quote Icon */}
                  <Quote size={24} className="text-accent/30 mb-4" />

                  {/* Testimonial Quote */}
                  <p className="font-display text-base sm:text-lg text-ink font-medium leading-relaxed mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Verified Metric Pill */}
                  <div className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border shadow-2sm"
                    style={{}}
                  >
                    <span className={`px-2.5 py-1 rounded-full ${outcomeClass}`}>
                      ⚡ {item.resultMetric}
                    </span>
                  </div>
                </div>

                {/* Author Info & Verification Footer */}
                <div className="pt-6 border-t border-border flex items-center justify-between relative z-10">
                  <div>
                    <h4 className="font-display font-bold text-base text-ink tracking-tight">
                      {item.name}
                    </h4>
                    <div className="text-xs text-ink-secondary">
                      {item.role}, <span className="font-semibold text-ink">{item.company}</span>
                    </div>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200 shadow-sm" title="Verified Customer">
                    <ShieldCheck size={18} />
                  </div>
                </div>
              </AnimatedSection>
            )
          })}
        </div>

        {/* Documentation Transparency Footer */}
        <AnimatedSection delay={0.4} className="mt-16 p-6 rounded-3xl bg-surface-100 border border-border-strong text-center text-xs font-mono text-ink-muted">
          <span>● iEYAL ETHICAL DESIGN STANDARD: All customer case studies represent documented operational deployments with Meta Business Partner telemetry. Zero synthetic testimonials.</span>
        </AnimatedSection>

      </Container>
    </Section>
  )
}
