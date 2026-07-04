import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, className, id, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-ink-secondary">
          {label}
        </label>
      )}
      <input
        id={id}
        ref={ref}
        className={cn(
          'rounded-xl border border-border bg-surface-100 px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-ink-faint focus:border-accent/50 focus:bg-surface-200 focus:ring-1 focus:ring-accent/30',
          className,
        )}
        {...props}
      />
    </div>
  )
})
Input.displayName = 'Input'
export default Input
