import { MessageCircle } from 'lucide-react'
import { Section, SectionTitle, Accordion, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

const faqItems = [
  {
    id: 'faq-1',
    title: 'What is your typical project kick-off timeline?',
    content: 'Depending on scope, we typically kick off within 2–4 weeks of agreement. This allows us to assemble the right team and complete thorough discovery before writing production code.',
  },
  {
    id: 'faq-2',
    title: 'Do you provide ongoing support after launch?',
    content: 'Yes. We offer SLA-based support and maintenance tiers to ensure your application remains secure, performant, and up-to-date long after launch.',
  },
  {
    id: 'faq-3',
    title: 'Will we own the source code?',
    content: 'Absolutely. Upon project completion and final payment, you retain 100% intellectual property rights and ownership of all custom source code we develop.',
  },
  {
    id: 'faq-4',
    title: 'What is your pricing model?',
    content: 'We offer Time & Materials for agile, evolving projects and Fixed-Price models for well-defined deliverables. We recommend the best approach during our initial consultation.',
  },
  {
    id: 'faq-5',
    title: 'Do you sign NDAs before discussing my project?',
    content: 'Yes. We sign Non-Disclosure Agreements before any proprietary discussion to ensure your intellectual property is fully protected.',
  },
]

export default function FAQ() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12">
        <AnimatedSection className="lg:col-span-5">
          <SectionTitle
            eyebrow="FAQ"
            title="Questions we hear from decision-makers"
            description="Transparent answers about our process, engagement models, and what to expect when working with Ieyal."
            className="mb-0"
          />
          <div className="mt-8 rounded-2xl border border-accent/20 bg-accent/5 p-6">
            <MessageCircle size={24} className="text-accent" />
            <h4 className="mt-4 font-display font-semibold text-ink">Still have questions?</h4>
            <p className="mt-2 text-sm text-ink-muted">Our team responds to all inquiries within 24 business hours.</p>
            <Button to="/contact" size="sm" className="mt-4" magnetic>
              Contact Us
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="lg:col-span-7">
          <Accordion items={faqItems} />
        </AnimatedSection>
      </div>
    </Section>
  )
}
