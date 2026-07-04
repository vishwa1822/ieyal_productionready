import { Users, Sparkles, CheckCircle2, ArrowRight, Quote, Shield } from 'lucide-react'
import { Section, Container, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { teamMembers } from '@/data/team'

export default function LeadershipSection() {
  const ceo = teamMembers[0] || {
    name: 'Mohamed Rafiyudeen',
    role: 'CEO & Product Strategy',
    bio: 'Leads product vision, platform architecture, and growth strategy. Hands-on builder focused on delivering enterprise-grade simplicity to small and medium businesses worldwide.'
  }
  const otherFounders = teamMembers.slice(1)

  const getFounderInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
  }

  const getFounderColor = (index: number) => {
    const colors = [
      'from-blue-600 to-indigo-600',
      'from-purple-600 to-violet-600',
      'from-emerald-600 to-teal-600',
      'from-amber-600 to-orange-600',
    ]
    return colors[index % colors.length]
  }

  return (
    <Section className="py-28 md:py-36 bg-[#FCFBF8] relative overflow-hidden border-b border-border select-none" id="leadership">
      {/* Subtle ambient light */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(circle,rgba(140,29,64,0.035)_0%,transparent_70%)] blur-3xl pointer-events-none" />

      <Container className="relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/5 border border-accent/15 text-accent font-mono text-xs md:text-sm mb-4">
              <Users size={14} className="text-accent" />
              <span>Section 08 // Founder-Led Engineering</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-ink tracking-tight leading-[1.08] text-balance">
              Built by Engineers. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8C1D40] via-[#A63A5B] to-[#C48B5A]">
                Led by Founders.
              </span>
            </h2>

            <p className="mt-4 text-ink-secondary text-lg sm:text-xl font-normal leading-relaxed text-balance">
              iEYAL is led by a five-person founding team who are still hands-on with product and customers — not removed executives, but builders who ship, support, and iterate directly.
            </p>
          </AnimatedSection>
        </div>

        {/* EDITORIAL FOUNDER GALLERY (Asymmetrical Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* ANCHOR CARD: CEO & PRODUCT STRATEGY (5 Columns Wide) */}
          <AnimatedSection className="lg:col-span-5 group relative rounded-[2.5rem] bg-gradient-to-br from-slate-900 to-[#141B34] text-white p-8 sm:p-10 shadow-elevated border border-slate-800 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 font-mono text-xs text-slate-400">
                <span className="flex items-center gap-2 text-accent-400 font-bold">
                  <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
                  <span>FOUNDER // EXECUTIVE LEAD</span>
                </span>
                <span>HANDS-ON BUILDER</span>
              </div>

              {/* CEO Avatar & Info */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 shrink-0">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8C1D40] to-[#A63A5B] p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full rounded-2xl bg-slate-900 flex items-center justify-center font-display font-bold text-2xl text-white">
                      {getFounderInitials(ceo.name)}
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow border-2 border-slate-900">
                    <CheckCircle2 size={12} />
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">{ceo.name}</h3>
                  <div className="text-xs font-mono text-accent-400 font-semibold mt-0.5">{ceo.role}</div>
                </div>
              </div>

              {/* Editorial Founder Quote */}
              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 relative">
                <Quote size={20} className="text-accent-400/40" />
                <p className="font-display text-base text-slate-200 italic leading-relaxed">
                  &ldquo;When you build software from a Tier-3 town, you quickly learn that complexity is an enemy. Our mission is to strip away corporate bloat and give SMB owners tools that simply work out of the box.&rdquo;
                </p>
                <div className="text-[11px] font-mono text-slate-400 text-right">— Core Founder Standard</div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed font-normal">
                {ceo.bio}
              </p>
            </div>

            <div className="pt-6 mt-8 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <Shield size={14} className="text-emerald-400" />
                <span>Direct Implementation Access</span>
              </span>
              <span className="text-accent-400 font-bold">iEYAL_01</span>
            </div>
          </AnimatedSection>

          {/* COMPANION GRID: 4 HANDS-ON FOUNDERS (7 Columns Wide - 2x2 Grid) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherFounders.map((member, index) => {
              const initials = getFounderInitials(member.name)
              const colorGrad = getFounderColor(index)

              return (
                <AnimatedSection
                  key={member.id}
                  delay={0.15 + index * 0.1}
                  className="group relative rounded-3xl bg-white/95 backdrop-blur-2xl border border-border-strong/80 p-6 sm:p-8 shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div>
                    {/* Header: Avatar Ring + Status */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="relative w-14 h-14">
                        <div className={`w-full h-full rounded-2xl bg-gradient-to-br ${colorGrad} text-white flex items-center justify-center font-display font-bold text-lg shadow-md group-hover:scale-105 transition-transform duration-200`}>
                          {initials}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white shadow flex items-center justify-center text-emerald-600 border border-border">
                          <CheckCircle2 size={12} />
                        </div>
                      </div>

                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-200 text-ink-muted uppercase font-bold border border-border">
                        BUILDER
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-ink tracking-tight mb-1 group-hover:text-accent transition-colors">
                      {member.name}
                    </h3>

                    <div className="text-xs font-mono font-bold text-accent mb-3">
                      {member.role}
                    </div>

                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed font-normal line-clamp-4">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-[11px] font-mono text-ink-muted">
                    <span>Hands-On Engineering</span>
                    <span className="text-emerald-700 font-bold">✓ Active</span>
                  </div>
                </AnimatedSection>
              )
            })}
          </div>

        </div>

        {/* Bottom Trust Banner */}
        <AnimatedSection delay={0.4} className="mt-16 p-6 rounded-3xl bg-surface-100 border border-border-strong shadow-2sm flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <Sparkles size={20} className="text-accent shrink-0" />
            <div>
              <div className="text-sm font-bold text-ink">Zero Bureaucracy Guarantee</div>
              <div className="text-xs text-ink-secondary">Direct access to leadership during onboarding, custom flow engineering, and implementation.</div>
            </div>
          </div>
          <Button to="/about" variant="outline" size="sm" className="rounded-full font-semibold shrink-0">
            <span>Meet the Full Team</span>
            <ArrowRight size={14} />
          </Button>
        </AnimatedSection>

      </Container>
    </Section>
  )
}
