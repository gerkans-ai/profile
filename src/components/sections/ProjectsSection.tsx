import { motion } from 'framer-motion'
import { BarChart3, CheckCircle2, Layers3, Target, Users } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import Badge from '@/components/ui/Badge'
import { FEATURED_PROJECTS } from '@/data'

const cardIcons = [BarChart3, Users, Layers3, Target]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 bg-[#0B1221] light:bg-slate-50">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionTitle
            eyebrow="Selected Impact"
            title="Work that moved"
            titleHighlight="the numbers"
            subtitle="Outcome-led highlights from Gerardus's LinkedIn experience and featured professional work."
          />
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            Sourced from Gerardus&apos;s LinkedIn profile
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <ImpactCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  )
}

function ImpactCard({
  project,
  index,
}: {
  project: (typeof FEATURED_PROJECTS)[number]
  index: number
}) {
  const Icon = cardIcons[index % cardIcons.length]

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group glass-card light:bg-white/80 border border-[#1E293B] light:border-slate-200 rounded-2xl overflow-hidden card-glow relative"
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#3B82F6]/0 to-transparent group-hover:via-[#3B82F6] transition-all duration-500" />

      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#1E293B] light:bg-slate-100 flex items-center justify-center group-hover:bg-[#3B82F6]/10 transition-colors flex-shrink-0">
            <Icon className="w-6 h-6 text-[#3B82F6]" />
          </div>
          <span className="text-xs font-semibold text-[#64748B] tracking-[0.12em]">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#F8FAFC] light:text-slate-900 mb-2 group-hover:text-[#3B82F6] transition-colors">
          {project.name}
        </h3>
        <p className="text-sm text-[#94A3B8] light:text-slate-700 leading-relaxed mb-4">
          {project.description}
        </p>

        {project.longDescription && (
          <p className="text-xs text-[#64748B] light:text-slate-600 leading-relaxed mb-5 border-l-2 border-[#3B82F6]/40 pl-3">
            {project.longDescription}
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-4 border-t border-[#1E293B] light:border-slate-200">
          {project.technologies.map((capability) => (
            <Badge key={capability} variant="default" className="text-[10px]">
              {capability}
            </Badge>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
