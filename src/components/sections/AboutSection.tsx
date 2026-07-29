import { motion } from 'framer-motion'
import { BarChart3, Briefcase, MapPin, Sparkles } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import { PROFILE_IMAGE, STATS } from '@/data'

const highlights = [
  {
    icon: Briefcase,
    label: 'Focus Area',
    value: 'Social Media & Digital Marketing',
    color: 'text-[#3B82F6]',
    bg: 'bg-[#3B82F6]/10',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Jakarta, Indonesia',
    color: 'text-[#06B6D4]',
    bg: 'bg-[#06B6D4]/10',
  },
  {
    icon: BarChart3,
    label: 'Core Strength',
    value: 'Strategy, Content & Analytics',
    color: 'text-[#8B5CF6]',
    bg: 'bg-[#8B5CF6]/10',
  },
  {
    icon: Sparkles,
    label: 'Industry Interest',
    value: 'EdTech, FMCG & Web3',
    color: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/10',
  },
]

const valueProps = [
  'Building data-led social media and digital campaign strategies',
  'Creating platform-native content from research through reporting',
  'Growing communities with relevant, consistent brand communication',
  'Turning performance insights into practical campaign improvements',
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0B1221] light:bg-slate-50">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#1E293B] bg-[#111827]">
                <img
                  src={PROFILE_IMAGE}
                  alt="Portrait of Gerardus Kanters"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="absolute -bottom-6 -right-3 sm:-right-6 glass border border-[#334155] rounded-2xl p-4 shadow-xl"
              >
                <div className="grid grid-cols-2 gap-4">
                  {STATS.slice(0, 2).map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                      <p className="text-[10px] text-[#64748B] mt-0.5 max-w-20 leading-tight">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-12">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="glass-card rounded-xl p-4 border border-[#1E293B] hover:border-[#334155] transition-colors"
                >
                  <div className={`w-8 h-8 rounded-lg ${highlight.bg} flex items-center justify-center mb-2`}>
                    <highlight.icon className={`w-4 h-4 ${highlight.color}`} />
                  </div>
                  <p className="text-[10px] text-[#64748B] uppercase tracking-wider mb-1">{highlight.label}</p>
                  <p className="text-xs font-medium text-[#94A3B8] light:text-slate-700">{highlight.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <SectionTitle
              eyebrow="About Me"
              title="Strategy powered by"
              titleHighlight="creativity & data"
              className="mb-8"
            />

            <div className="space-y-4 text-[#94A3B8] light:text-slate-700 leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#F8FAFC] light:text-slate-900">Gerardus Kanters</strong>, a Jakarta-based social media and digital marketing professional with a Bachelor of Business Management from Universitas Pasundan.
              </p>
              <p>
                My experience spans social media strategy, content creation, digital campaigns, community engagement, and performance reporting. I have worked across brand and agency environments, turning audience insight into content that supports measurable growth.
              </p>
              <p>
                I combine hands-on production with analytical thinking—planning content, coordinating creative execution, reading performance signals, and refining the next move so brands can connect with the right people.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              {valueProps.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-5 h-5 rounded-full gradient-bg flex-shrink-0 flex items-center justify-center mt-0.5">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <p className="text-sm text-[#94A3B8] light:text-slate-700">{item}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-[#1E293B]">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                  className="text-center p-3 rounded-xl bg-[#111827] light:bg-slate-100 border border-[#1E293B] light:border-slate-200"
                >
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-[11px] text-[#64748B] mt-1 leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
