import { Shield, Zap, Cpu, MessageSquare, Layers, Share2, Terminal, Activity, Lock } from 'lucide-react'
import { Section, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { techPillars } from '@/data/technology'

export default function TechShowcaseSection() {
  const getTechIcon = (id: string) => {
    switch (id) {
      case 'tech-meta': return Shield
      case 'tech-ai': return Zap
      case 'tech-api': return Cpu
      case 'tech-messaging': return MessageSquare
      case 'tech-purpose': return Layers
      case 'tech-connected': return Share2
      default: return Cpu
    }
  }

  const getTechBadgeColor = (id: string) => {
    switch (id) {
      case 'tech-meta': return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
      case 'tech-ai': return 'bg-amber-500/20 text-amber-300 border-amber-500/40'
      case 'tech-api': return 'bg-blue-500/20 text-blue-300 border-blue-500/40'
      case 'tech-messaging': return 'bg-rose-500/20 text-rose-300 border-rose-500/40'
      case 'tech-purpose': return 'bg-purple-500/20 text-purple-300 border-purple-500/40'
      case 'tech-connected': return 'bg-teal-500/20 text-teal-300 border-teal-500/40'
      default: return 'bg-white/10 text-white border-white/20'
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#141B34] text-white relative overflow-hidden select-none border-b border-white/10" id="technology">
      {/* Minimal Technical Grid & Glowing Circuit Motif */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(140,29,64,0.22),transparent_70%)] blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(117,98,228,0.18),transparent_70%)] blur-[130px] pointer-events-none" />

      <Container className="relative z-10">
        
        {/* ASYMMETRIC ENGINEERING BLUEPRINT LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Sticky Technical Manifesto & Meta Verification (5 Columns) */}
          <div className="lg:col-span-5 space-y-8 sticky top-28 pr-0 lg:pr-4">
            
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-accent-400 font-mono text-xs md:text-sm mb-4 backdrop-blur-md">
                <Cpu size={14} className="text-accent-400" />
                <span>Section 06 // Technical Architecture</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
                Built for Scale. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-accent-400">
                  Engineered for Simplicity.
                </span>
              </h2>

              <p className="mt-5 text-slate-300 text-lg sm:text-xl font-normal leading-relaxed text-balance">
                We don&apos;t just wrap APIs. We build resilient, messaging-first infrastructure from the ground up, guaranteeing enterprise reliability without unofficial workaround risks.
              </p>
            </AnimatedSection>

            {/* Official Meta Verification Seal Card */}
            <AnimatedSection delay={0.15} className="p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/40 shadow-2xl space-y-5 relative overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg font-bold">
                    <Shield size={24} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-lg text-white">Meta Business Partner</div>
                    <div className="text-xs font-mono text-emerald-400">SANCTIONED_API_ACCESS</div>
                  </div>
                </div>
                <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Direct integration with Meta&apos;s official Cloud API infrastructure. Zero risk of number bans, guaranteed message delivery SLAs, and end-to-end encryption.
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-3 font-mono text-[11px]">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-2">
                  <Lock size={13} className="text-emerald-400 shrink-0" />
                  <span>256-BIT SSL</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 flex items-center gap-2">
                  <Activity size={13} className="text-purple-400 shrink-0" />
                  <span>99.99% UPTIME</span>
                </div>
              </div>
            </AnimatedSection>

            {/* System Telemetry Banner */}
            <AnimatedSection delay={0.2} className="p-4 rounded-2xl bg-white/5 border border-white/10 font-mono text-xs text-slate-400 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Terminal size={14} className="text-accent-400" />
                <span>INFRASTRUCTURE_CORE_V2</span>
              </span>
              <span className="text-emerald-400 font-bold">● ALL SYSTEMS NOMINAL</span>
            </AnimatedSection>

          </div>

          {/* RIGHT COLUMN: Vertical Stack of High-Precision Engineering Cards (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
            
            {techPillars.map((pillar, index) => {
              const Icon = getTechIcon(pillar.id)
              const badgeClass = getTechBadgeColor(pillar.id)

              return (
                <AnimatedSection
                  key={pillar.id}
                  delay={index * 0.1}
                  className="group relative rounded-3xl bg-slate-900/80 backdrop-blur-2xl border border-white/10 p-8 shadow-card hover:shadow-elevated hover:border-white/30 hover:bg-slate-900/95 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Subtle top indicator dot */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-white shadow-inner group-hover:scale-110 transition-transform duration-200">
                      <Icon size={22} className="text-accent-400" />
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase font-mono border ${badgeClass}`}>
                      {pillar.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3 group-hover:text-accent-400 transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Bottom technical specs indicator */}
                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>SPEC_VERIFIED</span>
                    </span>
                    <span className="text-white font-semibold">ZERO_LATENCY</span>
                  </div>
                </AnimatedSection>
              )
            })}

          </div>

        </div>

      </Container>
    </Section>
  )
}
