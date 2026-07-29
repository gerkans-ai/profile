import { lazy, Suspense } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import { useTheme } from '@/hooks/useTheme'

// Lazy load below-fold sections for performance
const AboutSection = lazy(() => import('@/components/sections/AboutSection'))
const SkillsSection = lazy(() => import('@/components/sections/SkillsSection'))
const ExperienceSection = lazy(() => import('@/components/sections/ExperienceSection'))
const CredentialsSection = lazy(() => import('@/components/sections/CredentialsSection'))
const ProjectsSection = lazy(() => import('@/components/sections/ProjectsSection'))
const TechStackSection = lazy(() => import('@/components/sections/TechStackSection'))
const ContactSection = lazy(() => import('@/components/sections/ContactSection'))

function SectionFallback() {
  return (
    <div className="py-24 flex items-center justify-center">
      <div className="w-6 h-6 border-2 border-[#3B82F6]/30 border-t-[#3B82F6] rounded-full animate-spin" />
    </div>
  )
}

export default function HomePage() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <>
      {/* SEO Meta */}
      <title>Gerardus Kanters: Social Media Expert</title>

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <HeroSection />

        <Suspense fallback={<SectionFallback />}>
          <AboutSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <SkillsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ExperienceSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <CredentialsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ProjectsSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <TechStackSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <ContactSection />
        </Suspense>
      </main>

      <Footer />
    </>
  )
}
