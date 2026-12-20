import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { capabilityCategories } from '../../data/portfolio'

export function CapabilitiesSection() {
  const [openIndex, setOpenIndex] = useState<number>(2) // Default open AI / ML

  return (
    <section
      id="capabilities"
      className="relative border-t border-[#EAE9E2]/10 bg-[#191B18]/45 py-24 md:py-36"
    >
      <div className="atelier-shell">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="section-index mb-4 flex items-center gap-3">
              <span className="text-[#B9F36B]">06</span>
              <span>— TECHNICAL CAPABILITIES</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-[#EAE9E2]">
              Craft across{' '}
              <span className="font-serif-editorial font-normal italic text-[#B9F36B]">
                every layer
              </span>
              .
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-[#A5A59D]">
            Organized by discipline — zero arbitrary skill percentages, only systems I actively
            design, build, and explore.
          </p>
        </div>

        {/* Interactive Typographic Ledger */}
        <div className="divide-y divide-[#EAE9E2]/12 border-y border-[#EAE9E2]/12">
          {capabilityCategories.map((group, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={group.category} className="group">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="grid w-full grid-cols-12 items-center gap-4 py-7 text-left transition-colors md:py-9"
                >
                  <span className="col-span-2 font-mono-tech text-[11px] tracking-[0.18em] text-[#B9F36B] sm:col-span-1">
                    {group.num}
                  </span>

                  <span
                    className={`col-span-8 font-display text-2xl font-medium tracking-[-0.03em] transition-colors sm:col-span-4 md:text-4xl ${
                      isOpen ? 'text-[#B9F36B]' : 'text-[#EAE9E2] group-hover:text-[#B9F36B]'
                    }`}
                  >
                    {group.category}
                  </span>

                  <span className="hidden flex-wrap gap-2 sm:col-span-6 sm:flex">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-full border px-3 py-1 font-mono-tech text-[10.5px] tracking-[0.04em] transition-colors ${
                          isOpen
                            ? 'border-[#B9F36B]/50 bg-[#B9F36B]/10 text-[#EAE9E2]'
                            : 'border-[#EAE9E2]/14 text-[#A5A59D]'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </span>

                  <span className="col-span-2 flex justify-end sm:col-span-1">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#EAE9E2]/16 transition-all duration-300 ${
                        isOpen
                          ? 'rotate-45 border-[#B9F36B] bg-[#B9F36B] text-[#10110F]'
                          : 'text-[#EAE9E2]/70 group-hover:border-[#B9F36B]'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-6 pb-8 sm:pl-[8.333%] md:grid-cols-12 md:pb-10">
                        <div className="md:col-span-6">
                          <p className="text-sm leading-[1.75] text-[#A5A59D]">{group.note}</p>
                          <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
                            {group.skills.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-[#B9F36B]/40 bg-[#B9F36B]/10 px-2.5 py-1 font-mono-tech text-[10px] text-[#EAE9E2]"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="md:col-span-6 md:pl-8">
                          <div className="mb-2 font-mono-tech text-[9.5px] tracking-[0.18em] text-[#A5A59D]/75 uppercase">
                            Applied In
                          </div>
                          <div className="flex flex-wrap gap-x-5 gap-y-2">
                            {group.connected.map((project) => (
                              <span
                                key={project}
                                className="font-serif-editorial text-lg text-[#EAE9E2] italic"
                              >
                                {project}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
