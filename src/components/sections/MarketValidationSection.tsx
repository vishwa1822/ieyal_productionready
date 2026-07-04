import { Award, TrendingUp, Users, Globe, ShieldCheck, Sparkles, CheckCircle2, Trophy } from 'lucide-react'
import { Section, Container, Counter } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { stats } from '@/data/stats'

export default function MarketValidationSection() {
  const getStatIcon = (id: string) => {
    switch (id) {
      case 'stat-grant': return Trophy
      case 'stat-dpiit': return ShieldCheck
      case 'stat-team': return Users
      case 'stat-customers': return TrendingUp
      case 'stat-products': return Sparkles
      case 'stat-global': return Globe
      default: return Award
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="validation">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(117,98,228,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Trophy size={14} className="text-accent" />
              <span>Section 07 // Market Validation & Momentum</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Recognized by Leaders. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Proven by Growth.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              From state-level innovation grants to daily reliance by hundreds of businesses across India. Supported by StartupTN and recognized by DPIIT (Government of India).
            </p>
          </AnimatedSection>
        </div>

        {/* MONUMENTAL CREDIBILITY GALLERY (Asymmetrical Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* HERO STAT CARD 01: TANSEED 5.0 WINNER (8 Columns Wide) */}
          <AnimatedSection className="lg:col-span-8 group relative rounded-[2.5rem] bg-gradient-to-br from-white via-surface-100 to-amber-500/5 border border-amber-500/30 p-8 sm:p-12 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-500 via-orange-500 to-[#8C1D40]" />
            <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center mb-8">
              <div className="sm:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-800 font-mono text-xs font-bold uppercase tracking-wider">
                  🏆 Seed Grant Winner // Tamil Nadu Innovation
                </div>

                <div className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold text-ink tracking-tight">
                  <Counter value="₹10L" />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-snug">
                  TANSEED 5.0 Seed Grant Winner
                </h3>

                <p className="text-base text-ink-secondary leading-relaxed font-normal">
                  Awarded by StartupTN (Government of Tamil Nadu) for architectural excellence and transformative impact on small and medium business technology across India.
                </p>
              </div>

              <div className="sm:col-span-4 flex justify-center">
                <div className="w-36 h-36 rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex flex-col items-center justify-center shadow-xl p-4 text-center border-4 border-white group-hover:scale-105 transition-transform duration-300">
                  <Trophy size={48} className="mb-2 text-amber-100" />
                  <span className="font-display font-bold text-sm leading-tight">StartupTN 5.0</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-ink-muted">
              <span className="flex items-center gap-1.5 text-emerald-700 font-bold">
                <CheckCircle2 size={15} />
                <span>OFFICIALLY VERIFIED GRANT AWARD</span>
              </span>
              <span>GOVERNMENT OF TAMIL NADU</span>
            </div>
          </AnimatedSection>

          {/* STAT CARD 02: DPIIT RECOGNIZED (4 Columns Wide) */}
          <AnimatedSection delay={0.1} className="lg:col-span-4 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 sm:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-90" />

            <div>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-lg font-bold mb-6">
                <ShieldCheck size={28} />
              </div>

              <div className="font-display text-4xl sm:text-5xl font-extrabold text-ink tracking-tight mb-2">
                <Counter value="DPIIT" />
              </div>

              <h3 className="font-display text-xl font-bold text-ink mb-3">
                Recognized Startup
              </h3>

              <p className="text-sm text-ink-secondary leading-relaxed font-normal">
                Officially recognized by the Department for Promotion of Industry and Internal Trade (Government of India) for SaaS software innovation.
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-border flex items-center justify-between text-xs font-mono text-ink-muted">
              <span>GOVT OF INDIA</span>
              <CheckCircle2 size={15} className="text-emerald-600" />
            </div>
          </AnimatedSection>

          {/* REMAINING 4 STATS IN STAGGERED 4-COLUMN GRID */}
          {stats.slice(2).map((stat, index) => {
            const Icon = getStatIcon(stat.id)

            return (
              <AnimatedSection
                key={stat.id}
                delay={0.15 + index * 0.1}
                className="lg:col-span-3 group relative rounded-3xl bg-white/90 backdrop-blur-xl border border-border-strong/80 p-6 sm:p-8 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-surface-200 text-accent flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-200 border border-border">
                    <Icon size={22} />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase text-ink-muted px-2 py-0.5 rounded bg-surface-100 border border-border">
                    VERIFIED
                  </span>
                </div>

                <div>
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-2 group-hover:text-accent transition-colors">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>

                  <div className="font-display text-base font-bold text-ink-secondary leading-snug">
                    {stat.label}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-[11px] font-mono text-ink-muted">
                  <span>METRIC_ACTIVE</span>
                  <CheckCircle2 size={13} className="text-emerald-600" />
                </div>
              </AnimatedSection>
            )
          })}

        </div>

        {/* Official Recognition Trust Strip */}
        <AnimatedSection delay={0.4} className="mt-16 p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-r from-surface-100 via-white to-surface-100 border border-border-strong shadow-card">
          <div className="text-center font-mono text-xs font-bold uppercase tracking-widest text-ink-muted mb-8">
            Official Government & State Innovation Recognition Ecosystem
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-center justify-center text-center">
            <div className="p-4 rounded-2xl bg-white/80 border border-border shadow-sm flex items-center gap-4 justify-center">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-base">TN</div>
              <div className="text-left">
                <div className="font-bold text-ink text-sm">StartupTN</div>
                <div className="text-xs text-ink-muted">Supported & Grant Awarded</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 border border-border shadow-sm flex items-center gap-4 justify-center">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-base">IN</div>
              <div className="text-left">
                <div className="font-bold text-ink text-sm">DPIIT Recognized</div>
                <div className="text-xs text-ink-muted">Government of India</div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 border border-border shadow-sm flex items-center gap-4 justify-center">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold text-base">5.0</div>
              <div className="text-left">
                <div className="font-bold text-ink text-sm">TANSEED 5.0</div>
                <div className="text-xs text-ink-muted">Seed Grant Winner</div>
              </div>
            </div>
          </div>
        </AnimatedSection>

      </Container>
    </Section>
  )
}
