import { forwardRef } from 'react'
import { cn } from '@/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  external?: boolean
  loading?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'md',
    href,
    external,
    loading,
    className,
    children,
    ...props
  }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 select-none btn-shimmer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]'

    const variants = {
      primary:
        'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-[1.02] active:scale-[0.98]',
      secondary:
        'bg-[#1E293B] text-[#F8FAFC] border border-[#334155] hover:border-[#3B82F6] hover:bg-[#1E293B]/80 active:scale-[0.98]',
      ghost:
        'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] active:scale-[0.98]',
      outline:
        'border border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white active:scale-[0.98]',
    }

    const sizes = {
      sm: 'text-xs px-4 py-2',
      md: 'text-sm px-6 py-3',
      lg: 'text-base px-8 py-4',
    }

    const cls = cn(base, variants[variant], sizes[size], className)

    if (href) {
      return (
        <a
          href={href}
          className={cls}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} className={cls} disabled={loading} {...props}>
        {loading ? (
          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : null}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
export default Button
