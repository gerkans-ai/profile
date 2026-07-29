import { motion } from 'framer-motion'
import { Briefcase, Calendar, ChevronRight } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import Badge from '@/components/ui/Badge'
import { EXPERIENCES } from '@/data'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-[#0B1221] light:bg-slate-50">
      <Container>
        <div className="mb-14">
          <SectionTitle
            eyebrow="Work History"
            title="Professional"
            titleHighlight="Experience"
            subtitle="Social media, content, and digital marketing experience across brand, agency, freelance, and community roles."
          />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#1E293B] light:via-slate-200 to-transparent transform md:-translate-x-1/2" aria-hidden="true" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, i) => {
              const isRight = i % 2 === 0
              return (
                <div key={exp.id} className="relative grid md:grid-cols-2 gap-8 items-center">
                  {/* Left side for even, empty for odd (desktop) */}
                  <div className={`hidden md:block ${isRight ? 'text-right' : ''}`}>
                    {!isRight && (
                      <TimelineContent exp={exp} index={i} alignRight={false} />
                    )}
                    {isRight && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-col items-end"
                      >
                        <div className="flex items-center gap-2 text-[#64748B] text-sm">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.duration}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 flex items-center justify-center z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2, duration: 0.4, type: 'spring' }}
                      className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                    >
                      <Briefcase className="w-4 h-4 text-white" />
                    </motion.div>
                  </div>

                  {/* Right side for even, full content on mobile */}
                  <div className={`pl-12 md:pl-0 ${isRight ? '' : 'md:text-right'}`}>
                    {isRight ? (
                      <TimelineContent exp={exp} index={i} alignRight={false} />
                    ) : (
                      <div className="md:hidden">
                        <TimelineContent exp={exp} index={i} alignRight={false} />
                      </div>
                    )}
                    {!isRight && (
                      <div className="hidden md:block">
                        <motion.div
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="flex items-center gap-2 text-[#64748B] text-sm justify-start"
                        >
                          <Calendar className="w-4 h-4" />
                          <span>{exp.duration}</span>
                        </motion.div>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Container>
    </section>
  )
}

function TimelineContent({
  exp,
  index,
  alignRight,
}: {
  exp: (typeof EXPERIENCES)[number]
  index: number
  alignRight: boolean
}) {
  return (
    <motion.article
      initial={{ opacity: 0, x: alignRight ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card light:bg-white/80 border border-[#1E293B] light:border-slate-200 hover:border-[#334155] light:hover:border-slate-300 rounded-2xl p-6 card-glow group"
    >
      {/* Mobile date */}
      <div className="flex items-center gap-2 text-[#64748B] text-xs mb-3 md:hidden">
        <Calendar className="w-3 h-3" />
        <span>{exp.duration}</span>
      </div>

      <div className="flex items-start gap-4 mb-4">
        <div className="w-10 h-10 rounded-xl bg-[#1E293B] light:bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-[#3B82F6]/10 transition-colors">
          <Briefcase className="w-5 h-5 text-[#3B82F6]" />
        </div>
        <div>
          <h3 className="font-bold text-[#F8FAFC] light:text-slate-900 text-base">{exp.position}</h3>
          <div className="flex items-center gap-1 mt-1">
            <ChevronRight className="w-3 h-3 text-[#3B82F6]" />
            <p className="text-sm text-[#3B82F6] font-medium">{exp.company}</p>
          </div>
        </div>
      </div>

      <p className="text-sm text-[#94A3B8] light:text-slate-600 leading-relaxed mb-4">{exp.description}</p>

      <div className="flex flex-wrap gap-2">
        {exp.technologies.map((tech) => (
          <Badge key={tech} variant="primary" className="text-[10px]">
            {tech}
          </Badge>
        ))}
      </div>
    </motion.article>
  )
}
