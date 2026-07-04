import { ArrowRight } from 'lucide-react'
import { Section, Button } from '@/components/ui'
import AnimatedSection from '@/components/motion/AnimatedSection'

export default function CTA() {
  return (
    <Section className="section-padding-sm">
      <AnimatedSection>
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-[#172033] text-white shadow-[0_10px_30px_rgba(23,32,51,0.06)]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(140,29,64,0.06),transparent_70%)] pointer-events-none" />

          <div className="relative flex flex-col items-center gap-8 px-8 py-16 text-center md:px-16 md:py-20 lg:flex-row lg:text-left">
            <div className="flex-1">
              <h2 className="font-display text-display-sm text-balance text-white">
                Let's build serious{' '}
                <span className="text-accent">technology</span>{' '}
                together
              </h2>
              <p className="mt-4 max-w-lg text-lg text-slate-300">
                Whether you're scaling an existing platform or starting from zero, our team is ready to engineer your next chapter.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button to="/contact" size="lg" variant="primary" magnetic>
                Start a Conversation
                <ArrowRight size={18} />
              </Button>
              <Button to="/products" variant="outline" className="border-slate-700 text-white hover:bg-slate-800 hover:border-slate-600" size="lg">
                Explore Products
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </Section>
  )
}
