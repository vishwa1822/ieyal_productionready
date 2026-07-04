import { ReactNode, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'
import Container from './Container'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  containerClassName?: string
  id?: string
}

export default function Section({ children, className, containerClassName, id, ...props }: SectionProps) {
  return (
    <section id={id} className={cn('section-padding', className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
