import { motion } from 'framer-motion'
import { cn } from '@/utils'

interface SectionTitleProps {
  eyebrow?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  centered?: boolean
  className?: string
}

export default function SectionTitle({
  eyebrow,
  title,
  titleHighlight,
  subtitle,
  centered = false,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn(centered ? 'text-center' : '', className)}>
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.2em] uppercase text-[#3B82F6] mb-3"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#F8FAFC] light:text-slate-400 leading-tight"
      >
        {title}{' '}
        {titleHighlight && (
          <span className="gradient-text">{titleHighlight}</span>
        )}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn(
            'mt-4 text-base md:text-lg text-[#94A3B8] leading-relaxed',
            centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
