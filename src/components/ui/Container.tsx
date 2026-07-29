import { type ElementType } from 'react'
import { cn } from '@/utils'

interface ContainerProps {
  children: React.ReactNode
  className?: string
  as?: ElementType
}

export default function Container({ children, className, as: Tag = 'div' }: ContainerProps) {
  return (
    <Tag className={cn('max-w-6xl mx-auto px-6', className)}>
      {children}
    </Tag>
  )
}
