import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ProjectArtwork } from '../components/atelier/ProjectArtwork'
import { flagshipProjects } from '../data/portfolio'

export function CaseStudyPage() {
  const { slug } = useParams()
  const index = flagshipProjects.findIndex((p) => p.slug === slug)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  if (index === -1) {
    return <Navigate to="/" replace />
  }

  const project = flagshipProjects[index]
  const nextProject = flagshipProjects[(index + 1) % flagshipProjects.length]

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen bg-[#10110F] pt-28 pb-24 md:pt-36"
    >
      <div className="atelier-shell">
        {/* Back link */}
        <Link
          to="/#work"
          className="mb-10 inline-flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#A5A59D] uppercase transition-colors hover:text-[#B9F36B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Selected Projects</span>
        </Link>

        {/* Header */}
        <div className="mb-10 flex flex-wrap items-center gap-4 font-mono-tech text-[11px] tracking-[0.18em] text-[#B9F36B] uppercase">
          <span>{project.num}</span>
          <span className="text-[#EAE9E2]/30">/</span>
          <span>{project.category}</span>
          <span className="text-[#EAE9E2]/30">/</span>
          <span className="text-[#A5A59D]">{project.year}</span>
        </div>

        <h1 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-[#EAE9E2]">
          {project.title}
        </h1>
        <p className="mt-5 max-w-3xl font-serif-editorial text-[clamp(1.5rem,3vw,2.4rem)] leading-[1.2] text-[#EAE9E2]/82 italic">
          {project.tagline}
        </p>

        {/* Visual Showcase */}
        <div className="mt-12 overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#151714]">
          <div className="aspect-[16/9] max-h-[620px] w-full">
            <ProjectArtwork variant={project.imageKey} className="h-full w-full" />
          </div>
        </div>

        {/* Metadata Strip */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-y border-[#EAE9E2]/12 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.2em] text-[#A5A59D] uppercase">
              Role
            </div>
            <div className="mt-2 text-sm font-medium text-[#EAE9E2]">{project.role}</div>
          </div>
          <div>
            <div className="font-mono-tech text-[9.5px] tracking-[0.2em] text-[#A5A59D] uppercase">
              Status
            </div>
            <div className="mt-2 text-sm font-medium text-[#EAE9E2]">{project.status}</div>
          </div>
          <div className="sm:col-span-2">
            <div className="font-mono-tech text-[9.5px] tracking-[0.2em] text-[#A5A59D] uppercase">
              Stack
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#EAE9E2]/14 bg-[#191B18] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#EAE9E2]/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Narrative: Problem / Approach */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="mb-4 font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B] uppercase">
              01 — The Challenge
            </h2>
            <p className="text-base leading-[1.8] text-[#EAE9E2]/85">{project.problem}</p>
          </div>
          <div className="lg:col-span-6">
            <h2 className="mb-4 font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B] uppercase">
              02 — The Approach
            </h2>
            <p className="text-base leading-[1.8] text-[#A5A59D]">{project.approach}</p>
          </div>
        </div>

        {/* Architecture Phases */}
        <div className="mt-20">
          <h2 className="mb-8 font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B] uppercase">
            03 — System Architecture
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((phase) => (
              <div
                key={phase.step}
                className="flex flex-col justify-between rounded-lg border border-[#EAE9E2]/12 bg-[#191B18]/75 p-6"
              >
                <div>
                  <span className="font-mono-tech text-[11px] text-[#B9F36B]">{phase.step}</span>
                  <h3 className="mt-3 font-display text-xl font-medium text-[#EAE9E2]">
                    {phase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-[#A5A59D]">{phase.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contributions & Highlights */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-[#EAE9E2]/12 pt-14 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B] uppercase">
              Key Contributions
            </h2>
            <ul className="space-y-4">
              {project.contributions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#EAE9E2]/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9F36B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B] uppercase">
              Design &amp; Engineering Notes
            </h2>
            <ul className="space-y-4">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#A5A59D]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAE9E2]/45" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Interactive Simulator / GitHub CTAs */}
        <div className="mt-14 flex flex-wrap gap-3">
          {project.linkedSimulatorSlug && (
            <Link
              to={`/simulators/${project.linkedSimulatorSlug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#B9F36B] px-6 py-3 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#10110F] uppercase transition-colors hover:bg-[#EAE9E2]"
            >
              <Play className="h-3.5 w-3.5" />
              <span>Launch Interactive Architecture Simulator</span>
            </Link>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#EAE9E2]/18 px-6 py-3 font-mono-tech text-[11px] tracking-[0.14em] text-[#EAE9E2] uppercase transition-colors hover:border-[#B9F36B] hover:text-[#B9F36B]"
            >
              <span>View on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {/* Next Project Navigation */}
        <div className="mt-24 border-t border-[#EAE9E2]/12 pt-14">
          <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A5A59D] uppercase">
            Next Case Study
          </div>
          <Link
            to={`/projects/${nextProject.slug}`}
            data-cursor="NEXT"
            className="group mt-3 flex flex-wrap items-center justify-between gap-4"
          >
            <span className="font-display text-[clamp(2rem,5.5vw,4.8rem)] font-semibold tracking-[-0.04em] text-[#EAE9E2] transition-colors group-hover:text-[#B9F36B]">
              {nextProject.title}
            </span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EAE9E2]/20 transition-all group-hover:border-[#B9F36B] group-hover:bg-[#B9F36B] group-hover:text-[#10110F]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </motion.main>
  )
}
