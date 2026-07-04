import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ShoppingCart, Award, CheckSquare, ArrowRight, Layers, Shield, Zap, Activity, CheckCircle2, Terminal } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

interface ProductNode {
  id: string
  name: string
  role: string
  status: 'Live' | 'Beta'
  description: string
  icon: typeof MessageSquare
  color: string
  metric: string
  metricLabel: string
  telemetry: string
}

const productNodes: ProductNode[] = [
  {
    id: 'ownchat',
    name: 'Ownchat',
    role: 'WhatsApp CRM & Automation',
    status: 'Live',
    description: 'Turns WhatsApp into a shared team inbox with automated workflows, instant routing, and broadcast campaigns.',
    icon: MessageSquare,
    color: 'from-blue-600 to-indigo-600 text-blue-500 bg-blue-500/10 border-blue-500/30',
    metric: '< 2 min',
    metricLabel: 'Average Response Time',
    telemetry: 'ROUTING_ENGINE_ACTIVE // 10,000+ MSGS/HR',
  },
  {
    id: 'owncart',
    name: 'Owncart',
    role: 'In-Chat Commerce Storefront',
    status: 'Beta',
    description: 'Launch an instant online catalog where customers browse, add to cart, and complete checkout natively in WhatsApp.',
    icon: ShoppingCart,
    color: 'from-rose-600 to-pink-600 text-rose-500 bg-rose-500/10 border-rose-500/30',
    metric: '3.4x',
    metricLabel: 'Checkout Conversion Lift',
    telemetry: 'CATALOG_SYNC_ONLINE // ZERO_DROP_OFF',
  },
  {
    id: 'ownrewards',
    name: 'OwnRewards',
    role: 'Automated Loyalty & Referrals',
    status: 'Beta',
    description: 'Enrolls buyers into automated cashback, feedback loops, and referral rewards without extra staff effort.',
    icon: Award,
    color: 'from-purple-600 to-violet-600 text-purple-500 bg-purple-500/10 border-purple-500/30',
    metric: '+42%',
    metricLabel: 'Repeat Customer Retention',
    telemetry: 'CASHBACK_FLOWS_ACTIVE // AUTO_ENROLL',
  },
  {
    id: 'owntask',
    name: 'OwnTask',
    role: 'SLA Workflow & Fulfillment',
    status: 'Beta',
    description: 'Shared workflow board managing order fulfillment, SLA tracking, and team follow-ups behind the scenes.',
    icon: CheckSquare,
    color: 'from-emerald-600 to-teal-600 text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
    metric: '99.8%',
    metricLabel: 'SLA Fulfillment Rate',
    telemetry: 'KANBAN_DISPATCH_READY // ZERO_MISSING',
  },
]

export default function EcosystemShowcaseSection() {
  const [activeNodeId, setActiveNodeId] = useState<string>('ownchat')
  const activeNode = productNodes.find((n) => n.id === activeNodeId) || productNodes[0]

  return (
    <Section className="py-28 md:py-36 bg-[#141B34] text-white relative overflow-hidden select-none border-b border-white/10" id="ecosystem">
      {/* Architectural Blueprint Grid & Glow */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(140,29,64,0.25),transparent_70%)] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(117,98,228,0.2),transparent_70%)] blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-accent-400 font-mono text-xs md:text-sm mb-4 backdrop-blur-md">
              <Layers size={14} className="text-accent-400" />
              <span>Section 02 // Integrated Ecosystem</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-balance">
              Four Specialized Products. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-accent-400">
                One Connected Ecosystem.
              </span>
            </h2>

            <p className="mt-5 text-slate-300 text-lg sm:text-xl font-normal leading-relaxed text-balance">
              No more data silos or duct-taped integrations. Every iEYAL product is architected from scratch on the same core messaging engine.
            </p>
          </AnimatedSection>
        </div>

        {/* ORBITAL COMMAND DASHBOARD (Asymmetric Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Core Engine Monitor & Inspection Panel (5 Columns) */}
          <div className="lg:col-span-5 space-y-6 sticky top-28">
            <AnimatedSection>
              <div className="rounded-3xl bg-slate-900/90 backdrop-blur-2xl border border-white/15 p-6 md:p-8 shadow-2xl relative overflow-hidden">
                
                {/* Top Status Bar */}
                <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10 font-mono text-xs text-slate-400">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <Activity size={15} className="animate-pulse" />
                    <span>ENGINE_CORE // ONLINE</span>
                  </div>
                  <span>API_SYNC_V2</span>
                </div>

                {/* Active Product Showcase */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeNode.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${activeNode.color.split(' ')[0]} ${activeNode.color.split(' ')[1]} text-white flex items-center justify-center shadow-lg font-bold`}>
                          <activeNode.icon size={26} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="font-display text-2xl font-bold text-white tracking-tight">{activeNode.name}</h3>
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase border ${
                              activeNode.status === 'Live' 
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                                : 'bg-purple-500/20 text-purple-300 border-purple-500/40'
                            }`}>
                              {activeNode.status}
                            </span>
                          </div>
                          <div className="text-xs font-mono text-accent-400 mt-0.5">{activeNode.role}</div>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                      {activeNode.description}
                    </p>

                    {/* Live Metric Display */}
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">{activeNode.metricLabel}</div>
                        <div className="font-display text-3xl font-extrabold text-white mt-1">{activeNode.metric}</div>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent-400">
                        <Zap size={20} />
                      </div>
                    </div>

                    {/* Telemetry Output */}
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10 font-mono text-[11px] text-slate-400 flex items-center gap-2">
                      <Terminal size={14} className="text-accent-400 shrink-0" />
                      <span className="truncate">{activeNode.telemetry}</span>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-2">
                      <Button
                        to={`/products#${activeNode.id}`}
                        variant="primary"
                        size="md"
                        className="w-full rounded-full font-semibold shadow-md justify-between px-6"
                        magnetic
                      >
                        <span>Explore {activeNode.name} Deep Dive</span>
                        <ArrowRight size={16} />
                      </Button>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Architectural Note */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Shield size={14} className="text-emerald-400" />
                    <span>Meta Sanctioned API</span>
                  </span>
                  <span className="font-mono">PORT_443_SECURE</span>
                </div>

              </div>
            </AnimatedSection>
          </div>

          {/* RIGHT COLUMN: Staggered Interactive Product Nodes (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 relative">
            
            {productNodes.map((node, index) => {
              const Icon = node.icon
              const isSelected = activeNodeId === node.id

              return (
                <AnimatedSection
                  key={node.id}
                  delay={index * 0.1}
                  className={`h-full ${index % 2 === 1 ? 'sm:translate-y-6' : ''}`}
                >
                  <motion.div
                    onClick={() => setActiveNodeId(node.id)}
                    onMouseEnter={() => setActiveNodeId(node.id)}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className={`h-full cursor-pointer rounded-3xl p-6 md:p-8 transition-all duration-300 flex flex-col justify-between border ${
                      isSelected
                        ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-accent-400 shadow-[0_0_30px_rgba(140,29,64,0.3)] ring-1 ring-accent-400/50 scale-[1.02]'
                        : 'bg-slate-900/60 hover:bg-slate-900/90 border-white/10 hover:border-white/25 shadow-card'
                    }`}
                  >
                    <div>
                      {/* Node Header */}
                      <div className="flex items-center justify-between mb-6">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${node.color.split(' ')[0]} ${node.color.split(' ')[1]} text-white flex items-center justify-center shadow-md font-bold`}>
                          <Icon size={22} />
                        </div>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border ${
                          node.status === 'Live'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                            : 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                        }`}>
                          {node.status}
                        </span>
                      </div>

                      {/* Title & Role */}
                      <div className="text-xs font-mono text-accent-400 uppercase tracking-wider mb-1">
                        {node.role}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mb-3">
                        {node.name}
                      </h3>

                      <p className="text-sm text-slate-300 leading-relaxed font-normal mb-6">
                        {node.description}
                      </p>
                    </div>

                    {/* Node Footer Indicator */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <CheckCircle2 size={14} className={isSelected ? 'text-accent-400' : 'text-slate-500'} />
                        <span>{node.metricLabel.split(' ')[0]} Verified</span>
                      </span>
                      <span className={`font-bold ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                        {node.metric}
                      </span>
                    </div>
                  </motion.div>
                </AnimatedSection>
              )
            })}

          </div>

        </div>

      </Container>
    </Section>
  )
}
