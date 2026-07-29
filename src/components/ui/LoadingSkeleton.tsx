import { cn } from '@/utils'

interface LoadingSkeletonProps {
  className?: string
  lines?: number
}

export function LoadingSkeleton({ className, lines = 1 }: LoadingSkeletonProps) {
  return (
    <div className={cn('animate-pulse', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-[#1E293B] rounded-lg mb-2"
          style={{ width: i === lines - 1 && lines > 1 ? '70%' : '100%' }}
        />
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[#1E293B] bg-[#111827] p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-[#1E293B]" />
        <div className="flex-1">
          <div className="h-4 bg-[#1E293B] rounded mb-2 w-3/4" />
          <div className="h-3 bg-[#1E293B] rounded w-1/2" />
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-3 bg-[#1E293B] rounded" />
        <div className="h-3 bg-[#1E293B] rounded" />
        <div className="h-3 bg-[#1E293B] rounded w-4/5" />
      </div>
    </div>
  )
}

export function GitHubSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 rounded-full bg-[#1E293B]" />
        <div className="flex-1">
          <div className="h-6 bg-[#1E293B] rounded mb-2 w-48" />
          <div className="h-4 bg-[#1E293B] rounded w-32" />
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-[#1E293B] h-20" />
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}
