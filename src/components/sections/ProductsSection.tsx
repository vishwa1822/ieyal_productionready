import { useState } from 'react'
import { MessageSquare, ShoppingCart, Award, CheckSquare, ArrowRight, CheckCircle2, Send, Clock, Sparkles } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function ProductsSection() {
  const [chatInput, setChatInput] = useState<string>('')
  const [messages, setMessages] = useState([
    { sender: 'customer', text: 'Hi, can I check table availability for 8 PM tonight?', time: '7:42 PM' },
    { sender: 'bot', text: 'Hello! 🍽️ Yes, we have a table for 4 available at 8:00 PM. Would you like me to reserve it now?', time: '7:42 PM', auto: true },
  ])

  const handleSendMockMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim()) return
    const newMsg = { sender: 'customer', text: chatInput, time: 'Now' }
    setMessages([...messages, newMsg])
    setChatInput('')
    
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: '⚡ Auto-routed to Reservations desk! Agent Rahul is confirming your table now.', time: 'Now', auto: true }
      ])
    }, 600)
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="products">
      {/* Background radial lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Sparkles size={14} className="text-accent" />
              <span>Section 03 // The 4-Product Suite</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built for How Your Customers <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Already Message You.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              Four specialized products architected to turn conversations into revenue, retention, and operational order.
            </p>
          </AnimatedSection>
        </div>

        {/* ASYMMETRICAL BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* CARD 01: OWNCHAT — FLAGSHIP 2-COLUMN WIDE SPAN (8 Columns) */}
          <AnimatedSection className="lg:col-span-8 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-12 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 opacity-90" />
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-8">
              {/* Left Info (6 Cols) */}
              <div className="md:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg font-bold">
                    <MessageSquare size={26} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-3xl font-bold text-ink tracking-tight">Ownchat</h3>
                      <span className="text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider font-mono bg-emerald-500/10 text-emerald-700 border border-emerald-500/30">
                        Live
                      </span>
                    </div>
                    <div className="text-xs font-mono text-blue-600 font-semibold">WhatsApp CRM & Automation</div>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed font-normal">
                  Stop managing customers across personal phones. Ownchat brings drag-and-drop automation, shared team inbox routing, and broadcast campaigns directly into one dashboard connected to Meta&apos;s official API.
                </p>

                <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono text-ink-muted">
                  <span className="px-2.5 py-1 rounded bg-surface-200 border border-border">⚡ Instant Auto-Replies</span>
                  <span className="px-2.5 py-1 rounded bg-surface-200 border border-border">👥 Shared Team Inbox</span>
                  <span className="px-2.5 py-1 rounded bg-surface-200 border border-border">📢 Broadcast Campaigns</span>
                </div>
              </div>

              {/* Right: Interactive Live-Chat Simulator Mockup (6 Cols) */}
              <div className="md:col-span-6 rounded-3xl bg-slate-900 border border-slate-800 p-4 shadow-2xl text-white relative overflow-hidden">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-white font-bold">LIVE_INBOX_SIMULATOR</span>
                  </div>
                  <span>WhatsApp Business API</span>
                </div>

                {/* Chat Message Box */}
                <div className="space-y-3 max-h-56 overflow-y-auto pr-1 font-sans text-xs mb-3">
                  {messages.map((m, idx) => (
                    <div key={idx} className={`flex flex-col ${m.sender === 'customer' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-3 shadow-sm ${
                        m.sender === 'customer' 
                          ? 'bg-emerald-600 text-white rounded-br-none' 
                          : 'bg-slate-800 text-slate-100 rounded-bl-none border border-white/10'
                      }`}>
                        {m.auto && <div className="text-[10px] font-mono text-accent-400 font-bold mb-1">⚡ AUTO-ROUTED WORKFLOW</div>}
                        <div className="leading-relaxed">{m.text}</div>
                      </div>
                      <span className="text-[9px] text-slate-500 mt-1 px-1">{m.time}</span>
                    </div>
                  ))}
                </div>

                {/* Interactive Input Form */}
                <form onSubmit={handleSendMockMessage} className="flex items-center gap-2 pt-2 border-t border-white/10">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a test message..."
                    className="flex-1 bg-slate-800/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-accent-400 transition-colors"
                  />
                  <button type="submit" className="w-8 h-8 rounded-xl bg-accent text-white flex items-center justify-center hover:bg-accent-600 transition-colors shrink-0">
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>

            {/* Footer CTA */}
            <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                <CheckCircle2 size={15} />
                <span>Verified Outcome: No missed conversations, zero manual triage</span>
              </div>

              <Button to="/products#ownchat" variant="outline" size="md" className="rounded-full font-semibold border-border-strong group-hover:border-blue-600 group-hover:text-blue-600" magnetic>
                <span>Explore Ownchat Architecture</span>
                <ArrowRight size={16} />
              </Button>
            </div>
          </AnimatedSection>

          {/* CARD 02: OWNCART — HIGH CONVERSION COMMERCE (4 Columns) */}
          <AnimatedSection delay={0.1} className="lg:col-span-4 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 to-pink-600 opacity-90" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-600 to-pink-600 text-white flex items-center justify-center shadow-lg font-bold">
                  <ShoppingCart size={26} />
                </div>
                <span className="text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider font-mono bg-purple-500/10 text-purple-700 border border-purple-500/30">
                  Beta — Free Access
                </span>
              </div>

              <div className="text-xs font-mono text-rose-600 font-semibold mb-1">In-Chat Commerce</div>
              <h3 className="font-display text-2xl font-bold text-ink tracking-tight mb-3">Owncart</h3>

              <p className="text-sm text-ink-secondary leading-relaxed font-normal mb-6">
                Why force Indian customers to navigate cumbersome web storefronts and password logins? Owncart turns every WhatsApp chat into an instant checkout cart.
              </p>

              {/* Bespoke Cart Drawer Mockup */}
              <div className="p-4 rounded-2xl bg-surface-100 border border-border/80 shadow-inner space-y-3 mb-6">
                <div className="flex items-center justify-between text-xs font-bold text-ink border-b border-border pb-2">
                  <span>🛍️ WhatsApp Order #8842</span>
                  <span className="text-emerald-600 font-mono">₹1,450.00</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-ink-secondary">
                  <span>2x Artisan Coffee Blend (250g)</span>
                  <span className="font-mono">₹1,200</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-ink-secondary">
                  <span>Hyperlocal Express Delivery</span>
                  <span className="font-mono">₹250</span>
                </div>
                <div className="pt-2">
                  <div className="w-full py-1.5 rounded-lg bg-emerald-600 text-white text-center font-bold text-xs shadow-sm">
                    ⚡ Pay via UPI Natively in Chat
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-[11px] font-mono text-ink-muted">ZERO DROP-OFFS</span>
              <Button to="/products#owncart" variant="ghost" size="sm" className="p-0 font-bold text-rose-600 group-hover:translate-x-1 transition-transform">
                <span>See Commerce Tools →</span>
              </Button>
            </div>
          </AnimatedSection>

          {/* CARD 03: OWNREWARDS — LOYALTY & REFERRALS (6 Columns) */}
          <AnimatedSection delay={0.15} className="lg:col-span-6 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-600 to-violet-600 opacity-90" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-violet-600 text-white flex items-center justify-center shadow-lg font-bold">
                    <Award size={26} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-2xl font-bold text-ink tracking-tight">OwnRewards</h3>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono bg-purple-500/10 text-purple-700 border border-purple-500/30">
                        Beta — Free Access
                      </span>
                    </div>
                    <div className="text-xs font-mono text-purple-600 font-semibold">Automated Loyalty & Referrals</div>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal mb-6">
                After purchase, customers are automatically enrolled in cashback, feedback, and referral flows. Repeat customers generated automatically without extra staff effort.
              </p>

              {/* Bespoke Cashback Card Mockup */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 via-violet-500/5 to-transparent border border-purple-500/20">
                  <div className="text-xs font-mono text-purple-700 font-bold mb-1">🎁 INSTANT CASHBACK FLOW</div>
                  <div className="font-display text-lg font-bold text-ink">₹150 Credit Unlocked!</div>
                  <div className="text-[11px] text-ink-secondary mt-1">&ldquo;You earned ₹150 cashback on Order #8842! Use code REWARD150 on your next order.&rdquo;</div>
                </div>

                <div className="p-4 rounded-2xl bg-surface-100 border border-border/80 flex flex-col justify-between">
                  <div className="text-xs font-mono text-ink-muted">AUTOMATED RETENTION</div>
                  <div className="font-display text-2xl font-extrabold text-ink mt-1">+42% Repeat Orders</div>
                  <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 mt-2">
                    <CheckCircle2 size={13} />
                    <span>Zero Staff Follow-up Required</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-xs font-semibold text-ink-secondary">Turn buyers into promoters</span>
              <Button to="/products#ownrewards" variant="outline" size="sm" className="rounded-full font-semibold border-border-strong group-hover:border-purple-600 group-hover:text-purple-600">
                <span>Explore Loyalty Specs →</span>
              </Button>
            </div>
          </AnimatedSection>

          {/* CARD 04: OWNTASK — SLA & OPERATIONS (6 Columns) */}
          <AnimatedSection delay={0.2} className="lg:col-span-6 group relative rounded-[2.5rem] bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-8 md:p-10 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 opacity-90" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-lg font-bold">
                    <CheckSquare size={26} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-display text-2xl font-bold text-ink tracking-tight">OwnTask</h3>
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono bg-purple-500/10 text-purple-700 border border-purple-500/30">
                        Beta — Free Access
                      </span>
                    </div>
                    <div className="text-xs font-mono text-emerald-600 font-semibold">SLA Workflow & Fulfillment</div>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed font-normal mb-6">
                Behind the scenes, your team manages fulfillment, SLAs, and follow-ups on a shared workflow board. Nothing falls through the cracks or gets lost between shifts.
              </p>

              {/* Bespoke SLA Kanban Board Mockup */}
              <div className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-2.5 mb-6">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-2">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-emerald-400" />
                    <span>KANBAN_SLA_BOARD // DISPATCH</span>
                  </span>
                  <span className="text-emerald-400 font-bold">100% ON TIME</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                  <div className="p-2 rounded bg-slate-800 border border-white/10">
                    <div className="text-slate-400 mb-1">NEW_ORDER</div>
                    <div className="font-bold text-white">#8845 (Table 4)</div>
                    <div className="text-[9px] text-amber-400 mt-1">SLA: 5m left</div>
                  </div>
                  <div className="p-2 rounded bg-slate-800 border border-white/10">
                    <div className="text-slate-400 mb-1">PREPARING</div>
                    <div className="font-bold text-white">#8843 (D2C)</div>
                    <div className="text-[9px] text-blue-400 mt-1">Agent: Dinesh</div>
                  </div>
                  <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
                    <div className="text-emerald-400 mb-1">DISPATCHED</div>
                    <div className="font-bold text-white">#8840 (Express)</div>
                    <div className="text-[9px] text-emerald-400 mt-1">✓ Complete</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-xs font-semibold text-ink-secondary">Shared operational accountability</span>
              <Button to="/products#owntask" variant="outline" size="sm" className="rounded-full font-semibold border-border-strong group-hover:border-emerald-600 group-hover:text-emerald-600">
                <span>Explore Workflow Specs →</span>
              </Button>
            </div>
          </AnimatedSection>

        </div>

      </Container>
    </Section>
  )
}
