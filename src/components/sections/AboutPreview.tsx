import { ArrowRight } from 'lucide-react'
import { Section, SectionTitle, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { company } from '@/data/company'

export default function AboutPreview() {
  return (
    <Section className="relative overflow-hidden">
      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />

      <div className="grid items-center gap-16 lg:grid-cols-12">
        <AnimatedSection className="lg:col-span-5">
          <SectionTitle
            eyebrow="Our Story"
            title="Engineering partners for organizations that think long-term"
            description={`Since ${company.foundedYear}, we've helped enterprises escape legacy constraints and build software systems designed for the next decade—not just the next quarter.`}
          />
          <blockquote className="mt-8 border-l-2 border-accent pl-6">
            <p className="text-lg italic text-ink-secondary leading-relaxed">
              "We don't just write code. We architect the digital foundations that ambitious companies build upon."
            </p>
          </blockquote>
          <Button to="/about" variant="outline" className="mt-8">
            Our Story
            <ArrowRight size={16} />
          </Button>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { year: company.foundedYear.toString(), label: 'Founded with a vision for better enterprise software' },
              { year: '2022', label: 'Launched OwnChat, our flagship communication platform' },
              { year: '2024', label: 'Expanded globally with 50+ enterprise partnerships' },
              { year: '2026', label: 'Rolling out the complete Own product ecosystem' },
            ].map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl border border-border p-6 ${i === 0 ? 'sm:col-span-2 bg-surface-100' : 'bg-surface-50'}`}
              >
                <div className="font-display text-3xl font-bold text-accent">{item.year}</div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </Section>
  )
}
