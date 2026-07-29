import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import { TECH_MARQUEE } from '@/data'

const workflow = [
  { step: '01', label: 'Research', description: 'Audience, market & media trends', color: '#3B82F6' },
  { step: '02', label: 'Plan', description: 'Strategy, calendar & campaign goals', color: '#06B6D4' },
  { step: '03', label: 'Create', description: 'Copy, design & short-form video', color: '#8B5CF6' },
  { step: '04', label: 'Engage', description: 'Community & brand conversations', color: '#F59E0B' },
  { step: '05', label: 'Measure', description: 'Insights, reporting & learnings', color: '#10B981' },
  { step: '06', label: 'Improve', description: 'Iterate using performance data', color: '#EC4899' },
]

export default function TechStackSection() {
  const doubled = [...TECH_MARQUEE, ...TECH_MARQUEE]

  return (
    <section id="techstack" className="py-24 overflow-hidden">
      <Container>
        <div className="text-center mb-14">
          <SectionTitle
            eyebrow="Toolkit"
            title="Platforms &"
            titleHighlight="working methods"
            subtitle="The capabilities and tools Gerardus uses to move from audience insight to measurable social media execution."
            centered
          />
        </div>
      </Container>

      <div className="space-y-4" aria-label="Social media capabilities and tools">
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0F172A] light:from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0F172A] light:from-white to-transparent z-10 pointer-events-none" />
          <div className="flex animate-marquee w-max gap-4">
            {doubled.slice(0, doubled.length / 2 + 3).map((item, index) => (
              <ToolkitBadge key={`row-1-${index}`} item={item} />
            ))}
            {doubled.slice(0, doubled.length / 2 + 3).map((item, index) => (
              <ToolkitBadge key={`row-1-repeat-${index}`} item={item} />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0F172A] light:from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0F172A] light:from-white to-transparent z-10 pointer-events-none" />
          <div className="flex w-max gap-4" style={{ animation: 'marquee 30s linear infinite reverse' }}>
            {doubled.slice(doubled.length / 2).reverse().map((item, index) => (
              <ToolkitBadge key={`row-2-${index}`} item={item} />
            ))}
            {doubled.slice(doubled.length / 2).reverse().map((item, index) => (
              <ToolkitBadge key={`row-2-repeat-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>

      <Container className="mt-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflow.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07, duration: 0.4 }}
              className="glass-card border border-[#1E293B] rounded-xl p-5 hover:border-[#334155] transition-colors"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-bold" style={{ color: item.color }}>
                  {item.step}
                </span>
                <div className="h-px flex-1 bg-[#1E293B]" />
              </div>
              <p className="font-semibold text-[#F8FAFC] light:text-slate-900">{item.label}</p>
              <p className="text-xs text-[#64748B] light:text-slate-600 mt-1">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}

function ToolkitBadge({ item }: { item: { name: string; color: string } }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-card border border-[#1E293B] hover:border-[#334155] transition-colors whitespace-nowrap group cursor-default">
      <span
        className="w-2 h-2 rounded-full transition-transform group-hover:scale-125"
        style={{ backgroundColor: item.color }}
      />
      <span className="text-sm font-medium text-[#94A3B8] group-hover:text-[#F8FAFC] light:group-hover:text-slate-900 transition-colors">
        {item.name}
      </span>
    </div>
  )
}
