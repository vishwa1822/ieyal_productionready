import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface StyleProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  magnetic?: boolean
}

type ButtonAsButton = StyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & { to?: undefined }

type ButtonAsLink = StyleProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className' | 'href'> & { to: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-b from-[#8C1D40] to-[#A63A5B] text-white font-semibold border-none hover:from-[#6F1732] hover:to-[#8C1D40] hover:-translate-y-0.5 shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.12)]',
  secondary:
    'bg-white border border-[#8C1D40] text-[#8C1D40] hover:bg-[#F7F5F2] hover:border-[#C48B5A] hover:text-[#6F1732]',
  outline:
    'border border-border-strong text-ink hover:bg-surface-50',
  ghost: 'text-[#8C1D40] hover:text-[#C48B5A] hover:bg-surface-50',
}

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
}

function MagneticWrapper({ children, disabled }: { children: ReactNode; disabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const reduced = useReducedMotion()

  if (disabled || reduced) return <>{children}</>

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        setPosition({
          x: (e.clientX - rect.left - rect.width / 2) * 0.15,
          y: (e.clientY - rect.top - rect.height / 2) * 0.15,
        })
      }}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  magnetic = false,
  ...props
}: ButtonProps) {
  const classes = cn(
    'relative inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 ease-premium overflow-hidden group hover:scale-[1.02] active:scale-[0.98]',
    variants[variant],
    sizes[size],
    className,
  )

  const ripple = (
    <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-full" />
  )

  const content = (
    <>
      {variant === 'primary' && ripple}
      <span className="relative z-10">{children}</span>
    </>
  )

  if ('to' in props && props.to) {
    const { to, ...rest } = props as Omit<ButtonAsLink, keyof StyleProps>
    const link = (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    )
    return magnetic ? <MagneticWrapper>{link}</MagneticWrapper> : link
  }

  const { to: _to, ...rest } = props as Omit<ButtonAsButton, keyof StyleProps>
  const button = (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
  return magnetic ? <MagneticWrapper>{button}</MagneticWrapper> : button
}
