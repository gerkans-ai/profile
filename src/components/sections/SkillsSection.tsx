import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import { SKILLS } from '@/data'
import type { SkillCategory } from '@/types'
import { cn } from '@/utils'

const CATEGORIES: SkillCategory[] = [
  'Strategy',
  'Content',
  'Analytics',
  'Campaigns',
  'Collaboration',
]

const categoryColors: Record<SkillCategory, { text: string; bg: string; accent: string }> = {
  Strategy: { text: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10', accent: '#3B82F6' },
  Content: { text: 'text-[#06B6D4]', bg: 'bg-[#06B6D4]/10', accent: '#06B6D4' },
  Analytics: { text: 'text-[#8B5CF6]', bg: 'bg-[#8B5CF6]/10', accent: '#8B5CF6' },
  Campaigns: { text: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10', accent: '#F59E0B' },
  Collaboration: { text: 'text-[#10B981]', bg: 'bg-[#10B981]/10', accent: '#10B981' },
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'All'>('All')

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory)

  const groupedSkills = CATEGORIES.reduce<Record<SkillCategory, typeof SKILLS>>(
    (accumulator, category) => ({
      ...accumulator,
      [category]: SKILLS.filter((skill) => skill.category === category),
    }),
    {} as Record<SkillCategory, typeof SKILLS>
  )

  return (
    <section id="skills" className="py-24">
      <Container>
        <div className="text-center mb-14">
          <SectionTitle
            eyebrow="Expertise"
            title="What I"
            titleHighlight="bring to the table"
            subtitle="Capabilities demonstrated across Gerardus's LinkedIn experience, campaign work, and content responsibilities."
            centered
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12" aria-label="Filter expertise by category">
          <button
            onClick={() => setActiveCategory('All')}
            className={cn(
              'px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200',
              activeCategory === 'All'
                ? 'gradient-bg text-white border-transparent'
                : 'border-[#1E293B] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC] light:hover:text-slate-900'
            )}
          >
            All
          </button>
          {CATEGORIES.map((category) => {
            const colors = categoryColors[category]
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-4 py-2 text-xs font-semibold rounded-full border transition-all duration-200',
                  isActive
                    ? `${colors.bg} ${colors.text} border-current`
                    : 'border-[#1E293B] text-[#94A3B8] hover:border-[#334155] hover:text-[#F8FAFC] light:hover:text-slate-900'
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        {activeCategory === 'All' ? (
          <div className="space-y-10">
            {CATEGORIES.map((category) => {
              const skills = groupedSkills[category]
              if (!skills.length) return null
              const colors = categoryColors[category]

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className={cn('text-xs font-bold tracking-[0.15em] uppercase', colors.text)}>
                      {category}
                    </span>
                    <div className="flex-1 h-px bg-[#1E293B]" />
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skills.map((skill, index) => (
                      <SkillCard
                        key={skill.name}
                        skill={skill}
                        color={colors}
                        index={index}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, index) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                color={categoryColors[skill.category]}
                index={index}
              />
            ))}
          </div>
        )}
      </Container>
    </section>
  )
}

interface SkillCardProps {
  skill: (typeof SKILLS)[number]
  color: { text: string; bg: string; accent: string }
  index: number
}

function SkillCard({ skill, color, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="glass-card border border-[#1E293B] hover:border-[#334155] rounded-xl p-5 group transition-all duration-300 card-glow"
    >
      <div className="flex items-center gap-3">
        <span
          className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', color.bg)}
          style={{ color: color.accent }}
        >
          <Check className="w-4 h-4" strokeWidth={2.5} />
        </span>
        <div>
          <p className="text-sm font-semibold text-[#F8FAFC] light:text-slate-900">{skill.name}</p>
          <p className={cn('text-[10px] font-semibold uppercase tracking-wider mt-1', color.text)}>
            {skill.category}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
