import { cn } from '@/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'primary' | 'accent' | 'muted'
  className?: string
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-[#1E293B] light:bg-slate-100 text-[#94A3B8] light:text-slate-700 border border-[#334155] light:border-slate-200',
    primary: 'bg-[#3B82F6]/10 light:bg-blue-50 text-[#3B82F6] light:text-blue-700 border border-[#3B82F6]/20 light:border-blue-200',
    accent: 'bg-[#06B6D4]/10 light:bg-cyan-50 text-[#06B6D4] light:text-cyan-700 border border-[#06B6D4]/20 light:border-cyan-200',
    muted: 'bg-[#1E293B]/50 light:bg-slate-50 text-[#64748B] light:text-slate-600 border border-[#1E293B] light:border-slate-200',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-3 py-1 rounded-full',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
