import { ReactNode, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Tab {
  id: string
  label: string
  content: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  className?: string
}

export default function Tabs({ tabs, className }: TabsProps) {
  const [active, setActive] = useState(tabs[0]?.id)

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2 rounded-xl border border-border bg-surface-100 p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'relative rounded-lg px-4 py-2.5 text-sm font-medium transition-colors',
              active === tab.id ? 'text-ink' : 'text-ink-muted hover:text-ink-secondary',
            )}
          >
            {active === tab.id && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 rounded-lg bg-surface-300 border border-border-strong"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="pt-8"
      >
        {tabs.find((t) => t.id === active)?.content}
      </motion.div>
    </div>
  )
}
