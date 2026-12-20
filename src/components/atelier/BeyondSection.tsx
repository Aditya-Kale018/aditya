import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import beyondCinema from '../../assets/generated/beyond-cinema.jpg'
import beyondExploration from '../../assets/generated/beyond-exploration.jpg'
import beyondWriting from '../../assets/generated/beyond-writing.jpg'
import { beyondItems, beyondTags } from '../../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

const IMAGE_MAP = {
  cinema: beyondCinema,
  writing: beyondWriting,
  exploration: beyondExploration,
}

export function BeyondSection() {
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      gsap.from('.beyond-reveal', {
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
        gsap.utils.toArray<HTMLElement>('.beyond-parallax').forEach((el, idx) => {
          gsap.fromTo(
            el,
            { yPercent: idx % 2 === 0 ? -4 : 4 },
            {
              yPercent: idx % 2 === 0 ? 4 : -4,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  const [cinemaItem, writingItem, exploreItem] = beyondItems

  return (
    <section
      id="beyond"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#EAE9E2]/10 bg-[#10110F] py-24 md:py-36"
    >
      <div className="atelier-shell">
        <div className="mb-14 md:mb-20">
          <div className="section-index mb-4 flex items-center gap-3">
            <span className="text-[#B9F36B]">05</span>
            <span>— BEYOND TECHNOLOGY</span>
          </div>

          <h2 className="beyond-reveal max-w-5xl font-display text-[clamp(2.3rem,6vw,5.4rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-[#EAE9E2]">
            SOMEWHERE BETWEEN{' '}
            <span className="font-serif-editorial font-normal italic text-[#EAE9E2]">logic</span>{' '}
            AND{' '}
            <span className="font-serif-editorial font-normal italic text-[#B9F36B]">
              imagination
            </span>
            .
          </h2>

          <div className="beyond-reveal mt-8 flex flex-wrap gap-2">
            {beyondTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#EAE9E2]/12 px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetrical Editorial Gallery */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Cinema — Wide Lead Frame */}
          <figure className="beyond-reveal lg:col-span-12">
            <div className="relative aspect-[16/9] max-h-[600px] w-full overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#191B18]">
              <img
                src={IMAGE_MAP[cinemaItem.imageKey!]}
                alt="Empty dark brutalist cinema projection beam cutting through soft atmospheric dust"
                loading="lazy"
                decoding="async"
                className="beyond-parallax h-[112%] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10110F]/85 via-transparent to-transparent" />
              <figcaption className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-3 md:right-8 md:bottom-8 md:left-8 md:flex-row md:items-end">
                <div>
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B9F36B] uppercase">
                    {cinemaItem.num} / {cinemaItem.tag}
                  </span>
                  <h3 className="mt-1 font-serif-editorial text-3xl text-[#EAE9E2] italic md:text-5xl">
                    {cinemaItem.title}
                  </h3>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-[#EAE9E2]/80">
                  {cinemaItem.description}
                </p>
              </figcaption>
            </div>
          </figure>

          {/* Screenwriting — Left Offset */}
          <figure className="beyond-reveal lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#191B18]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGE_MAP[writingItem.imageKey!]}
                  alt="Minimalist matte-black fountain pen and dark notebook under late-night shadow stripes"
                  loading="lazy"
                  decoding="async"
                  className="beyond-parallax h-[112%] w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#EAE9E2]/10 p-6">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B9F36B] uppercase">
                  {writingItem.num} / {writingItem.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#EAE9E2]">
                  {writingItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A59D]">
                  {writingItem.description}
                </p>
              </figcaption>
            </div>
          </figure>

          {/* Visual Exploration — Right Staggered Offset */}
          <figure className="beyond-reveal lg:col-span-6 lg:mt-16">
            <div className="overflow-hidden rounded-sm border border-[#EAE9E2]/12 bg-[#191B18]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={IMAGE_MAP[exploreItem.imageKey!]}
                  alt="Abstract prism refraction study with ivory and faint lime caustics on matte black concrete"
                  loading="lazy"
                  decoding="async"
                  className="beyond-parallax h-[112%] w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-[#EAE9E2]/10 p-6">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#B9F36B] uppercase">
                  {exploreItem.num} / {exploreItem.tag}
                </span>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#EAE9E2]">
                  {exploreItem.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A59D]">
                  {exploreItem.description}
                </p>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  )
}
