import { motion } from 'framer-motion'
import { MapPin, Globe, ArrowRight, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function WhyIeyalExists() {
  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="origin">
      {/* Subtle architectural grid mesh background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #8C1D40 1px, transparent 1px), linear-gradient(to bottom, #8C1D40 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      
      {/* Ambient radial lighting */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.04)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(117,98,228,0.03)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* ASYMMETRIC EDITORIAL LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Authoritative Editorial Narrative (7 Columns) */}
          <div className="lg:col-span-7 space-y-8 pr-0 lg:pr-6">
            
            <AnimatedSection>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-200 border border-border text-ink-secondary font-mono text-xs tracking-wider uppercase mb-3 shadow-2sm">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span>Section 01 // Our Origin & Standard</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
                Building From India, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#7562E0]">
                  For the World.
                </span>
              </h2>
            </AnimatedSection>

            {/* Vertical Editorial Accent Quote Box */}
            <AnimatedSection delay={0.1} className="relative pl-6 md:pl-8 border-l-2 border-accent/40 space-y-4 my-6">
              <p className="font-display text-xl sm:text-2xl text-ink font-medium leading-snug tracking-tight text-balance">
                &ldquo;We&apos;re not localizing global tools. We&apos;re designing from scratch for the businesses everyone else leaves behind.&rdquo;
              </p>
              <div className="text-xs font-mono uppercase tracking-widest text-ink-muted">
                — Core Architectural Manifesto
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15} className="space-y-5 text-ink-secondary text-base sm:text-lg leading-relaxed font-normal">
              <p>
                Most enterprise software is built for corporations with dedicated IT teams, complex onboarding cycles, and endless budgets. Meanwhile, small and medium businesses — the true backbone of the economy — are left forced to stitch together generic spreadsheets, personal WhatsApp numbers, and fragmented tools that never communicate.
              </p>
              <p className="text-ink font-medium">
                iEYAL Solutions started in <span className="text-accent underline decoration-accent/30 underline-offset-4">Thiruvarur, Tamil Nadu</span> — a Tier-3 town — with a singular, uncompromising standard: bring the exact same enterprise-grade reliability, security, and automation that powers Fortune 500 companies to growing SMBs everywhere.
              </p>
            </AnimatedSection>

            {/* Editorial Feature Highlights */}
            <AnimatedSection delay={0.2} className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/80 border border-border/80 shadow-2sm flex items-start gap-3.5 hover:border-accent/30 transition-colors duration-200">
                <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-ink">Zero Compromise Scale</div>
                  <div className="text-xs text-ink-secondary mt-0.5">Sanctioned Meta API architecture without unofficial workaround risks.</div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/80 border border-border/80 shadow-2sm flex items-start gap-3.5 hover:border-accent/30 transition-colors duration-200">
                <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  <Cpu size={18} />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-ink">Native Automation</div>
                  <div className="text-xs text-ink-secondary mt-0.5">Built from scratch for mobile-first customer workflows.</div>
                </div>
              </div>
            </AnimatedSection>

            {/* CTA */}
            <AnimatedSection delay={0.25} className="pt-2 flex items-center gap-6">
              <Button to="/about" variant="primary" size="lg" className="rounded-full px-8 shadow-md" magnetic>
                <span>Read Our Full Story</span>
                <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Button>
            </AnimatedSection>

          </div>

          {/* RIGHT COLUMN: Architectural Multi-Tiered Glass Canvas (5 Columns) */}
          <div className="lg:col-span-5 relative">
            
            {/* Ambient backdrop glow for graphic */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 via-purple-500/10 to-transparent rounded-3xl blur-2xl transform -rotate-2 scale-95" />

            <AnimatedSection delay={0.2} className="relative rounded-3xl bg-white/90 backdrop-blur-2xl border border-border-strong p-6 sm:p-8 shadow-elevated overflow-hidden">
              
              {/* Top Architectural Header Bar */}
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-border/80 text-xs font-mono text-ink-muted">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="font-bold text-ink">SYSTEM_TELEMETRY</span>
                </div>
                <span>ORIGIN_MATRIX // V2.4</span>
              </div>

              {/* Tier 1: Origin Node (Thiruvarur) */}
              <div className="relative z-10 p-5 rounded-2xl bg-surface-100 border border-border/90 shadow-sm mb-4 group hover:border-accent/40 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8C1D40] to-[#A63A5B] text-white flex items-center justify-center shadow-md">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-base text-ink leading-tight">Thiruvarur, India</div>
                      <div className="text-[11px] font-mono text-accent font-semibold">10°46&apos;N, 79°38&apos;E // Tier-3 Origin</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-accent/10 text-accent font-bold uppercase border border-accent/20">
                    HUB_01
                  </span>
                </div>
                <p className="text-xs text-ink-secondary leading-relaxed">
                  Where our engineering foundation was designed: hands-on, resilient, and architected for real-world SMB constraints.
                </p>
              </div>

              {/* Animated Connection Highway (SVG Data Stream) */}
              <div className="relative h-12 flex items-center justify-center my-1">
                <div className="absolute inset-x-12 h-px bg-gradient-to-r from-accent via-purple-500 to-emerald-500 opacity-30" />
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="z-10 px-3 py-1 rounded-full bg-white border border-border shadow-md flex items-center gap-2 text-[11px] font-mono text-ink font-semibold"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-pulse" />
                  <span>REAL-TIME ARCHITECTURAL SYNC</span>
                </motion.div>
                
                {/* Connecting vertical lines */}
                <div className="absolute top-0 bottom-0 w-px bg-dashed border-l border-border left-1/2 -translate-x-1/2 -z-0" />
              </div>

              {/* Tier 2: Global Cloud Enterprise Node */}
              <div className="relative z-10 p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-[#141B34] text-white border border-slate-800 shadow-xl group hover:border-purple-500/50 transition-all duration-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center shadow-md">
                      <Globe size={20} />
                    </div>
                    <div>
                      <div className="font-display font-bold text-base text-white leading-tight">Global Enterprise Cloud</div>
                      <div className="text-[11px] font-mono text-purple-300 font-semibold">99.99% SLA // Meta Business Partner</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold uppercase border border-emerald-500/30">
                    ACTIVE
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Powering over 200+ businesses across India and expanding into Southeast Asia and MENA with zero latency loss.
                </p>

                {/* Live verification metrics */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 size={13} />
                    <span>ENCRYPTED_API_READY</span>
                  </span>
                  <span>0.0% PACKET_LOSS</span>
                </div>
              </div>

              {/* Bottom Architectural Seal */}
              <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between text-xs text-ink-muted">
                <span>Handcrafted by Engineers</span>
                <span className="font-mono text-[11px] font-semibold text-ink">iEYAL_CORE</span>
              </div>

            </AnimatedSection>
          </div>

        </div>

      </Container>
    </Section>
  )
}
