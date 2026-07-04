import { Utensils, ShoppingBag, Truck, ArrowRight, Sparkles, CheckCircle2, Clock, MapPin, Tag } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { industries } from '@/data/industries'

export default function IndustriesSection() {
  const getIndustryUIEnvironment = (id: string) => {
    switch (id) {
      case 'ind-restaurants':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-surface-100 p-5 border border-amber-500/20 shadow-inner relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-amber-500/20 text-xs font-mono text-amber-900 font-bold">
              <span className="flex items-center gap-1.5">
                <Utensils size={14} className="text-amber-600" />
                <span>WHATSAPP_POS_RECEIPT</span>
              </span>
              <span className="text-emerald-700 font-sans">● PAID VIA UPI</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="flex items-center justify-between text-ink font-bold">
                <span>Table 12 // Dine-In Order</span>
                <span className="font-mono">₹1,850</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-ink-secondary">
                <span>2x Paneer Tikka + Butter Naan</span>
                <span className="font-mono text-emerald-600 font-bold">+185 Pts Earned</span>
              </div>
              <div className="pt-1.5 flex items-center justify-between text-[10px] font-mono text-ink-muted border-t border-amber-500/10">
                <span>AUTO_LOYALTY_SYNC</span>
                <span>INSTANT_BILLING</span>
              </div>
            </div>
          </div>
        )
      case 'ind-retail':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-surface-100 p-5 border border-purple-500/20 shadow-inner relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-purple-500/20 text-xs font-mono text-purple-900 font-bold">
              <span className="flex items-center gap-1.5">
                <ShoppingBag size={14} className="text-purple-600" />
                <span>D2C_BROADCAST_ENGINE</span>
              </span>
              <span className="text-purple-700 font-sans">📢 98% OPEN RATE</span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="p-2.5 rounded-xl bg-white/90 border border-purple-200 text-ink shadow-sm">
                <div className="font-bold flex items-center justify-between">
                  <span>🎉 Festival Flash Sale Live!</span>
                  <Tag size={13} className="text-purple-600" />
                </div>
                <div className="text-[11px] text-ink-secondary mt-0.5">&ldquo;Use code VIP20 in chat for 20% off your favorites.&rdquo;</div>
              </div>
              <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-ink-muted">
                <span>SEGMENT: REPEAT_BUYERS</span>
                <span className="text-emerald-700 font-bold">3.8x ROAS</span>
              </div>
            </div>
          </div>
        )
      case 'ind-delivery':
        return (
          <div className="w-full rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-surface-100 p-5 border border-emerald-500/20 shadow-inner relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-500/20 text-xs font-mono text-emerald-900 font-bold">
              <span className="flex items-center gap-1.5">
                <Truck size={14} className="text-emerald-600" />
                <span>HYPERLOCAL_DISPATCH_SLA</span>
              </span>
              <span className="text-emerald-700 font-sans flex items-center gap-1">
                <Clock size={12} />
                <span>12 MIN SLA</span>
              </span>
            </div>
            <div className="space-y-2 text-xs font-sans">
              <div className="p-2.5 rounded-xl bg-white/90 border border-emerald-200 text-ink shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-emerald-600" />
                  <div>
                    <div className="font-bold text-ink">Order #9921 // In Transit</div>
                    <div className="text-[10px] text-ink-secondary">Rider: Suresh K. (0.8 km away)</div>
                  </div>
                </div>
                <span className="font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">ON TIME</span>
              </div>
              <div className="pt-1 flex items-center justify-between text-[10px] font-mono text-ink-muted">
                <span>AUTO_STATUS_WHATSAPP</span>
                <span>ZERO_CALLS</span>
              </div>
            </div>
          </div>
        )
      default: return null
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="industries">
      {/* Ambient background lighting */}
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(117,98,228,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Section 05 // Industries We Serve</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built for Your Exact <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Business Model.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              Whether you run a restaurant, a retail shop, or a delivery fleet, iEYAL adapts to your workflow without forcing you to change how you operate.
            </p>
          </AnimatedSection>
        </div>

        {/* 3-COLUMN STAGGERED ELEVATION SHOWCASE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {industries.map((industry, index) => {
            return (
              <AnimatedSection
                key={industry.id}
                delay={index * 0.15}
                className={`group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  index === 1 ? 'md:-translate-y-4' : ''
                }`}
              >
                {/* Top decorative gradient glow */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Title & Description */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                      {industry.title}
                    </h3>
                    <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" />
                  </div>

                  <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal mb-8">
                    {industry.description}
                  </p>

                  {/* Bespoke UI Environment Snippet */}
                  <div className="mb-8">
                    {getIndustryUIEnvironment(industry.id)}
                  </div>
                </div>

                <div>
                  {/* Outcome Tag */}
                  <div className="pb-6 mb-6 border-b border-border flex items-center gap-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                    <span>Verified Native WhatsApp Workflow</span>
                  </div>

                  {/* Bottom CTA */}
                  <Button
                    to={industry.ctaLink}
                    variant="outline"
                    size="lg"
                    className="w-full justify-between rounded-full font-semibold border-border-strong group-hover:border-accent group-hover:text-accent transition-all duration-200"
                    magnetic
                  >
                    <span>{industry.cta}</span>
                    <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Button>
                </div>
              </AnimatedSection>
            )
          })}
        </div>

      </Container>
    </Section>
  )
}
