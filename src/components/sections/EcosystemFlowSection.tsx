import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ShoppingCart, Award, CheckSquare, TrendingUp, ArrowRight, Sparkles, CheckCircle2, Zap, Terminal, Activity } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { ecosystemSteps } from '@/data/ecosystem'

export default function EcosystemFlowSection() {
  const [activeStepNum, setActiveStepNum] = useState<number>(1)
  const activeStep = ecosystemSteps.find((s) => s.stepNumber === activeStepNum) || ecosystemSteps[0]

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return MessageSquare
      case 'ShoppingCart': return ShoppingCart
      case 'Award': return Award
      case 'CheckSquare': return CheckSquare
      case 'TrendingUp': return TrendingUp
      default: return MessageSquare
    }
  }

  const getStepColor = (stepNum: number) => {
    switch (stepNum) {
      case 1: return 'from-blue-600 to-indigo-600 border-blue-500/30 bg-blue-500/10 text-blue-500'
      case 2: return 'from-rose-600 to-pink-600 border-rose-500/30 bg-rose-500/10 text-rose-500'
      case 3: return 'from-purple-600 to-violet-600 border-purple-500/30 bg-purple-500/10 text-purple-500'
      case 4: return 'from-emerald-600 to-teal-600 border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
      case 5: return 'from-amber-500 to-orange-600 border-amber-500/30 bg-amber-500/10 text-amber-500'
      default: return 'from-accent to-accent-600 border-accent/30 bg-accent/10 text-accent'
    }
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="ecosystem-flow">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(117,98,228,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent animate-pulse" />
              <span>Section 04 // How Everything Works Together</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              One Conversation. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Infinite Growth.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              See how all four products work together in a single customer interaction. Here is what happens when a customer sends a WhatsApp message to an iEYAL-powered business:
            </p>
          </AnimatedSection>
        </div>

        {/* INTERACTIVE MULTI-STAGE PIPELINE DIAGRAM */}
        <div className="relative mt-12">
          
          {/* Connecting data highway line across desktop */}
          <div className="hidden lg:block absolute top-16 left-16 right-16 h-1 bg-surface-200 border-t border-b border-border z-0">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500"
              initial={{ width: '0%' }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 relative z-10">
            {ecosystemSteps.map((step, index) => {
              const Icon = getStepIcon(step.iconName)
              const colorStyle = getStepColor(step.stepNumber)
              const isSelected = activeStepNum === step.stepNumber

              return (
                <AnimatedSection
                  key={step.id}
                  delay={index * 0.1}
                >
                  <motion.div
                    onClick={() => setActiveStepNum(step.stepNumber)}
                    onMouseEnter={() => setActiveStepNum(step.stepNumber)}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className={`cursor-pointer rounded-2xl p-5 transition-all duration-200 border flex flex-col justify-between ${
                      isSelected 
                        ? 'bg-white shadow-elevated border-accent/60 ring-2 ring-accent/20 scale-[1.03]' 
                        : 'bg-white/80 hover:bg-white shadow-card border-border hover:border-border-strong'
                    }`}
                  >
                    <div>
                      {/* Step Header: Number + Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${colorStyle.split(' ')[0]} ${colorStyle.split(' ')[1]} text-white flex items-center justify-center shadow-md font-bold`}>
                          <Icon size={20} />
                        </div>
                        <div className={`w-7 h-7 rounded-full font-mono font-bold text-xs flex items-center justify-center border ${
                          isSelected ? 'bg-accent text-white border-accent' : 'bg-surface-200 text-ink border-border'
                        }`}>
                          0{step.stepNumber}
                        </div>
                      </div>

                      {/* Product & Title */}
                      <div className="text-[11px] font-bold uppercase tracking-wider text-accent font-mono mb-1">
                        {step.product}
                      </div>
                      <h3 className="font-display text-base font-bold text-ink leading-snug">
                        {step.title}
                      </h3>
                    </div>

                    {/* Active Indicator Pulse */}
                    <div className="mt-4 pt-3 border-t border-border/80 flex items-center justify-between text-[11px] font-mono">
                      <span className={isSelected ? 'text-accent font-bold' : 'text-ink-muted'}>
                        {isSelected ? '● ACTIVE_STAGE' : '○ Click to Inspect'}
                      </span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              )
            })}
          </div>
        </div>

        {/* DYNAMIC ARCHITECTURAL INSPECTION PANEL */}
        <AnimatedSection delay={0.2} className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="rounded-[2rem] bg-gradient-to-br from-slate-900 to-[#141B34] text-white p-8 md:p-12 shadow-2xl border border-slate-800 relative overflow-hidden"
            >
              {/* Top Telemetry Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-2.5 text-emerald-400 font-bold">
                  <Activity size={16} className="animate-pulse" />
                  <span>PIPELINE_STAGE_0{activeStep.stepNumber} // {activeStep.product.toUpperCase()}</span>
                </div>
                <span>AUTOMATED_ROUTING // ZERO_LATENCY</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                
                {/* Left: Step Breakdown (7 Cols) */}
                <div className="md:col-span-7 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-accent-400 font-mono text-xs">
                    <Zap size={13} />
                    <span>Stage 0{activeStep.stepNumber} Execution Specification</span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight leading-snug">
                    {activeStep.title}
                  </h3>

                  <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                    {activeStep.explanation}
                  </p>

                  <div className="pt-2 flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Terminal size={14} className="text-accent-400" />
                    <span>BACKEND_TRIGGER: AUTO_EXECUTE_{activeStep.product.toUpperCase()}_FLOW</span>
                  </div>
                </div>

                {/* Right: Verified Outcome Card (5 Cols) */}
                <div className="md:col-span-5 rounded-3xl bg-white/5 border border-white/15 p-6 md:p-8 space-y-4 backdrop-blur-xl">
                  <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                    <CheckCircle2 size={16} />
                    <span>Verified Business Outcome</span>
                  </div>

                  <div className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    &ldquo;{activeStep.outcome}&rdquo;
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span>SLA Guarantee</span>
                    <span className="font-mono text-white font-bold">100% Automated</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </AnimatedSection>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3} className="mt-14 text-center">
          <Button to="/products" variant="primary" size="lg" className="rounded-full px-8 shadow-md" magnetic>
            <span>Explore the Full Ecosystem Architecture</span>
            <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Button>
        </AnimatedSection>

      </Container>
    </Section>
  )
}
