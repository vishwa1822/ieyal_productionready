import { Quote } from 'lucide-react'
import { Section, SectionTitle } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  return (
    <Section>
      <SectionTitle
        eyebrow="Testimonials"
        title="Trusted by leaders who demand excellence"
        align="center"
      />

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, idx) => (
          <AnimatedSection key={t.id} delay={idx * 0.1}>
            <div className="relative flex h-full flex-col rounded-2xl border border-border bg-surface-100 p-8">
              <Quote size={28} className="text-accent/40" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-secondary">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 flex items-center gap-4 border-t border-border pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-300 font-display text-sm font-bold text-accent">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink-muted">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </Section>
  )
}
