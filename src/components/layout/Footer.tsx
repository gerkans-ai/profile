import { Link as Linkedin, Mail, Megaphone, Heart } from 'lucide-react'
import Container from '@/components/ui/Container'
import { NAV_ITEMS, LINKEDIN_URL, EMAIL } from '@/data'

export default function Footer() {
  const year = new Date().getFullYear()

  const socials = [
    { icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn' },
    { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
  ]

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#1E293B] bg-[#0B1221] light:bg-slate-50">
      <Container className="py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#hero" onClick={(e) => { e.preventDefault(); handleNavClick('#hero') }}
              className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Megaphone className="w-4 h-4 text-white" />
              </span>
              <span className="text-[#F8FAFC] light:text-slate-900">ger<span className="gradient-text">kans</span></span>
            </a>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Social Media Expert blending strategy, content, community, and performance insight.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#3B82F6] mb-4">Navigation</p>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.href) }}
                    className="text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#3B82F6] mb-4">Connect</p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#1E293B] text-[#94A3B8] hover:text-[#3B82F6] hover:border-[#3B82F6]/40 hover:bg-[#3B82F6]/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#64748B]">
            © {year} Gerardus Kanters. All rights reserved.
          </p>
          <p className="text-xs text-[#64748B] flex items-center gap-1">
            Built with React + TypeScript + TailwindCSS
            <Heart className="w-3 h-3 text-[#3B82F6] fill-current" />
          </p>
        </div>
      </Container>
    </footer>
  )
}
