import { ArrowRight, MessageSquare, ShieldCheck, Zap, CheckCircle2, Sparkles } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function FinalCTASection() {
  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden select-none" id="cta">
      <Container className="relative z-10">
        
        {/* SCULPTURAL CONVERSION MONUMENT */}
        <AnimatedSection className="relative rounded-[3rem] bg-gradient-to-br from-[#8C1D40] via-[#7562E0] to-[#141B34] text-white p-10 sm:p-16 md:p-20 shadow-2xl border border-white/20 overflow-hidden">
          
          {/* Architectural Background Glows & Mesh */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_0%,transparent_70%)] blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(0,0,0,0.3)_0%,transparent_70%)] blur-3xl pointer-events-none" />
          
          <div 
            className="absolute inset-0 pointer-events-none opacity-10"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            
            {/* Top Indicator */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white font-mono text-xs sm:text-sm backdrop-blur-md shadow-sm">
              <Sparkles size={15} className="text-amber-300 animate-pulse" />
              <span>Section 11 // Enterprise Onboarding</span>
            </div>

            {/* Monumental Headline */}
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.06] text-balance">
              Ready to Upgrade Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-200 to-rose-200">
                Customer Architecture?
              </span>
            </h2>

            {/* Supporting Description */}
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
              Join over 200+ businesses running on iEYAL. Experience enterprise-grade reliability, Meta-sanctioned security, and automated workflows out of the box.
            </p>

            {/* Prominent Button Pairings */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Button
                to="/contact"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto rounded-full px-10 py-5 bg-white text-ink hover:bg-slate-100 font-bold shadow-xl text-base group"
                magnetic
              >
                <span>Book an Architectural Demo</span>
                <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Button>

              <Button
                to="/contact?type=sales"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-full px-10 py-5 border-white/30 text-white hover:bg-white/10 font-bold backdrop-blur-md text-base"
                magnetic
              >
                <MessageSquare size={18} />
                <span>Talk to Sales Engineering</span>
              </Button>
            </div>

            {/* Instant Trust Badges Footer */}
            <div className="pt-10 mt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center font-mono text-xs text-white/80">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 size={15} className="text-emerald-300" />
                <span>14-Day Free Trial Available</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck size={15} className="text-emerald-300" />
                <span>Meta Business Partner Access</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Zap size={15} className="text-amber-300" />
                <span>Zero Setup Bureaucracy</span>
              </div>
            </div>

          </div>

        </AnimatedSection>

      </Container>
    </Section>
  )
}
