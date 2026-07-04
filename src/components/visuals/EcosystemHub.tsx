import { motion } from 'framer-motion'
import { MessageSquare, ShoppingCart, CheckSquare, Gift } from 'lucide-react'
import { products } from '@/data/products'

const productIcons = {
  OwnChat: MessageSquare,
  OwnCart: ShoppingCart,
  OwnTask: CheckSquare,
  OwnRewards: Gift,
}

const positions = [
  { x: '50%', y: '50%', isCenter: true },
  { x: '15%', y: '20%', isCenter: false },
  { x: '85%', y: '20%', isCenter: false },
  { x: '15%', y: '80%', isCenter: false },
  { x: '85%', y: '80%', isCenter: false },
]

export default function EcosystemHub({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square max-w-lg mx-auto ${className}`}>
      <div className="absolute inset-0 rounded-full border border-border/50 bg-surface-100/50" />
      <div className="absolute inset-8 rounded-full border border-accent/10 bg-accent/5" />
      <div className="absolute inset-16 rounded-full border border-border bg-surface-200/30" />

      {/* Connection lines */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400">
        {positions.slice(1).map((pos, i) => (
          <motion.line
            key={i}
            x1="200" y1="200"
            x2={pos.x === '15%' ? 60 : pos.x === '85%' ? 340 : 200}
            y2={pos.y === '20%' ? 80 : pos.y === '80%' ? 320 : 200}
            stroke="rgba(163,38,69,0.12)"
            strokeWidth="1"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
          />
        ))}
      </svg>

      {/* Center hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/20 bg-surface-100 shadow-[0_8px_30px_rgba(166,30,59,0.08)]">
          <span className="font-display text-xs font-bold tracking-widest text-accent">IEYAL</span>
        </div>
      </div>

      {/* Product nodes */}
      {products.map((product, i) => {
        const pos = positions[i + 1] ?? positions[1]
        const Icon = productIcons[product.title as keyof typeof productIcons] ?? MessageSquare
        return (
          <motion.div
            key={product.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: pos.x, top: pos.y }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.1 }}
          >
            <div className={`flex flex-col items-center gap-1.5 rounded-xl border px-3.5 py-2.5 shadow-[0_4px_12px_rgba(15,23,42,0.02)] ${product.isComingSoon ? 'border-accent-secondary/20 bg-surface-100' : 'border-accent/20 bg-surface-100'}`}>
              <Icon size={18} className={product.isComingSoon ? 'text-accent-secondary' : 'text-accent'} />
              <span className="text-[10px] font-medium text-ink-secondary whitespace-nowrap">{product.title}</span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
