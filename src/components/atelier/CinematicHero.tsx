import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown } from 'lucide-react'
import heroMonolith from '../../assets/generated/hero-monolith.jpg'
import { identity } from '../../data/portfolio'
import { Hero3DObject } from './Hero3DObject'

gsap.registerPlugin(ScrollTrigger)

function usePuneClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date())
        setTime(`${formatted} IST`)
      } catch {
        setTime('IST')
      }
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const clock = usePuneClock()

  // Subtle atmospheric dust & light shaft motes on top of hero monolith
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let width = 0
    let height = 0
    let rafId = 0
    let visible = true

    const motes = Array.from({ length: 18 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.4,
      vx: 0.00012 + Math.random() * 0.00025,
      vy: 0.00008 + Math.random() * 0.00018,
      a: 0.14 + Math.random() * 0.34,
    }))

    const resize = () => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const tick = () => {
      if (!visible) {
        rafId = 0
        return
      }
      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        m.x = (m.x + m.vx) % 1
        m.y = (m.y + m.vy) % 1
        ctx.fillStyle = `rgba(234, 233, 226, ${m.a})`
        ctx.beginPath()
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
      rafId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !rafId) rafId = requestAnimationFrame(tick)
      else if (!visible && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  // GSAP entrance + scroll-driven cinematic composition zoom & typography transition
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      // Crisp masked entrance (never slow!)
      gsap.from('.hero-reveal-line', {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform',
      })

      gsap.from('.hero-fade', {
        y: 16,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Scroll-driven visual zoom & parallax (keep full image brightness!)
        if (bgRef.current) {
          gsap.to(bgRef.current, {
            scale: 1.12,
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        }

        if (contentRef.current) {
          gsap.to(contentRef.current, {
            yPercent: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: '85% top',
              scrub: true,
            },
          })
        }
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#10110F] pt-28 pb-10 md:pt-32 md:pb-12"
    >
      {/* Cinematic Background Layer */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 origin-center will-change-transform"
      >
        <img
          src={heroMonolith}
          alt="Monumental dark brutalist architectural atrium illuminated by a diagonal shaft of light"
          className="h-full w-full object-cover object-center opacity-95"
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-55" />
        {/* Layered editorial vignettes for crisp typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#10110F]/72 via-[#10110F]/28 to-[#10110F]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10110F]/82 via-[#10110F]/22 to-[#10110F]/45" />
      </div>

      {/* Top Metadata Strip */}
      <div className="atelier-shell relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="hero-fade flex items-center gap-3 font-mono-tech text-[10.5px] tracking-[0.2em] text-[#EAE9E2]/80 uppercase">
          <span className="eyebrow-dot animate-slow-pulse" />
          <span>{identity.name}</span>
          <span className="hidden text-[#A5A59D] sm:inline">/ {identity.location}</span>
        </div>

        <div className="hero-fade flex items-center gap-4 font-mono-tech text-[10.5px] tracking-[0.18em] text-[#A5A59D] uppercase">
          <span className="hidden sm:inline">{clock}</span>
          <span className="text-[#B9F36B]/90">01 / OPENING</span>
        </div>
      </div>

      {/* Center Expressive Headline + 3D Geometric Sculpture */}
      <div ref={contentRef} className="atelier-shell relative z-10 my-auto py-12 md:py-16">
        <div className="pointer-events-none absolute -top-12 right-0 hidden h-[420px] w-[420px] opacity-95 lg:block xl:h-[500px] xl:w-[500px]">
          <Hero3DObject />
        </div>

        <p className="hero-fade relative mb-6 font-mono-tech text-[10.5px] tracking-[0.24em] text-[#B9F36B] uppercase md:text-[11px]">
          {identity.descriptor}
        </p>

        <h1 className="relative font-display text-[clamp(2.9rem,9.2vw,8.4rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-[#EAE9E2]">
          <span className="mask-clip">
            <span className="hero-reveal-line block">{identity.heroHeadlineLine1}</span>
          </span>
          <span className="mask-clip">
            <span className="hero-reveal-line block">
              THAT{' '}
              <span className="font-serif-editorial text-[1.08em] font-normal italic tracking-[-0.02em] text-[#EAE9E2]">
                MATTER
              </span>
              <span className="text-[#B9F36B]">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-fade mt-8 flex flex-col gap-6 md:mt-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg font-serif-editorial text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.2] text-[#EAE9E2]/88 italic">
            “{identity.heroSubline}”
          </p>

          <p className="max-w-xs text-sm leading-relaxed text-[#A5A59D]">
            AI engineer &amp; founder at Aurelis Digital — designing agentic systems, RAG
            pipelines, and cinematic digital products in {identity.location}.
          </p>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="atelier-shell relative z-10 flex items-center justify-between border-t border-[#EAE9E2]/12 pt-5">
        <div className="hero-fade font-mono-tech text-[10px] tracking-[0.2em] text-[#A5A59D] uppercase">
          18.5204° N · 73.8567° E
        </div>

        <button
          type="button"
          onClick={scrollToAbout}
          data-cursor="SCROLL"
          className="hero-fade group flex items-center gap-2.5 font-mono-tech text-[10px] tracking-[0.2em] text-[#EAE9E2]/80 uppercase transition-colors hover:text-[#B9F36B]"
        >
          <span>Scroll to explore</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#EAE9E2]/20 transition-all group-hover:border-[#B9F36B] group-hover:translate-y-0.5">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    </section>
  )
}
