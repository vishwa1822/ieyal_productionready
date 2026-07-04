import { motion } from 'framer-motion'
import AnimatedSection from '@/components/motion/AnimatedSection'

interface TimelineItem {
  id: string
  title: string
  description?: string
  date?: string
}

interface TimelineProps {
  items: TimelineItem[]
}

export default function Timeline({ items }: TimelineProps) {
  return (
    <ol className="relative space-y-0">
      <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-accent/20 to-transparent" />
      {items.map((item, i) => (
        <AnimatedSection key={item.id} delay={i * 0.1}>
          <li className="relative pl-10 pb-10 last:pb-0">
            <motion.span
              className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-surface"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 + 0.2, type: 'spring' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </motion.span>
            {item.date && (
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">{item.date}</span>
            )}
            <h4 className="mt-1 text-lg font-display font-semibold text-ink">{item.title}</h4>
            {item.description && (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
            )}
          </li>
        </AnimatedSection>
      ))}
    </ol>
  )
}
