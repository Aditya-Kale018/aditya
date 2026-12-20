import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Activity, ArrowLeft, ArrowRight, RadioTower } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { SimulatorConsole } from '../components/atelier/SimulatorConsole'
import { projects, type LiveMetric, type LiveProcessStep } from '../data/projects'

const EASE = [0.22, 1, 0.36, 1] as const

function useLiveMetric(metric: LiveMetric) {
  const [value, setValue] = useState(metric.base)

  useEffect(() => {
    setValue(metric.base)
    const id = setInterval(() => {
      setValue((current) => {
        const next = current + (Math.random() - 0.5) * metric.jitter
        return Math.max(0, Math.round(next))
      })
    }, metric.tickMs ?? 1400)

    return () => clearInterval(id)
  }, [metric])

  return value
}

function formatMetric(value: number, metric: LiveMetric) {
  if (metric.prefix === '0.') {
    return `${metric.prefix}${String(value).padStart(3, '0')}${metric.suffix ?? ''}`
  }

  return `${metric.prefix ?? ''}${value.toLocaleString('en-IN')}${metric.suffix ?? ''}`
}

function MetricCell({ metric, index }: { metric: LiveMetric; index: number }) {
  const value = useLiveMetric(metric)

  return (
    <div
      className={`px-5 py-6 sm:px-7 ${
        index < 3 ? 'border-b border-[#EAE9E2]/10 sm:border-r sm:border-b-0' : ''
      } ${index === 0 ? 'border-r border-[#EAE9E2]/10' : ''} ${
        index === 2 ? 'border-r border-[#EAE9E2]/10 border-b-0' : ''
      }`}
    >
      <div className="mb-2 flex items-center gap-2 font-mono-tech text-[9.5px] tracking-[0.18em] text-[#A5A59D] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B9F36B]/80" />
        <span>{metric.label}</span>
      </div>
      <div className="font-display text-2xl font-semibold tracking-tight text-[#EAE9E2] tabular-nums sm:text-3xl">
        {formatMetric(value, metric)}
      </div>
    </div>
  )
}

function ProcessMap({
  activeIndex,
  onSelect,
  process,
}: {
  activeIndex: number
  onSelect: (index: number) => void
  process: LiveProcessStep[]
}) {
  return (
    <div className="relative rounded-xl border border-[#EAE9E2]/12 bg-[#191B18]/75 p-4 backdrop-blur-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#A5A59D] uppercase">
        <span>Architecture Pipeline</span>
        <span className="text-[#B9F36B]">Interactive</span>
      </div>

      <div className="relative">
        <div className="absolute top-6 bottom-6 left-[19px] w-px bg-gradient-to-b from-[#B9F36B]/60 via-[#EAE9E2]/15 to-transparent" />
        <div className="relative grid gap-2.5">
          {process.map((step, processIndex) => {
            const isActive = processIndex === activeIndex

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => onSelect(processIndex)}
                className={`relative grid gap-1 rounded-lg border px-4 py-3.5 pl-11 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-[#B9F36B]/70 bg-[#B9F36B] text-[#10110F]'
                    : 'border-[#EAE9E2]/10 bg-[#10110F]/80 text-[#EAE9E2] hover:border-[#B9F36B]/40 hover:bg-[#20231E]'
                }`}
              >
                <span
                  className={`absolute top-4 left-[13px] h-3.5 w-3.5 rounded-full border-2 transition-transform duration-300 ${
                    isActive
                      ? 'scale-110 border-[#10110F] bg-[#10110F]'
                      : 'border-[#B9F36B]/70 bg-[#10110F]'
                  }`}
                />
                <span
                  className={`font-mono-tech text-[9.5px] font-medium tracking-[0.18em] uppercase ${
                    isActive ? 'text-[#10110F]/70' : 'text-[#B9F36B]'
                  }`}
                >
                  Layer {String(processIndex + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-[15px] leading-tight font-semibold">
                  {step.title}
                </span>
                <span
                  className={`line-clamp-2 text-[12px] leading-[1.5] ${
                    isActive ? 'text-[#10110F]/80' : 'text-[#A5A59D]'
                  }`}
                >
                  {step.detail}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export function LiveProject() {
  const { slug } = useParams()
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined
  const activeProject = project ?? projects[0]
  const nextProject = projects[(Math.max(0, projectIndex) + 1) % projects.length]

  const [index, setIndex] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const scrollerRef = useRef<HTMLElement | null>(null)
  const stageRefs = useRef<Array<HTMLDivElement | null>>([])

  const stages = activeProject.live.stages
  const process = activeProject.live.process
  const stage = stages[index]
  const activeProcessIndex =
    stage.processIndex ??
    Math.min(process.length - 1, Math.floor((index * process.length) / stages.length))
  const activeProcess = process[activeProcessIndex]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    setIndex(0)
    setScrollProgress(0)
    stageRefs.current = []
  }, [activeProject.slug])

  useEffect(() => {
    let frame = 0

    const updateFromScroll = () => {
      const scroller = scrollerRef.current
      if (!scroller) return

      const viewportMarker = window.innerHeight * 0.45
      const nearest = stageRefs.current.reduce(
        (best, element, stageIndex) => {
          if (!element) return best
          const rect = element.getBoundingClientRect()
          const distance = Math.abs(rect.top + rect.height * 0.35 - viewportMarker)
          return distance < best.distance ? { distance, stageIndex } : best
        },
        { distance: Number.POSITIVE_INFINITY, stageIndex: 0 },
      )

      setIndex(nearest.stageIndex)

      const rect = scroller.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const rawProgress = travel > 0 ? (window.innerHeight * 0.4 - rect.top) / travel : 0
      setScrollProgress(Math.min(1, Math.max(0, rawProgress)))
    }

    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateFromScroll)
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [stages.length])

  const scrollToStage = (stageIndex: number) => {
    stageRefs.current[stageIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const scrollToProcess = (processIndex: number) => {
    const explicitStageIndex = stages.findIndex((item) => item.processIndex === processIndex)
    const fallbackStageIndex = Math.min(
      stages.length - 1,
      Math.max(0, Math.ceil(((processIndex + 0.5) * stages.length) / process.length) - 1),
    )

    scrollToStage(explicitStageIndex >= 0 ? explicitStageIndex : fallbackStageIndex)
  }

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="min-h-screen bg-[#10110F] pt-28 pb-20 text-[#EAE9E2] md:pt-36"
    >
      {/* Hero Header */}
      <section className="atelier-shell pb-14 md:pb-20">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#A5A59D] uppercase transition-colors hover:text-[#B9F36B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#B9F36B]/30 bg-[#B9F36B]/[0.07] px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#B9F36B] uppercase">
            <RadioTower className="h-3.5 w-3.5" />
            <span>Live-Simulated Walkthrough</span>
          </span>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-3 font-mono-tech text-[11px] tracking-[0.18em] text-[#B9F36B] uppercase">
          <span>Simulator {project.num}</span>
          <span className="text-[#EAE9E2]/30">/</span>
          <span className="text-[#A5A59D]">{project.live.domain}</span>
        </div>

        <h1 className="max-w-[16ch] font-display text-[clamp(2.6rem,7.2vw,6.2rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#EAE9E2]">
          {project.title}
        </h1>

        <p className="mt-5 max-w-2xl font-serif-editorial text-[clamp(1.4rem,2.6vw,2.1rem)] leading-[1.2] text-[#EAE9E2]/85 italic">
          {project.live.subtitle}
        </p>

        <p className="mt-5 max-w-2xl text-sm leading-[1.75] text-[#A5A59D] sm:text-[15px]">
          {project.live.note}
        </p>
      </section>

      {/* Live Telemetry Metric Strip */}
      <section className="border-y border-[#EAE9E2]/12 bg-[#141613]">
        <div className="atelier-shell grid grid-cols-2 px-0 sm:grid-cols-4">
          {project.live.metrics.map((metric, metricIndex) => (
            <MetricCell key={metric.label} metric={metric} index={metricIndex} />
          ))}
        </div>
      </section>

      {/* Interactive Hands-On Control Deck */}
      <section className="atelier-shell pt-12 md:pt-16">
        <SimulatorConsole slug={project.slug} />
      </section>

      {/* Scroll-Driven Architecture Walkthrough */}
      <section ref={scrollerRef} className="atelier-shell py-16 md:py-24">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-1.5 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#B9F36B] uppercase">
              {project.live.simulatorLabel}
            </div>
            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#A5A59D]">
              <Activity className="h-3.5 w-3.5 text-[#B9F36B]" />
              <span>
                {project.live.systemMode} · Stage {String(index + 1).padStart(2, '0')} of{' '}
                {String(stages.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <span className="rounded-full border border-[#EAE9E2]/14 bg-[#191B18] px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#EAE9E2]/75 uppercase">
            Scroll Driven
          </span>
        </div>

        {/* Scroll Progress Rail */}
        <div className="mb-10 h-[2px] w-full overflow-hidden rounded-full bg-[#EAE9E2]/10">
          <motion.div
            className="h-full bg-[#B9F36B]"
            initial={false}
            animate={{ width: `${scrollProgress * 100}%` }}
            transition={{ duration: 0.16, ease: 'linear' }}
          />
        </div>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(390px,0.86fr)] lg:gap-14">
          {/* Left: Scrollable Stage Narrative */}
          <div className="space-y-6">
            {stages.map((item, stageIndex) => {
              const isActive = stageIndex === index

              return (
                <div
                  key={item.id}
                  ref={(node) => {
                    stageRefs.current[stageIndex] = node
                  }}
                  className={`flex min-h-[44vh] flex-col justify-center rounded-xl border p-6 transition-all duration-300 sm:p-10 lg:min-h-[58vh] ${
                    isActive
                      ? 'border-[#B9F36B]/55 bg-[#191B18]/85 shadow-[0_24px_80px_rgba(0,0,0,0.4)]'
                      : 'border-[#EAE9E2]/10 bg-[#141613]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => scrollToStage(stageIndex)}
                    className="mb-5 text-left"
                  >
                    <span
                      className={`mb-3 flex items-center gap-2.5 font-mono-tech text-[10.5px] tracking-[0.2em] uppercase ${
                        isActive ? 'text-[#B9F36B]' : 'text-[#A5A59D]/60'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-[#B9F36B] shadow-[0_0_10px_rgba(185,243,107,0.7)]' : 'bg-[#EAE9E2]/25'
                        }`}
                      />
                      Stage {String(stageIndex + 1).padStart(2, '0')}
                    </span>

                    <span
                      className={`block font-display text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.03] font-semibold tracking-[-0.03em] transition-colors ${
                        isActive ? 'text-[#EAE9E2]' : 'text-[#EAE9E2]/40'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>

                  <p
                    className={`max-w-xl text-[15px] leading-[1.75] transition-colors sm:text-base ${
                      isActive ? 'text-[#A5A59D]' : 'text-[#A5A59D]/45'
                    }`}
                  >
                    {item.detail}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-1.5">
                    {project.stack.map((tag) => (
                      <span
                        key={`${item.id}-${tag}`}
                        className={`rounded-full border px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.04em] transition-colors duration-300 ${
                          isActive
                            ? 'border-[#EAE9E2]/18 bg-[#10110F] text-[#EAE9E2]/80'
                            : 'border-[#EAE9E2]/8 text-[#A5A59D]/40'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: Sticky Interactive Pipeline + Telemetry */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            {/* Quick Stage Switcher */}
            <div className="mb-4 flex gap-1.5 overflow-x-auto pb-2">
              {stages.map((item, stageIndex) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToStage(stageIndex)}
                  aria-label={`Scroll to ${item.label}`}
                  className={`h-8 min-w-9 rounded-full border font-mono-tech text-[10.5px] font-medium transition-colors duration-200 ${
                    stageIndex === index
                      ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F]'
                      : 'border-[#EAE9E2]/14 bg-[#191B18] text-[#A5A59D] hover:border-[#B9F36B]/50 hover:text-[#EAE9E2]'
                  }`}
                >
                  {String(stageIndex + 1).padStart(2, '0')}
                </button>
              ))}
            </div>

            <div className="mb-6 grid gap-4">
              <ProcessMap
                activeIndex={activeProcessIndex}
                process={process}
                onSelect={scrollToProcess}
              />

              {/* Telemetry Console */}
              <div className="rounded-xl border border-[#EAE9E2]/12 bg-[#141613] p-5">
                <div className="mb-4 flex items-center justify-between font-mono-tech text-[10px] tracking-[0.18em] text-[#A5A59D] uppercase">
                  <span>Telemetry Stream</span>
                  <span className="flex items-center gap-1.5 text-[#B9F36B]">
                    <span className="eyebrow-dot animate-slow-pulse" />
                    Nominal
                  </span>
                </div>
                <div className="space-y-2.5">
                  {project.live.telemetry.map((item, telemetryIndex) => {
                    const lit = telemetryIndex <= index % project.live.telemetry.length
                    return (
                      <motion.div
                        key={item}
                        className="flex items-center justify-between gap-4 border-b border-[#EAE9E2]/8 pb-2.5 font-mono-tech text-[11.5px] last:border-b-0 last:pb-0"
                        initial={false}
                        animate={{ opacity: lit ? 1 : 0.35 }}
                        transition={{ duration: 0.3, ease: EASE }}
                      >
                        <span className="text-[#EAE9E2]/85">{item}</span>
                        <span
                          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                            lit ? 'bg-[#B9F36B]' : 'bg-[#EAE9E2]/30'
                          }`}
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Active Process Detail Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.slug}-${activeProcess.title}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="rounded-xl border border-[#EAE9E2]/12 bg-[#191B18]/75 p-5"
              >
                <div className="mb-2 font-mono-tech text-[10px] tracking-[0.18em] text-[#B9F36B] uppercase">
                  Process Layer {String(activeProcessIndex + 1).padStart(2, '0')} · Stage{' '}
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h2 className="font-display text-xl font-semibold text-[#EAE9E2]">
                  {activeProcess.title}
                </h2>
                <p className="mt-2 text-sm leading-[1.65] text-[#A5A59D]">{activeProcess.detail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {activeProcess.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#EAE9E2]/12 bg-[#10110F] px-2.5 py-1 font-mono-tech text-[10px] text-[#EAE9E2]/78"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Next Simulator Navigation */}
      <section className="atelier-shell border-t border-[#EAE9E2]/12 pt-14">
        <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A5A59D] uppercase">
          Next Interactive Simulator
        </div>
        <Link
          to={`/simulators/${nextProject.slug}`}
          data-cursor="NEXT"
          className="group mt-3 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="font-display text-[clamp(1.8rem,4.8vw,3.8rem)] font-semibold tracking-[-0.035em] text-[#EAE9E2] transition-colors group-hover:text-[#B9F36B]">
            {nextProject.title}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#EAE9E2]/20 transition-all group-hover:border-[#B9F36B] group-hover:bg-[#B9F36B] group-hover:text-[#10110F]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE9E2]/10 pt-6 font-mono-tech text-[10.5px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>Simulated walkthrough · not live production telemetry</span>
          <Link to="/" className="transition-colors hover:text-[#B9F36B]">
            Back to portfolio
          </Link>
        </div>
      </section>
    </motion.main>
  )
}
