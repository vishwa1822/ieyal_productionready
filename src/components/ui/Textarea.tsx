import { TextareaHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({ label, className, id, ...props }, ref) => {
  return (
    <div className="flex flex-col gap-2">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-ink-secondary">
          {label}
        </label>
      )}
      <textarea
        id={id}
        ref={ref}
        rows={5}
        className={cn(
          'rounded-xl border border-border bg-surface-100 px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-ink-faint focus:border-accent/50 focus:bg-surface-200 focus:ring-1 focus:ring-accent/30 resize-y min-h-[120px]',
          className,
        )}
        {...props}
      />
    </div>
  )
})
Textarea.displayName = 'Textarea'
export default Textarea
