import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { flagshipProjects } from '../../data/portfolio'
import { ProjectArtwork } from './ProjectArtwork'

gsap.registerPlugin(ScrollTrigger)

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project-showcase').forEach((card) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative border-t border-[#EAE9E2]/10 bg-[#10110F] py-24 md:py-36"
    >
      <div className="atelier-shell">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-[#EAE9E2]/12 pb-10 md:mb-24 md:flex-row md:items-end">
          <div>
            <div className="section-index mb-4 flex items-center gap-3">
              <span className="text-[#B9F36B]">03</span>
              <span>— SELECTED PROJECTS ({String(flagshipProjects.length).padStart(2, '0')})</span>
            </div>
            <h2 className="font-display text-[clamp(2.4rem,6vw,5.4rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#EAE9E2]">
              Built to{' '}
              <span className="font-serif-editorial font-normal italic text-[#EAE9E2]">think</span>,
              <br />
              shipped to{' '}
              <span className="font-serif-editorial font-normal italic text-[#B9F36B]">endure</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A5A59D]">
            Full engineering case studies and live interactive simulators spanning AI systems,
            legal tech, autonomous monitoring, blockchain, quant research, and hardware sensing.
          </p>
        </div>

        {/* Flagship Editorial Showcases */}
        <div className="flex flex-col gap-20 md:gap-32">
          {flagshipProjects.map((project, idx) => {
            const reversed = idx % 2 === 1
            return (
              <article
                key={project.slug}
                className="project-showcase grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Stage */}
                <Link
                  to={`/projects/${project.slug}`}
                  data-cursor="VIEW"
                  className={`group relative block overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#151714] transition-colors duration-500 hover:border-[#B9F36B]/50 lg:col-span-7 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ProjectArtwork
                      variant={project.imageKey}
                      className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full border border-[#EAE9E2]/18 bg-[#10110F]/82 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#EAE9E2] uppercase backdrop-blur-md transition-all duration-300 group-hover:border-[#B9F36B] group-hover:bg-[#B9F36B] group-hover:text-[#10110F]">
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </Link>

                {/* Editorial Details */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between border-b border-[#EAE9E2]/10 pb-3 font-mono-tech text-[10.5px] tracking-[0.16em] text-[#A5A59D] uppercase">
                      <span className="text-[#B9F36B]">
                        {project.num} / {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <Link
                      to={`/projects/${project.slug}`}
                      data-cursor="OPEN"
                      className="group inline-block"
                    >
                      <h3 className="font-display text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-[#EAE9E2] transition-colors group-hover:text-[#B9F36B]">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="mt-3 font-serif-editorial text-xl text-[#EAE9E2]/82 italic">
                      {project.tagline}
                    </p>

                    <p className="mt-5 text-[14.5px] leading-[1.7] text-[#A5A59D]">
                      {project.summary}
                    </p>

                    <div className="mt-6 border-l border-[#B9F36B]/50 pl-4">
                      <div className="font-mono-tech text-[9.5px] tracking-[0.18em] text-[#A5A59D] uppercase">
                        Role
                      </div>
                      <div className="mt-1 text-sm font-medium text-[#EAE9E2]">{project.role}</div>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#EAE9E2]/12 bg-[#191B18] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.05em] text-[#EAE9E2]/78"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      data-cursor="VIEW"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#EAE9E2] px-5 py-2.5 font-mono-tech text-[10.5px] font-medium tracking-[0.14em] text-[#10110F] uppercase transition-colors hover:bg-[#B9F36B]"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>

                    {project.linkedSimulatorSlug && (
                      <Link
                        to={`/simulators/${project.linkedSimulatorSlug}`}
                        data-cursor="LAB"
                        className="inline-flex items-center gap-2 rounded-full border border-[#EAE9E2]/18 px-4 py-2.5 font-mono-tech text-[10.5px] tracking-[0.14em] text-[#EAE9E2]/85 uppercase transition-colors hover:border-[#B9F36B] hover:text-[#B9F36B]"
                      >
                        <Play className="h-3 w-3" />
                        <span>Live Simulator</span>
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
