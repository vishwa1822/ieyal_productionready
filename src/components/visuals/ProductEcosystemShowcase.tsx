import { useState, useEffect, useRef, MouseEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageSquare,
  ShoppingCart,
  Award,
  CheckSquare,
  Bell,
  CheckCircle2,
  Activity,
  TrendingUp,
  Zap,
  Shield,
  Layers
} from 'lucide-react'

interface ProductTheme {
  primary: string
  accent: string
  glow: string
  badgeBg: string
  ambientGlow: string
}

interface ProductDetails {
  id: string
  name: string
  subtitle: string
  description: string
  stats: { value: string; label: string }
  notification: { title: string; desc: string; time: string }
  automation: { rule: string; trigger: string }
  analytics: { label: string; graphValues: number[] }
  workflow: { task: string; state: string }
  theme: ProductTheme
}

const products: ProductDetails[] = [
  {
    id: 'ownchat',
    name: 'OwnChat',
    subtitle: 'WhatsApp AI Agent Platform',
    description: 'Autonomous multi-agent inbox synchronizing chats.',
    stats: { value: '45.2k', label: 'Conversations Flowing' },
    notification: { title: 'Broadcast Campaign Synced', desc: 'Sent template code to 1,240 clients.', time: 'Just now' },
    automation: { rule: 'If message matches keyword', trigger: 'Route to Support AI Queue' },
    analytics: { label: 'Message Volume (Last 24h)', graphValues: [40, 60, 50, 75, 95, 80, 110, 105, 120] },
    workflow: { task: 'Verify Meta Business API', state: 'Active' },
    theme: {
      primary: '#10B981',
      accent: 'text-emerald-500',
      glow: 'rgba(16,185,129,0.06)',
      badgeBg: 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/15',
      ambientGlow: 'rgba(16,185,129,0.08)'
    }
  },
  {
    id: 'owncart',
    name: 'OwnCart',
    subtitle: 'Commerce & Orders Sync Console',
    description: 'Instant checkout gateway routing sales transactions.',
    stats: { value: '₹1,48,200', label: 'Sales Processed Today' },
    notification: { title: 'Payment Reconciled', desc: 'Order #1809 marked as fully paid.', time: '1m ago' },
    automation: { rule: 'If checkout paid in full', trigger: 'Generate PDF Invoice & Sync Log' },
    analytics: { label: 'Revenue Intake (Hourly peaks)', graphValues: [30, 45, 60, 50, 85, 70, 95, 90, 115] },
    workflow: { task: 'Route gateway payouts', state: 'Completed' },
    theme: {
      primary: '#8C1D40',
      accent: 'text-[#8C1D40]',
      glow: 'rgba(140,29,64,0.06)',
      badgeBg: 'bg-[#8C1D40]/10 text-[#8C1D40] border border-[#8C1D40]/15',
      ambientGlow: 'rgba(140,29,64,0.08)'
    }
  },
  {
    id: 'ownrewards',
    name: 'OwnRewards',
    subtitle: 'Fintech Loyalty & XP Engine',
    description: 'Cashback triggers and points multiplier ledgers.',
    stats: { value: '124.8k', label: 'Active Loyalty Members' },
    notification: { title: 'Tier Upgrade Triggered', desc: 'User #4820 promoted to Platinum Level.', time: '2m ago' },
    automation: { rule: 'If member points > 10,000 XP', trigger: 'Unlock Cashback Multipliers' },
    analytics: { label: 'XP Claim Frequency', graphValues: [50, 40, 60, 75, 65, 80, 100, 90, 110] },
    workflow: { task: 'Sync wallet points API', state: 'Syncing' },
    theme: {
      primary: '#7562E0',
      accent: 'text-[#7562E0]',
      glow: 'rgba(117,98,224,0.06)',
      badgeBg: 'bg-[#7562E0]/10 text-[#7562E0] border border-[#7562E0]/15',
      ambientGlow: 'rgba(117,98,224,0.08)'
    }
  },
  {
    id: 'owntask',
    name: 'OwnTask',
    subtitle: 'Productivity & Burndown Board',
    description: 'Kanban sprints and automated status updates.',
    stats: { value: '99.8%', label: 'Sprint Burndown Target' },
    notification: { title: 'DB Indexes Refactored', desc: 'Database querying lag reduced by 40%.', time: '3m ago' },
    automation: { rule: 'If task status is Done', trigger: 'Dispatch notification webhook' },
    analytics: { label: 'Sprint Burndown Velocity', graphValues: [95, 80, 70, 55, 45, 30, 20, 10, 0] },
    workflow: { task: 'Verify Slack webhook sync', state: 'Completed' },
    theme: {
      primary: '#3B82F6',
      accent: 'text-blue-500',
      glow: 'rgba(59,130,246,0.06)',
      badgeBg: 'bg-blue-500/10 text-blue-600 border border-blue-500/15',
      ambientGlow: 'rgba(59,130,246,0.08)'
    }
  }
]

export default function ProductEcosystemShowcase() {
  const [activeIndex, setActiveIndex] = useState(3)
  const [autoplay, setAutoplay] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 })
  const timerRef = useRef<any>(null)

  useEffect(() => {
    if (autoplay) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % products.length)
      }, 3000)
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [autoplay])

  const handleMouseMove = (e: MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }

  const handleMouseLeave = () => {
    setMousePos({ x: -1000, y: -1000 })
    setAutoplay(true)
  }

  const activeProduct = products[activeIndex]

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setAutoplay(false)}
      className="relative w-full max-w-4xl aspect-[16/11] flex items-center justify-center select-none z-10"
    >
      {/* Ambient background glow shifting dynamically with active theme */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-1000 blur-[90px] z-0 rounded-full scale-95"
        style={{
          background: `radial-gradient(circle, ${activeProduct.theme.ambientGlow} 0%, transparent 70%)`
        }}
      />

      {/* Mouse cursor spotlight highlight */}
      <div
        className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300 opacity-0 hover:opacity-100"
        style={{
          background: `radial-gradient(260px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)`,
          mixBlendMode: 'overlay'
        }}
      />

      {/* Workspace Selector Tabs bar at the top center of the showcase */}
      <div className="absolute top-[-30px] left-1/2 -translate-x-1/2 flex gap-1.5 z-40 bg-white/40 border border-slate-200/50 rounded-full p-1 backdrop-blur-md">
        {products.map((prod, idx) => {
          const isActive = idx === activeIndex
          return (
            <button
              key={prod.id}
              onClick={() => {
                setActiveIndex(idx)
                setAutoplay(false)
              }}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider transition-all duration-300 ${isActive
                ? 'bg-white text-slate-900 shadow-small'
                : 'text-slate-500 hover:text-slate-800'
                }`}
            >
              <span>{prod.name}</span>
              {isActive && (
                <span
                  className="h-1 w-1 rounded-full ml-0.5"
                  style={{ backgroundColor: prod.theme.primary }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* 1. CENTRAL DESKTOP DASHBOARD (Base Layer - Middle Depth) */}
      <motion.div
        layout
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-[82%] aspect-[16/10] rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur-md shadow-elevated relative overflow-hidden z-20 flex flex-col"
      >
        {/* Browser Top Chrome Controls */}
        <div className="flex items-center justify-between border-b border-slate-200/40 bg-white/40 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            <span className="ml-2 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
              {activeProduct.name} Command Center
            </span>
          </div>
          <div className="flex items-center gap-2 border border-slate-200/40 rounded-full px-2 py-0.5 bg-white/50">
            <Shield size={10} className="text-slate-400" />
            <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">Enterprise Stack</span>
          </div>
        </div>

        {/* Dashboard inner flex panels */}
        <div className="flex-1 flex text-[10px] text-slate-600 min-h-0">
          {/* Vertical Sidebar */}
          <div className="w-12 border-r border-slate-200/40 p-2 space-y-3.5 flex flex-col items-center bg-slate-50/20">
            <div className="h-7 w-7 rounded-lg bg-slate-100 flex items-center justify-center mb-1 border border-slate-200/50">
              <Layers size={13} className="text-slate-400" />
            </div>
            {[
              { icon: MessageSquare, id: 0, theme: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/15' },
              { icon: ShoppingCart, id: 1, theme: 'bg-rose-500/10 text-[#8C1D40] border border-rose-500/15' },
              { icon: Award, id: 2, theme: 'bg-purple-500/10 text-[#7562E0] border border-purple-500/15' },
              { icon: CheckSquare, id: 3, theme: 'bg-blue-500/10 text-blue-500 border border-blue-500/15' }
            ].map((item, idx) => {
              const Icon = item.icon
              const isSelected = activeIndex === item.id
              return (
                <div
                  key={idx}
                  className={`h-6 w-6 rounded-md flex items-center justify-center transition-all duration-300 ${isSelected ? item.theme : 'bg-white/40 border border-slate-200/40 text-slate-400'
                    }`}
                >
                  <Icon size={12} />
                </div>
              )
            })}
          </div>

          {/* Main workspace layout */}
          <div className="flex-1 p-4 flex flex-col justify-between bg-transparent min-h-0">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div>
                <h4 className="font-bold text-slate-900 text-xs">{activeProduct.subtitle}</h4>
                <p className="text-[8px] text-slate-400">{activeProduct.description}</p>
              </div>
              <span className="rounded-full bg-emerald-50/60 px-2 py-0.5 text-[8px] font-bold text-emerald-600 border border-emerald-100 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Linked Nodes
              </span>
            </div>

            {/* Custom Interactive view grid depending on active product index */}
            <div className="grid grid-cols-2 gap-3 flex-1 items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="col-span-2 grid grid-cols-2 gap-3"
                >
                  {/* Left Data Column */}
                  <div className="border border-slate-200/50 rounded-xl p-3 bg-white/60 shadow-small flex flex-col justify-between h-28">
                    <div>
                      <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold block">{activeProduct.stats.label}</span>
                      <span className="text-sm font-extrabold text-slate-950 mt-1 block">{activeProduct.stats.value}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[8px] text-slate-400 font-bold uppercase tracking-wider">
                      <Activity size={10} className="text-emerald-500 animate-pulse" />
                      <span>Live stream log active</span>
                    </div>
                  </div>

                  {/* Right Data Column */}
                  <div className="border border-slate-200/50 rounded-xl p-3 bg-white/60 shadow-small flex flex-col justify-between h-28">
                    <span className="text-[8px] uppercase tracking-wider text-slate-400 font-semibold block">Ecosystem Health</span>
                    <div className="flex items-center gap-1.5 bg-slate-50/60 rounded-lg p-2 border border-slate-100">
                      <div className="h-2 w-2 rounded-full bg-[#10B981] animate-ping" />
                      <span className="font-bold text-slate-800">99.99% Node Uptime</span>
                    </div>
                    <span className="text-[7px] text-slate-400">All data pipelines verified</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. TABLET MOCKUP (Offset Overlapping Left - OwnTask Kanban Board) */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[46%] aspect-[4/3] rounded-lg border border-slate-200/50 bg-white/80 backdrop-blur-md shadow-elevated left-[-6%] bottom-[4%] overflow-hidden z-30"
      >
        {/* Tablet Header */}
        <div className="flex items-center justify-between border-b border-slate-200/40 bg-white/40 px-3 py-2">
          <span className="text-[8px] font-bold text-slate-900 flex items-center gap-1">
            <CheckSquare size={10} className="text-blue-500" />
            OwnTask Workspace
          </span>
          <div className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        </div>

        {/* Task Columns */}
        <div className="p-3 grid grid-cols-2 gap-2 text-[8px] h-full bg-transparent">
          <div className="space-y-1.5">
            <div className="text-[7px] font-bold text-slate-400 uppercase tracking-wider">In Progress</div>
            <div className="border border-slate-200/50 p-1.5 rounded bg-white/50 space-y-1">
              <span className="font-semibold text-slate-800 block">Configure Auto-sync</span>
              <div className="h-1 w-3/4 rounded bg-slate-200" />
            </div>
            <div className="border border-slate-200/50 p-1.5 rounded bg-white/50 space-y-1">
              <span className="font-semibold text-slate-800 block">Setup Webhooks</span>
              <div className="h-1 w-1/2 rounded bg-slate-200" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[7px] font-bold text-slate-400 uppercase tracking-wider">Completed</div>
            <div className="border border-emerald-100 p-1.5 rounded bg-emerald-50/40 space-y-1">
              <span className="font-semibold text-emerald-800 block">OwnCart APIs</span>
              <span className="text-[6px] text-emerald-700 font-medium px-1 py-0.5 rounded bg-emerald-100 w-fit block">Verified</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 3. FLOATING ANALYTICS PANEL (Top-Right Offset - Foreground Depth) */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[28%] border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated right-[-6%] top-[-8%] z-30"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-3">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={11} className="text-slate-400" />
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Metrics Monitor</span>
          </div>
          <span className="text-[7px] text-slate-400">24h sync</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-3"
          >
            <span className="text-[9px] font-bold text-slate-800 block">
              {activeProduct.analytics.label}
            </span>

            {/* active analytics bars */}
            <div className="h-16 flex items-end gap-1.5 mt-2">
              {activeProduct.analytics.graphValues.map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 bg-slate-100 rounded-t-sm relative overflow-hidden"
                  style={{ height: `${val}%` }}
                >
                  <div
                    className="absolute inset-0 transition-colors duration-1000"
                    style={{ backgroundColor: activeProduct.theme.primary, opacity: 0.25 }}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 4. FLOATING AUTOMATION PANEL (Bottom-Right Offset - Foreground Depth) */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[26%] border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-elevated right-[-3%] bottom-[-5%] z-30"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-2 mb-3">
          <Zap size={11} className="text-amber-500 animate-pulse" />
          <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Automation Rule</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-3 text-[10px]"
          >
            <div>
              <span className="text-[8px] text-slate-400 uppercase tracking-wider font-semibold">Event Trigger</span>
              <p className="font-bold text-slate-800 mt-0.5">{activeProduct.automation.rule}</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[7px] text-slate-400 uppercase tracking-wider block">Action Dispatch</span>
              <p className="text-[9px] text-slate-600 font-semibold mt-0.5">{activeProduct.automation.trigger}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 5. FLOATING SYSTEM NOTIFICATIONS (Top-Left Offset - Foreground Depth) */}
      <motion.div
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[25%] border border-white/40 bg-white/80 backdrop-blur-md rounded-2xl p-3 shadow-elevated left-[-8%] top-[12%] z-30"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-2 mb-2">
          <div className="flex items-center gap-1.5">
            <Bell size={10} className="text-slate-400" />
            <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">Activity Feed</span>
          </div>
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="space-y-1 text-[9px]"
          >
            <div className="flex justify-between items-center font-bold text-slate-800">
              <span>{activeProduct.notification.title}</span>
              <span className="text-[7px] text-slate-400">{activeProduct.notification.time}</span>
            </div>
            <p className="text-slate-400 leading-normal">{activeProduct.notification.desc}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 6. FLOATING WORKFLOW WIDGET (Bottom-Center Offset - Foreground Depth) */}
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-[22%] border border-white/40 bg-white/85 backdrop-blur-md rounded-2xl p-3 shadow-elevated bottom-[-9%] left-[30%] z-30"
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-1.5 mb-2">
          <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider">Deployment status</span>
          <span className="text-[7px] text-emerald-600 font-semibold px-1 rounded bg-emerald-50 border border-emerald-100">Live</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex items-center justify-between text-[10px]"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
              <span className="font-semibold text-slate-800 truncate">{activeProduct.workflow.task}</span>
            </div>
            <span className="text-[8px] text-slate-400 font-bold shrink-0">{activeProduct.workflow.state}</span>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
