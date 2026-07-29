import { motion } from 'framer-motion'
import {
  ArrowDown,
  BarChart3,
  Link as Linkedin,
  Mail,
  Megaphone,
  Sparkles,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Container from '@/components/ui/Container'
import { EMAIL, LINKEDIN_URL, PROFILE_IMAGE, STATS } from '@/data'

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#3B82F6]/8 rounded-full blur-[100px] animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#06B6D4]/8 rounded-full blur-[100px] animate-pulse-glow"
          style={{ animationDelay: '-1.5s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3B82F6]/3 rounded-full blur-[120px]" />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 right-[15%] w-12 h-12 rounded-2xl glass border border-[#3B82F6]/20 flex items-center justify-center"
        >
          <Megaphone className="w-5 h-5 text-[#3B82F6]" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-32 left-[12%] w-10 h-10 rounded-xl glass border border-[#06B6D4]/20 flex items-center justify-center"
        >
          <BarChart3 className="w-4 h-4 text-[#06B6D4]" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -18, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-40 left-[8%] w-2 h-2 rounded-full bg-[#3B82F6]/60"
        />
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute bottom-48 right-[10%] w-3 h-3 rounded-full bg-[#06B6D4]/60"
        />
      </div>

      <Container className="relative z-10 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={containerVariants} initial="hidden" animate="show">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06B6D4] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06B6D4]" />
              </span>
              <span className="text-xs font-medium text-[#94A3B8] bg-[#1E293B] border border-[#334155] px-3 py-1 rounded-full">
                Open to social media opportunities
              </span>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-[#3B82F6] mb-2">
                Hi, I&apos;m
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-[#F8FAFC] light:text-slate-900 mb-4">
                Gerardus{' '}
                <span className="gradient-text">Kanters</span>
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-xl md:text-2xl font-medium text-[#94A3B8] light:text-slate-600 mb-4">
              Social Media{' '}
              <span className="text-[#F8FAFC] light:text-slate-900">Expert</span>
            </motion.p>

            <motion.p variants={itemVariants} className="text-base text-[#64748B] leading-relaxed max-w-lg mb-10">
              I turn ideas into platform-native content, engaged communities, and measurable brand growth through strategy, creativity, and data.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  handleScroll('#projects')
                }}
                className="group"
              >
                View Selected Impact
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleScroll('#contact')
                }}
              >
                Let&apos;s Connect
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#1E293B]">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-[#F8FAFC] light:text-slate-900 gradient-text">{stat.value}</p>
                  <p className="text-xs text-[#64748B] mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#3B82F6]/20 to-[#06B6D4]/20 blur-xl" />

              <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-[360px] lg:h-[360px]">
                <div className="absolute inset-0 rounded-full p-[2px] bg-gradient-to-tr from-[#3B82F6] to-[#06B6D4]">
                  <div className="w-full h-full rounded-full bg-[#0F172A] light:bg-white" />
                </div>

                <img
                  src={PROFILE_IMAGE}
                  alt="Gerardus Kanters, Social Media Expert"
                  className="absolute inset-[3px] rounded-full object-cover w-[calc(100%-6px)] h-[calc(100%-6px)]"
                  loading="eager"
                />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 -right-4 glass border border-[#334155] rounded-2xl px-4 py-2.5 shadow-xl"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg gradient-bg flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#F8FAFC] light:text-slate-900">Social + Growth</p>
                      <p className="text-[10px] text-[#94A3B8]">Strategy & Content</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -top-4 -left-4 flex gap-2"
                >
                  {[
                    { icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn' },
                    { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('mailto') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="w-9 h-9 glass border border-[#334155] rounded-xl flex items-center justify-center text-[#94A3B8] hover:text-[#3B82F6] hover:border-[#3B82F6]/40 transition-all duration-200"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="flex justify-center mt-20"
        >
          <button
            onClick={() => handleScroll('#about')}
            className="flex flex-col items-center gap-2 text-[#64748B] hover:text-[#94A3B8] transition-colors"
            aria-label="Scroll to about section"
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4" />
            </motion.div>
          </button>
        </motion.div>
      </Container>
    </section>
  )
}
