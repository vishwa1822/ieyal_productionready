import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button, Badge, Container } from '@/components/ui'
import ProductEcosystemShowcase from '@/components/visuals/ProductEcosystemShowcase'
import AnimatedSection from '@/components/motion/AnimatedSection'
import { company } from '@/data/company'
import { fadeUp, staggerContainer, defaultTransition } from '@/lib/motion'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16">
      {/* 9-Layer Ambient Studio Backdrop Container */}
      <div className="ambient-backdrop-container">
        <div className="ambient-grain" />
        <div className="ambient-layer-1" />
        <div className="ambient-layer-2" />
        <div className="ambient-layer-3" />
        <div className="ambient-layer-left-bottom" />
        <div className="ambient-layer-4" />
        <div className="ambient-layer-6" />
        <div className="ambient-layer-8" />
      </div>

      <Container className="relative z-20 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={fadeUp} transition={defaultTransition}>
            <Badge variant="accent">{company.tagline}</Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.1 }}
            className="mt-6 font-display text-display-md sm:text-display-lg text-balance text-ink"
          >
            We build serious <span className="text-accent">Technology</span> for ambitious enterprises
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.2 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-secondary"
          >
            We engineer resilient platform ecosystems and enterprise-grade software trusted by organizations that refuse to compromise on quality.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Button
              to="/contact"
              size="lg"
              className="start-project-btn rounded-full px-8 py-3.5"
              magnetic
            >
              Start Your Project
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button to="/products" variant="outline" size="lg">
              <Play size={16} />
              Explore Products
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ ...defaultTransition, delay: 0.4 }}
            className="mt-12 flex items-center gap-8 border-t border-border pt-8"
          >
            {[
              { value: '300+', label: 'Businesses Served' },
              { value: '99.99%', label: 'Platform Uptime' },
              { value: '6+ Years', label: 'Engineering Craft' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-xl font-bold text-ink">{stat.value}</div>
                <div className="text-xs text-ink-muted">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <AnimatedSection delay={0.2} className="relative w-full">
          <ProductEcosystemShowcase />
        </AnimatedSection>
      </Container>
    </section>
  )
}
