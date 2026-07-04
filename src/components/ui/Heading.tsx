import { ReactNode, createElement } from 'react'
import { cn } from '@/lib/utils'

interface HeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  children: ReactNode
  className?: string
}

const sizeMap: Record<string, string> = {
  h1: 'text-3xl sm:text-4xl md:text-5xl',
  h2: 'text-2xl sm:text-3xl',
  h3: 'text-xl sm:text-2xl',
  h4: 'text-lg sm:text-xl',
}

export default function Heading({ as = 'h2', children, className }: HeadingProps) {
  return createElement(as, { className: cn(sizeMap[as], className) }, children)
}
