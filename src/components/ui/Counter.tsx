import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

interface CounterProps {
  value: number | string
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}

export default function Counter({ value, suffix = '', prefix = '', duration = 1400, className }: CounterProps) {
  const [count, setCount] = useState(typeof value === 'number' ? 0 : value)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (typeof value === 'string' || isNaN(Number(value))) {
      setCount(value)
      return
    }

    if (reduced) {
      setCount(value)
      return
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * value))
            if (progress < 1) requestAnimationFrame(step)
            else setCount(value)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value, duration, reduced])

  return (
    <span ref={ref} className={cn('font-display text-4xl font-bold tracking-tight md:text-5xl', className)}>
      {prefix}{count}{suffix}
    </span>
  )
}
