import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { identity } from '../../data/portfolio'
import { MagneticButton } from './MagneticButton'

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'work', label: 'WORK' },
  { id: 'about', label: 'ABOUT' },
  { id: 'playground', label: 'PLAYGROUND' },
  { id: 'contact', label: 'CONTACT' },
]

interface FloatingNavProps {
  onOpenCommand: () => void
}

export function FloatingNav({ onOpenCommand }: FloatingNavProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) {
      setActive('work')
      return
    }

    const sectionIds = ['home', 'about', 'work', 'playground', 'contact']
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.35
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= marker) {
          current = id
        }
      }
      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [isHome])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const goToSection = (id: string) => {
    setMobileOpen(false)
    if (!isHome) {
      navigate(`/#${id}`)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5 md:py-6'
        }`}
      >
        <div className="atelier-shell flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => goToSection('home')}
            className="group flex items-center gap-2.5 text-left"
            aria-label="Go to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EAE9E2]/20 bg-[#10110F]/80 font-display text-[11px] font-semibold tracking-wider text-[#EAE9E2] backdrop-blur-md transition-colors group-hover:border-[#B9F36B] group-hover:text-[#B9F36B]">
              {identity.monogram}
            </span>
            <span
              className={`hidden font-mono-tech text-[10px] tracking-[0.2em] text-[#EAE9E2]/85 uppercase transition-all duration-300 sm:inline ${
                scrolled ? 'opacity-0 -translate-x-2 pointer-events-none' : 'opacity-100 translate-x-0'
              }`}
            >
              {identity.name}
            </span>
          </button>

          {/* Center Floating Pill Nav */}
          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-1 rounded-full border border-[#EAE9E2]/12 bg-[#141613]/78 px-1.5 py-1.5 backdrop-blur-xl transition-all duration-500 md:flex ${
              scrolled ? 'shadow-[0_12px_40px_rgba(0,0,0,0.45)] border-[#EAE9E2]/16' : ''
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToSection(item.id)}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase transition-colors duration-200 ${
                    isActive ? 'text-[#10110F]' : 'text-[#EAE9E2]/70 hover:text-[#EAE9E2]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#B9F36B]"
                    />
                  )}
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden items-center gap-2 rounded-full border border-[#EAE9E2]/14 bg-[#141613]/75 px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.12em] text-[#A5A59D] backdrop-blur-md transition-colors hover:border-[#B9F36B]/60 hover:text-[#EAE9E2] sm:flex"
              aria-label="Open command menu"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            <MagneticButton strength={0.22} className="hidden sm:inline-block">
              <button
                type="button"
                onClick={() => goToSection('contact')}
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#EAE9E2] px-4 py-1.5 font-mono-tech text-[10.5px] font-medium tracking-[0.14em] text-[#10110F] uppercase transition-colors hover:bg-[#B9F36B]"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE9E2]/18 bg-[#141613]/85 text-[#EAE9E2] backdrop-blur-md md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#10110F]/98 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, duration: 0.32 }}
                  onClick={() => goToSection(item.id)}
                  className={`flex items-baseline justify-between border-b border-[#EAE9E2]/10 py-4 text-left ${
                    active === item.id ? 'text-[#B9F36B]' : 'text-[#EAE9E2]'
                  }`}
                >
                  <span className="font-display text-4xl font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#A5A59D]">0{i + 1}</span>
                </motion.button>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenCommand()
                }}
                className="flex items-center justify-between rounded-full border border-[#EAE9E2]/16 px-4 py-3 font-mono-tech text-xs tracking-[0.14em] text-[#EAE9E2] uppercase"
              >
                <span>Command Menu</span>
                <span className="text-[#A5A59D]">⌘K</span>
              </button>
              <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
                <span>{identity.location}</span>
                <span className="flex items-center gap-2 text-[#B9F36B]">
                  <span className="eyebrow-dot" />
                  Available
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
