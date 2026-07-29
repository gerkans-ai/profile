import { motion } from 'framer-motion'
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react'
import Container from '@/components/ui/Container'
import SectionTitle from '@/components/ui/SectionTitle'
import Badge from '@/components/ui/Badge'

const subjects = [
  'Marketing Management',
  'Consumer Behavior',
  'Service Marketing',
  'Decision Making',
  'Business Communication',
  'Strategic Management',
  'Entrepreneurship',
  'Business Planning',
]

const certifications = [
  {
    title: 'MSIB Scholarship Batch 5',
    issuer: 'MSIB Kampus Merdeka',
    issued: 'Issued Aug 2023',
  },
  {
    title: 'Fundamentals of Digital Marketing',
    issuer: 'Tanya Digital',
    issued: 'Date not listed on LinkedIn',
  },
  {
    title: 'Quantitative Analysis Training for Business',
    issuer: 'Universitas Pasundan',
    issued: 'Issued Jan 2022',
  },
]

export default function CredentialsSection() {
  return (
    <section id="credentials" className="py-24">
      <Container>
        <div className="mb-14">
          <SectionTitle
            eyebrow="Education & Certifications"
            title="Learning behind"
            titleHighlight="the practice"
            subtitle="Academic and professional learning listed on Gerardus's LinkedIn profile."
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-6 items-stretch">
          <motion.article
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 glass-card light:bg-white/80 border border-[#1E293B] light:border-slate-200 rounded-2xl p-6 md:p-8 card-glow"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-[#3B82F6]" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#3B82F6] mb-1">
                  Universitas Pasundan
                </p>
                <h3 className="text-xl font-bold text-[#F8FAFC] light:text-slate-900">
                  Bachelor of Business Management, Economics
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-3 text-xs text-[#64748B]">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    2020 – 2025
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    GPA 3.65
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#64748B] mb-3">
              Relevant study areas
            </p>
            <div className="flex flex-wrap gap-2">
              {subjects.map((subject) => (
                <Badge key={subject} variant="default" className="text-[10px]">
                  {subject}
                </Badge>
              ))}
            </div>
          </motion.article>

          <div className="lg:col-span-2 space-y-4">
            {certifications.map((certification, index) => (
              <motion.article
                key={certification.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass-card light:bg-white/80 border border-[#1E293B] light:border-slate-200 rounded-xl p-5 hover:border-[#334155] card-glow"
              >
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-lg bg-[#06B6D4]/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-[#06B6D4]" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#F8FAFC] light:text-slate-900 leading-snug">
                      {certification.title}
                    </h3>
                    <p className="text-xs text-[#3B82F6] mt-1">{certification.issuer}</p>
                    <p className="text-[11px] text-[#64748B] mt-1">{certification.issued}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
