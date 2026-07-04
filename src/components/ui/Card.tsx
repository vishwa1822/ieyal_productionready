import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: boolean
}

export default function Card({ children, className, hover = false, padding = true }: CardProps) {
  const reduced = useReducedMotion()
  const base = cn(
    'rounded-2xl border border-border bg-surface-100 shadow-card',
    padding && 'p-6',
    hover && 'transition-all duration-300 ease-premium hover:border-accent/20 hover:shadow-elevated hover:-translate-y-0.5',
    className,
  )

  if (hover && !reduced) {
    return (
      <motion.div
        className={base}
        whileHover={{ y: -2 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={base}>{children}</div>
}
