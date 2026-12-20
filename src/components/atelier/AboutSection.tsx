import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portraitImg from '../../assets/aditya.png'
import { aboutContent, identity } from '../../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const imageWrapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (imageWrapRef.current) {
          gsap.fromTo(
            imageWrapRef.current.querySelector('img'),
            { scale: 1.08, yPercent: -4 },
            {
              scale: 1,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: imageWrapRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        }
      })
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-[#EAE9E2]/10 bg-[#10110F] py-24 md:py-36"
    >
      <div className="atelier-shell">
        {/* Section header */}
        <div className="mb-14 flex items-center justify-between md:mb-20">
          <div className="section-index flex items-center gap-3">
            <span className="text-[#B9F36B]">{aboutContent.index}</span>
            <span>— {aboutContent.label}</span>
          </div>
          <span className="hidden font-mono-tech text-[10px] tracking-[0.18em] text-[#A5A59D] uppercase sm:inline">
            {identity.location}
          </span>
        </div>

        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Headline + intro */}
          <div className="lg:col-span-8">
            <h2 className="about-reveal font-display text-[clamp(2.2rem,5.4vw,4.7rem)] leading-[0.98] font-medium tracking-[-0.035em] text-[#EAE9E2]">
              {aboutContent.headlineLead}{' '}
              <span className="font-serif-editorial font-normal italic text-[#B9F36B]">
                {aboutContent.headlineAccent}
              </span>
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10">
              <p className="about-reveal text-[15px] leading-[1.7] text-[#EAE9E2]/82">
                {aboutContent.intro}
              </p>
              <p className="about-reveal text-[15px] leading-[1.7] text-[#A5A59D]">
                {aboutContent.subIntro}
              </p>
            </div>
          </div>

          {/* Monochrome Editorial Portrait */}
          <div className="about-reveal lg:col-span-4">
            <div
              ref={imageWrapRef}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#191B18]"
            >
              <img
                src={portraitImg}
                alt="Portrait of Aditya Kale"
                loading="lazy"
                className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10110F]/80 via-transparent to-transparent" />
              <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-end justify-between">
                <div>
                  <div className="font-display text-sm font-medium text-[#EAE9E2]">
                    {identity.name}
                  </div>
                  <div className="font-mono-tech text-[9.5px] tracking-[0.16em] text-[#B9F36B] uppercase">
                    {identity.venture}
                  </div>
                </div>
                <span className="font-mono-tech text-[9.5px] tracking-[0.14em] text-[#EAE9E2]/70">
                  PORTRAIT // 01
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Three Identity Dimensions */}
        <div className="mt-20 grid grid-cols-1 border-t border-[#EAE9E2]/12 md:mt-28 md:grid-cols-3">
          {aboutContent.dimensions.map((dim, idx) => (
            <div
              key={dim.num}
              className={`about-reveal group flex flex-col justify-between py-9 transition-colors md:py-12 ${
                idx < 2 ? 'border-b border-[#EAE9E2]/12 md:border-r md:border-b-0 md:pr-10' : ''
              } ${idx > 0 ? 'md:pl-10' : ''}`}
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-[0.2em] text-[#B9F36B]">
                    {dim.num}
                  </span>
                  <span className="h-px w-10 bg-[#EAE9E2]/18 transition-all duration-500 group-hover:w-16 group-hover:bg-[#B9F36B]" />
                </div>

                <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#EAE9E2] transition-colors group-hover:text-[#B9F36B] md:text-4xl">
                  {dim.title}
                </h3>
                <p className="mt-2 font-serif-editorial text-xl text-[#EAE9E2]/80 italic">
                  {dim.subtitle}
                </p>

                <p className="mt-5 text-sm leading-[1.7] text-[#A5A59D]">{dim.description}</p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {dim.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-full border border-[#EAE9E2]/12 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.06em] text-[#EAE9E2]/70"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
