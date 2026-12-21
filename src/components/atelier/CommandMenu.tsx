import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileDown,
  Mail,
  Search,
  Sparkles,
} from 'lucide-react'
import { SocialIcon } from '../SocialIcon'
import { useNavigate } from 'react-router-dom'
import resumePdf from '../../assets/resume.pdf'
import { archiveProjects, flagshipProjects, identity } from '../../data/portfolio'

interface CommandItem {
  id: string
  group: string
  label: string
  hint?: string
  icon: React.ReactNode
  action: () => void
}

interface CommandMenuProps {
  open: boolean
  onClose: () => void
  onReplayIntro?: () => void
}

export function CommandMenu({ open, onClose, onReplayIntro }: CommandMenuProps) {
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const goSection = (id: string) => {
    onClose()
    if (window.location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 140)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
        onClose()
      }, 900)
    } catch {
      window.location.href = `mailto:${identity.email}`
      onClose()
    }
  }

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-home',
        group: 'Navigate',
        label: 'Home — Cinematic Hero',
        hint: '01',
        icon: <Compass className="h-4 w-4" />,
        action: () => goSection('home'),
      },
      {
        id: 'nav-about',
        group: 'Navigate',
        label: 'About — Engineer · Explorer · Creator',
        hint: '02',
        icon: <Compass className="h-4 w-4" />,
        action: () => goSection('about'),
      },
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Projects',
        hint: '03',
        icon: <Compass className="h-4 w-4" />,
        action: () => goSection('work'),
      },
      {
        id: 'nav-playground',
        group: 'Navigate',
        label: 'The Playground — Experimental Lab',
        hint: '04',
        icon: <Sparkles className="h-4 w-4" />,
        action: () => goSection('playground'),
      },
      {
        id: 'nav-beyond',
        group: 'Navigate',
        label: 'Beyond Technology',
        hint: '05',
        icon: <Compass className="h-4 w-4" />,
        action: () => goSection('beyond'),
      },
      {
        id: 'nav-capabilities',
        group: 'Navigate',
        label: 'Technical Capabilities',
        hint: '06',
        icon: <Compass className="h-4 w-4" />,
        action: () => goSection('capabilities'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact / Closing',
        hint: '07',
        icon: <Mail className="h-4 w-4" />,
        action: () => goSection('contact'),
      },
      ...flagshipProjects.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Case Studies',
        label: `${p.title} — ${p.category}`,
        hint: 'Open',
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          onClose()
          navigate(`/projects/${p.slug}`)
        },
      })),
      ...archiveProjects.map((a) => ({
        id: `arch-${a.slug}`,
        group: 'Interactive Simulators',
        label: `${a.title} — ${a.kind}`,
        hint: 'Lab',
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          onClose()
          navigate(`/simulators/${a.slug}`)
        },
      })),
      {
        id: 'link-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile',
        hint: '@Aditya-Kale018',
        icon: <SocialIcon icon="github" size={16} />,
        action: () => {
          window.open(identity.githubUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'link-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        icon: <SocialIcon icon="linkedin" size={16} />,
        action: () => {
          window.open(identity.linkedinUrl, '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
      {
        id: 'link-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: <FileDown className="h-4 w-4" />,
        action: () => {
          const link = document.createElement('a')
          link.href = resumePdf
          link.download = 'Aditya-Kale-Resume.pdf'
          document.body.appendChild(link)
          link.click()
          link.remove()
          onClose()
        },
      },
      {
        id: 'action-email',
        group: 'Quick Actions',
        label: copied ? 'Copied email address!' : 'Copy Email Address',
        hint: identity.email,
        icon: <Copy className="h-4 w-4" />,
        action: copyEmail,
      },
      ...(onReplayIntro
        ? [
            {
              id: 'action-replay-intro',
              group: 'Quick Actions',
              label: 'Replay 3D Monolith Intro',
              hint: '3D',
              icon: <Sparkles className="h-4 w-4" />,
              action: () => {
                onClose()
                onReplayIntro()
              },
            },
          ]
        : []),
    ],
    [copied, navigate, onReplayIntro],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint ?? '').toLowerCase().includes(q),
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault()
        filtered[selectedIndex].action()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, filtered, selectedIndex, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/72 px-4 pt-[12vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#EAE9E2]/15 bg-[#151714] shadow-[0_32px_100px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center gap-3 border-b border-[#EAE9E2]/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-[#A5A59D]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent text-sm text-[#EAE9E2] placeholder-[#A5A59D]/70 outline-none"
              />
              <kbd className="rounded border border-[#EAE9E2]/15 px-1.5 py-0.5 font-mono-tech text-[10px] text-[#A5A59D]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono-tech text-xs text-[#A5A59D]">
                  No commands match “{query}”.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="px-3 pt-3 pb-1.5 font-mono-tech text-[9.5px] tracking-[0.18em] text-[#A5A59D]/70 uppercase">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(idx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          active
                            ? 'bg-[#B9F36B] text-[#10110F]'
                            : 'text-[#EAE9E2]/88 hover:bg-[#EAE9E2]/6'
                        }`}
                      >
                        <span className="flex items-center gap-3 truncate">
                          <span className={active ? 'text-[#10110F]' : 'text-[#A5A59D]'}>
                            {item.icon}
                          </span>
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.hint && (
                          <span
                            className={`shrink-0 font-mono-tech text-[10px] ${
                              active ? 'text-[#10110F]/75' : 'text-[#A5A59D]/75'
                            }`}
                          >
                            {item.hint}
                          </span>
                        )}
                      </button>
                    </div>
                  )
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#EAE9E2]/10 bg-[#10110F]/60 px-4 py-2 font-mono-tech text-[10px] text-[#A5A59D]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>Aditya Kale Atelier</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
