import { Shield, Star, Award, Trophy } from 'lucide-react'
import { Section, PageHeader, Container } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import AchievementsTimeline from '@/components/sections/Achievements'

export default function Achievements() {
  return (
    <>
      <PageHeader
        eyebrow="Credentials & Trust"
        title="Recognition and partnerships built on engineering integrity"
        description="We verify our expertise through official audits, industry-leading certifications, and strategic platform alliances."
      />

      {/* Trust Grid / Badges */}
      <Section className="pb-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Meta Certified Team',
              desc: 'Officially certified strategists and developers specialized in Meta messaging architectures, API scale, and automations.',
              icon: Star,
            },
            {
              title: 'Official Razorpay Partner',
              desc: 'Recognized partner for payment gateways, API checkouts, and secure transaction workflows.',
              icon: Shield,
            },
            {
              title: 'Official Petpooja Partner',
              desc: 'Empowering POS automation, digital ordering pipelines, and seamless restaurant management integrations.',
              icon: Award,
            },
            {
              title: 'Global Startup Summit',
              desc: 'Featured SaaS ecosystem builders recognized for engineering OwnChat and business automation suites.',
              icon: Trophy,
            },
          ].map((badge, i) => {
            const Icon = badge.icon
            return (
              <AnimatedSection key={i} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-border bg-surface-50 p-6 transition-all duration-300 hover:border-accent/30 hover:bg-surface-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{badge.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{badge.desc}</p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </Section>

      {/* Large Statistics Band */}
      <Section className="relative overflow-hidden bg-surface-50 py-16 border-y border-border">
        <div className="absolute inset-0 bg-radial-glow opacity-30" />
        <Container className="relative">
          <div className="grid gap-8 sm:grid-cols-3 text-center">
            {[
              { label: 'Businesses Empowered', value: '300+' },
              { label: 'Core System Uptime', value: '99.99%' },
              { label: 'Engineering Experience', value: '6+ Years' },
            ].map((stat, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div>
                  <div className="font-display text-4xl lg:text-5xl font-black text-gradient">{stat.value}</div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </Section>

      {/* Interactive Timeline Journey */}
      <AchievementsTimeline />
    </>
  )
}
