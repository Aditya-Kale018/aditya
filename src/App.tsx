import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CommandMenu } from './components/atelier/CommandMenu'
import { CustomCursor } from './components/atelier/CustomCursor'
import { FloatingNav } from './components/atelier/FloatingNav'
import { CaseStudyPage } from './pages/CaseStudyPage'
import { Home } from './pages/Home'
import { LiveProject } from './pages/LiveProject'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const location = useLocation()
  const [commandOpen, setCommandOpen] = useState(false)

  // Global Cmd+K / Ctrl+K shortcut for Command Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Smooth inertial scroll synced with GSAP ScrollTrigger (disabled for reduced motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 0.72,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 1.05,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(500, 33)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen w-full bg-[#10110F] text-[#EAE9E2]">
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />
      <FloatingNav onOpenCommand={() => setCommandOpen(true)} />
      <CommandMenu open={commandOpen} onClose={() => setCommandOpen(false)} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/projects/:slug" element={<CaseStudyPage />} />
          <Route path="/simulators/:slug" element={<LiveProject />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
