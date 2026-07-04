import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, ShoppingCart, Award, CheckSquare, ArrowRight, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react'
import { Section, Button, Badge } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

interface Product {
  id: string
  name: string
  subtitle: string
  description: string
  features: string[]
  stats: { label: string; value: string }
  theme: {
    accent: string
    bgGlow: string
    borderColor: string
    badgeBg: string
    glow: string
    primary: string
  }
}

const productsData: Product[] = [
  {
    id: 'ownchat',
    name: 'OwnChat',
    subtitle: 'Enterprise WhatsApp Platform',
    description: 'Transform client communication with official WhatsApp API integration, shared multi-agent inboxes, and smart AI automation agents.',
    features: [
      'Multi-Agent Inbox and Live Queue routing',
      'Intelligent WhatsApp Broadcast automation flows',
      'Meta Verification integration support',
      'Conversational AI chatbots with human agent handoff',
    ],
    stats: { label: 'Active chats', value: '45.2k' },
    theme: {
      accent: 'text-emerald-500',
      bgGlow: 'from-emerald-500/10 via-transparent',
      borderColor: 'group-hover:border-emerald-500/20',
      badgeBg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      glow: 'rgba(16,185,129,0.06)',
      primary: '#10B981',
    }
  },
  {
    id: 'owncart',
    name: 'OwnCart',
    subtitle: 'Enterprise Commerce Suite',
    description: 'Launch premium checkout channels, manage multi-store channels, and synchronize real-time sales pipelines globally.',
    features: [
      'Ultra-fast localized Checkout pipeline integrations',
      'Global inventory sync and API stock alerts',
      'Multi-store revenue reconciliation dashboards',
      'Strategic payment gateway auto-routing triggers',
    ],
    stats: { label: 'Daily orders', value: '8.4k' },
    theme: {
      accent: 'text-[#8C1D40]',
      bgGlow: 'from-[#8C1D40]/10 via-transparent',
      borderColor: 'group-hover:border-[#8C1D40]/20',
      badgeBg: 'bg-[#8C1D40]/10 text-[#8C1D40] border-[#8C1D40]/20',
      glow: 'rgba(140,29,64,0.06)',
      primary: '#8C1D40',
    }
  },
  {
    id: 'ownrewards',
    name: 'OwnRewards',
    subtitle: 'Customer Loyalty Platform',
    description: 'Drive high repeat transactions using loyalty rewards, customizable points wallets, and tailored coupon structures.',
    features: [
      'Cashback and tiered Loyalty points sync protocols',
      'Custom Coupon code generators and claim metrics',
      'Wallet APIs for merchant app integrations',
      'Customer tier rules and automatic loyalty upgrade systems',
    ],
    stats: { label: 'Members active', value: '124k' },
    theme: {
      accent: 'text-[#7562E0]',
      bgGlow: 'from-[#7562E0]/10 via-transparent',
      borderColor: 'group-hover:border-[#7562E0]/20',
      badgeBg: 'bg-[#7562E0]/10 text-[#7562E0] border-[#7562E0]/20',
      glow: 'rgba(117,98,224,0.06)',
      primary: '#7562E0',
    }
  },
  {
    id: 'owntask',
    name: 'OwnTask',
    subtitle: 'Workflow & Sprint Platform',
    description: 'Empower project squads to prioritize work schedules, coordinate sprint backlogs, and run automated alerts.',
    features: [
      'Interactive Kanban board sprint cards',
      'Sprint burndown tracking analytics graphs',
      'Cross-department task assignment nodes',
      'Automated slack/email status reporting flows',
    ],
    stats: { label: 'Tasks completed', value: '99.8%' },
    theme: {
      accent: 'text-blue-500',
      bgGlow: 'from-blue-500/10 via-transparent',
      borderColor: 'group-hover:border-blue-500/20',
      badgeBg: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      glow: 'rgba(59,130,246,0.06)',
      primary: '#3B82F6',
    }
  }
]

export default function ProductsPreview() {
  const [activeIndex, setActiveIndex] = useState(3)
  const [autoplay, setAutoplay] = useState(true)
  const timerRef = useRef<any>(null)

  useEffect(() => {
    if (autoplay) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % productsData.length)
      }, 3000)
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [autoplay])

  const activeProduct = productsData[activeIndex]

  return (
    <Section className="relative overflow-hidden bg-surface-50 py-24 md:py-32" id="ecosystem">
      {/* Background Soft mesh textures */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 transition-all duration-1000 ease-in-out"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${activeProduct.theme.glow}, transparent 70%)`
          }}
        />
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
      </div>

      <div className="relative grid items-center gap-16 lg:grid-cols-12 z-10">
        {/* Left Side Content - ~40% width (5 columns out of 12) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <AnimatedSection>
            {/* Header Title Section */}
            <div className="mb-8">
              <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-accent-400">
                <span className="h-px w-6 bg-accent-400/60" />
                Product Ecosystem
              </span>
              <h2 className="font-display text-display-sm md:text-display-md font-bold text-ink leading-tight">
                One unified platform
              </h2>
            </div>

            {/* Custom Interactive Chips */}
            <div
              className="flex flex-wrap gap-2 mb-8"
              onMouseEnter={() => setAutoplay(false)}
              onMouseLeave={() => setAutoplay(true)}
            >
              {productsData.map((prod, idx) => {
                const Icon = idx === 0 ? MessageSquare : idx === 1 ? ShoppingCart : idx === 2 ? Award : CheckSquare
                const isActive = idx === activeIndex
                return (
                  <button
                    key={prod.id}
                    onClick={() => {
                      setActiveIndex(idx)
                      setAutoplay(false)
                    }}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-300 ${isActive
                        ? 'bg-white border-[#C48B5A]/35 text-ink shadow-[0_4px_12px_rgba(196,139,90,0.06)]'
                        : 'bg-white/40 border-slate-200/40 text-slate-500 hover:bg-white/80'
                      }`}
                  >
                    <Icon size={14} className={isActive ? prod.theme.accent : 'text-slate-400'} />
                    <span>{prod.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeUnderlineDot"
                        className="h-1 w-1 rounded-full bg-[#C48B5A] ml-0.5"
                      />
                    )}
                  </button>
                )
              })}
            </div>

            {/* Main Active Description */}
            <div className="min-h-[290px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div>
                    <Badge className={activeProduct.theme.badgeBg}>{activeProduct.subtitle}</Badge>
                    <p className="text-sm text-ink-secondary leading-relaxed mt-4">
                      {activeProduct.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {activeProduct.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-ink-secondary">
                        <span className={`inline-flex h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${activeProduct.theme.accent.replace('text-', 'bg-')}`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* minor metrics summary */}
                  <div className="flex gap-4 items-center pt-2">
                    <div className="rounded-xl border border-slate-200/50 bg-white/60 px-4 py-2 text-left">
                      <span className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">{activeProduct.stats.label}</span>
                      <span className="block text-base font-bold text-ink mt-0.5">{activeProduct.stats.value}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live Synced</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Action Buttons */}
              <div className="mt-8 pt-4 flex items-center gap-4">
                <Button to="/products" variant="primary" magnetic>
                  Explore {activeProduct.name}
                  <ArrowRight size={14} className="ml-1" />
                </Button>
                <Button to="/contact" variant="secondary" magnetic>
                  Request Demo
                </Button>
              </div>
            </div>

            {/* Fixed Small Trust credentials */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200/60 pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">99.99% Uptime Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-slate-400" />
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Meta Certified Suite</span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Right Side Showcase - ~60% width (7 columns out of 12) */}
        <div
          className="lg:col-span-7 relative flex items-center justify-center min-h-[460px] cursor-default"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          {/* Accent radial glow below dashboard */}
          <div
            className="absolute inset-0 pointer-events-none transition-all duration-1000 blur-[80px] z-0 rounded-full"
            style={{
              background: `radial-gradient(circle, ${activeProduct.theme.glow} 0%, transparent 70%)`
            }}
          />

          {/* Main Dashboard Panel Frame */}
          <div className="relative border border-slate-200/60 bg-white/70 backdrop-blur-md rounded-2xl shadow-elevated w-full min-h-[420px] overflow-hidden flex flex-col z-10">
            {/* Header bar controls */}
            <div className="border-b border-slate-200/50 px-4 py-3 flex items-center justify-between bg-white/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                <span className="ml-2 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                  {activeProduct.name} Console
                </span>
              </div>
              <div className="flex items-center gap-2 border border-slate-200/50 rounded-full px-2 py-0.5 bg-white/50">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Production</span>
              </div>
            </div>

            {/* Dashboard Inner Workspace */}
            <div className="flex-1 flex min-h-[360px]">
              {/* Workspace Sidebar */}
              <div className="w-12 border-r border-slate-200/40 p-2 flex flex-col gap-3.5 items-center bg-slate-50/20">
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${activeIndex === 0 ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-small' : 'text-slate-400'}`}>
                  <MessageSquare size={15} />
                </span>
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${activeIndex === 1 ? 'bg-[#8C1D40]/10 text-[#8C1D40] border border-[#8C1D40]/20 shadow-small' : 'text-slate-400'}`}>
                  <ShoppingCart size={15} />
                </span>
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${activeIndex === 2 ? 'bg-[#7562E0]/10 text-[#7562E0] border border-[#7562E0]/20 shadow-small' : 'text-slate-400'}`}>
                  <Award size={15} />
                </span>
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${activeIndex === 3 ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20 shadow-small' : 'text-slate-400'}`}>
                  <CheckSquare size={15} />
                </span>
              </div>

              {/* Main Workspace Contents */}
              <div className="flex-1 p-5 relative overflow-hidden flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeIndex === 0 && (
                    <motion.div
                      key="ownchat"
                      initial={{ opacity: 0, scale: 0.98, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -5 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 flex flex-col gap-4"
                    >
                      {/* Campaign graph */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block">Messaging Broadcasts (Delivered vs Read)</span>
                        <div className="h-16 flex items-end gap-1 mt-2.5">
                          {[50, 65, 55, 80, 95, 85, 110, 115, 100, 125, 120, 135].map((val, idx) => (
                            <div key={idx} className="flex-1 bg-emerald-500/10 rounded-t-sm" style={{ height: `${val}%` }}>
                              <div className="w-full h-1/2 bg-emerald-500/25 rounded-t-sm" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Active queue inbox */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small flex-1 flex flex-col justify-between">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Active Conversation Inbox</span>
                          <span className="text-[8px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-bold">2 Agents Active</span>
                        </div>

                        <div className="mt-3 space-y-2 text-[11px] flex-1">
                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <div>
                              <span className="font-semibold text-ink">Apex Admin Support</span>
                              <p className="text-[10px] text-slate-400 mt-0.5">Is my cart synced?</p>
                            </div>
                            <span className="text-[8px] text-slate-400">Just now</span>
                          </div>

                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <div>
                              <span className="font-semibold text-ink">Nexus Support Flow</span>
                              <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-[10px] text-emerald-600 font-medium">AI Assistant is replying</span>
                                <span className="inline-flex gap-0.5 items-center">
                                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" />
                                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce delay-150" />
                                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce delay-300" />
                                </span>
                              </div>
                            </div>
                            <span className="text-[8px] text-slate-400">1m ago</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeIndex === 1 && (
                    <motion.div
                      key="owncart"
                      initial={{ opacity: 0, scale: 0.98, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -5 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 flex flex-col gap-4"
                    >
                      {/* Revenue analysis */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Live Revenue Engine</span>
                          <span className="text-xs font-bold text-ink">₹1,48,200</span>
                        </div>
                        <div className="h-16 flex items-end gap-1 mt-2.5">
                          {[35, 45, 60, 50, 80, 75, 95, 85, 110, 100, 125, 140].map((val, idx) => (
                            <div key={idx} className="flex-1 bg-rose-500/10 rounded-t-sm" style={{ height: `${val}%` }}>
                              <div className="w-full h-1/2 bg-[#8C1D40]/30 rounded-t-sm" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Orders history lists */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small flex-1 flex flex-col justify-between">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block pb-2 border-b border-slate-100">Live Orders Log</span>
                        <div className="mt-3 space-y-2 text-[10px] flex-1">
                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <span className="font-semibold text-slate-500">Order #1809 - Nexus Flow</span>
                            <span className="bg-rose-100 text-[#8C1D40] px-1.5 py-0.5 rounded-full font-bold">Processed</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <span className="font-semibold text-slate-500">Order #1808 - Zenith Retail</span>
                            <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full font-bold">Dispatched</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeIndex === 2 && (
                    <motion.div
                      key="ownrewards"
                      initial={{ opacity: 0, scale: 0.98, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -5 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 flex flex-col gap-4"
                    >
                      {/* Loyalty claims chart */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold">Loyalty Member Sync</span>
                          <span className="text-xs font-bold text-ink">92.4k Claims</span>
                        </div>
                        <div className="h-16 flex items-end gap-1 mt-2.5">
                          {[50, 40, 65, 75, 60, 85, 95, 80, 115, 105, 120, 135].map((val, idx) => (
                            <div key={idx} className="flex-1 bg-purple-500/10 rounded-t-sm" style={{ height: `${val}%` }}>
                              <div className="w-full h-1/2 bg-[#7562E0]/30 rounded-t-sm" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Loyalty Wallets */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small flex-1 flex flex-col justify-between">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block pb-2 border-b border-slate-100">Loyalty Wallet Balances</span>
                        <div className="mt-3 space-y-2 text-[10px] flex-1">
                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <span className="font-semibold text-slate-500">Member #4820 - Vertex Group</span>
                            <span className="text-[#7562E0] font-bold">12,500 XP Points</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white/40 border border-slate-100 rounded-lg">
                            <span className="font-semibold text-slate-500">Member #9012 - Prime Flow</span>
                            <span className="text-[#7562E0] font-bold">4,800 XP Points</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeIndex === 3 && (
                    <motion.div
                      key="owntask"
                      initial={{ opacity: 0, scale: 0.98, y: 5 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98, y: -5 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex-1 flex flex-col gap-4"
                    >
                      {/* Sprint burndown */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block">Sprint Velocity Curve</span>
                        <div className="h-16 flex items-end gap-1 mt-2.5">
                          {[90, 80, 75, 60, 55, 40, 35, 30, 20, 15, 5, 0].map((val, idx) => (
                            <div key={idx} className="flex-1 bg-blue-500/10 rounded-t-sm" style={{ height: `${val}%` }}>
                              <div className="w-full h-1/2 bg-blue-500/30 rounded-t-sm" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Kanban lists */}
                      <div className="border border-slate-200/50 bg-white/60 rounded-xl p-3.5 shadow-small flex-1 flex flex-col justify-between">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 font-semibold block pb-2 border-b border-slate-100">Sprint Kanban Board</span>
                        <div className="mt-3 grid grid-cols-2 gap-3 text-[10px] flex-1">
                          <div className="p-2.5 bg-blue-50/50 border border-blue-100 rounded-lg">
                            <span className="font-semibold text-slate-400 block uppercase text-[8px] tracking-wider">In Progress</span>
                            <span className="font-bold text-ink mt-1.5 block">API Gateway Setup</span>
                          </div>
                          <div className="p-2.5 bg-emerald-50/50 border border-emerald-100 rounded-lg relative overflow-hidden">
                            <div className="absolute right-2 top-2 text-emerald-500">
                              <CheckCircle2 size={12} className="animate-pulse" />
                            </div>
                            <span className="font-semibold text-emerald-600 block uppercase text-[8px] tracking-wider">Completed</span>
                            <span className="font-bold text-ink mt-1.5 block line-through">DB Indexes Sync</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Floating Companion Widget (Desktop/Tablet absolute layer) */}
          <div className="absolute top-[10%] right-[-10%] z-30 w-52 pointer-events-none md:block hidden animate-orb-float-slow">
            <AnimatePresence mode="wait">
              {activeIndex === 0 && (
                <motion.div
                  key="chat-float"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#10B981]" />
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">WhatsApp Phone View</span>
                  </div>
                  <div className="mt-3 bg-emerald-50/50 rounded-xl p-2.5 border border-emerald-100/50">
                    <span className="text-[9px] text-emerald-700 font-bold block">Broadcast Campaign</span>
                    <p className="text-[10px] text-ink mt-1">Hello! Get 15% off today.</p>
                    <span className="text-[8px] text-slate-400 block mt-1.5 text-right font-medium">Read ✓✓</span>
                  </div>
                </motion.div>
              )}

              {activeIndex === 1 && (
                <motion.div
                  key="cart-float"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#8C1D40]" />
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Live Revenue</span>
                  </div>
                  <div className="mt-3 bg-rose-50/50 rounded-xl p-2.5 border border-rose-100/50 flex justify-between items-center">
                    <div>
                      <span className="text-[9px] text-[#8C1D40] font-bold block">OwnCart Paid</span>
                      <span className="text-xs font-bold text-ink mt-0.5 block">₹8,450.00</span>
                    </div>
                    <span className="text-[8px] bg-[#8C1D40]/10 text-[#8C1D40] px-1.5 py-0.5 rounded-full font-bold">Dispatched</span>
                  </div>
                </motion.div>
              )}

              {activeIndex === 2 && (
                <motion.div
                  key="rewards-float"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-[#7562E0]" />
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Loyalty Wallet Card</span>
                  </div>
                  <div className="mt-3 bg-gradient-to-br from-[#7562E0] to-[#8C1D40] rounded-xl p-3 text-white">
                    <span className="text-[8px] uppercase tracking-wider text-white/70 block">Platinum Rewards</span>
                    <span className="text-sm font-bold block mt-1">₹4,250 Cashback</span>
                    <span className="text-[8px] block mt-1 opacity-70">Apex Retail Sync</span>
                  </div>
                </motion.div>
              )}

              {activeIndex === 3 && (
                <motion.div
                  key="task-float"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated"
                >
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Sprint Automation</span>
                  </div>
                  <div className="mt-3 bg-blue-50/50 rounded-xl p-2.5 border border-blue-100/50">
                    <span className="text-[9px] text-blue-700 font-bold block">Slack Integration Rule</span>
                    <p className="text-[10px] text-ink mt-1">If task is Done → Ping squad channel</p>
                    <span className="text-[8px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded-full font-bold block w-fit mt-1.5">Enabled</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </Section>
  )
}
