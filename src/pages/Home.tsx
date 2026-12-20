import { motion } from 'framer-motion'
import { AboutSection } from '../components/atelier/AboutSection'
import { BeyondSection } from '../components/atelier/BeyondSection'
import { CapabilitiesSection } from '../components/atelier/CapabilitiesSection'
import { CinematicHero } from '../components/atelier/CinematicHero'
import { ContactSection } from '../components/atelier/ContactSection'
import { PlaygroundSection } from '../components/atelier/PlaygroundSection'
import { ProjectsSection } from '../components/atelier/ProjectsSection'

export function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen w-full bg-[#10110F] text-[#EAE9E2]"
    >
      <CinematicHero />
      <AboutSection />
      <ProjectsSection />
      <PlaygroundSection />
      <BeyondSection />
      <CapabilitiesSection />
      <ContactSection />
    </motion.main>
  )
}
