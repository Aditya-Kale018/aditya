import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, FileDown, Mail, Send } from 'lucide-react'
import { SocialIcon } from '../SocialIcon'
import resumePdf from '../../assets/resume.pdf'
import { identity } from '../../data/portfolio'
import { MagneticButton } from './MagneticButton'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(identity.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${identity.email}`
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error')
      setErrorText('Please complete your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error')
      setErrorText('Please enter a valid email address.')
      return
    }

    setErrorText('')
    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    )
    window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#EAE9E2]/12 bg-[#10110F] pt-24 pb-12 md:pt-36 md:pb-16"
    >
      {/* Subtle lime ambient horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[#B9F36B]/[0.055] blur-[120px]"
      />

      <div className="atelier-shell relative z-10">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="section-index flex items-center gap-3">
            <span className="text-[#B9F36B]">07</span>
            <span>— CONTACT / CLOSING</span>
          </div>
          <div className="flex items-center gap-2.5 rounded-full border border-[#B9F36B]/30 bg-[#B9F36B]/[0.07] px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.16em] text-[#B9F36B] uppercase">
            <span className="eyebrow-dot animate-slow-pulse" />
            <span>{identity.availability}</span>
          </div>
        </div>

        {/* Dramatic Headline */}
        <h2 className="font-display text-[clamp(2.8rem,8.4vw,7.8rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[#EAE9E2]">
          LET&apos;S MAKE
          <br />
          SOMETHING{' '}
          <span className="font-serif-editorial font-normal italic text-[#B9F36B]">
            UNFORGETTABLE
          </span>
          .
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Direct Channels */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="max-w-md text-[15px] leading-[1.75] text-[#A5A59D]">
                Whether you&apos;re building an AI-native product, hiring for ambitious engineering
                work, or want to collaborate on something unusual — I&apos;d love to hear from you.
              </p>

              {/* Email Copy Button */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton strength={0.2}>
                  <button
                    type="button"
                    onClick={handleCopy}
                    data-cursor="COPY"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#EAE9E2] px-5 py-3 font-mono-tech text-xs font-medium tracking-[0.06em] text-[#10110F] transition-colors hover:bg-[#B9F36B]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Email Copied!' : identity.email}</span>
                  </button>
                </MagneticButton>

                <a
                  href={resumePdf}
                  download="Aditya-Kale-Resume.pdf"
                  data-cursor="PDF"
                  className="inline-flex items-center gap-2 rounded-full border border-[#EAE9E2]/18 px-5 py-3 font-mono-tech text-xs tracking-[0.12em] text-[#EAE9E2] uppercase transition-colors hover:border-[#B9F36B] hover:text-[#B9F36B]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <div className="divide-y divide-[#EAE9E2]/10 border-y border-[#EAE9E2]/10">
              <a
                href={identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-[#EAE9E2] transition-colors hover:text-[#B9F36B]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[#A5A59D] transition-colors group-hover:text-[#B9F36B]">
                    <SocialIcon icon="github" size={16} />
                  </span>
                  <span>GitHub</span>
                </span>
                <span className="flex items-center gap-2 font-mono-tech text-[11px] text-[#A5A59D]">
                  @Aditya-Kale018
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href={identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-[#EAE9E2] transition-colors hover:text-[#B9F36B]"
              >
                <span className="flex items-center gap-3">
                  <span className="text-[#A5A59D] transition-colors group-hover:text-[#B9F36B]">
                    <SocialIcon icon="linkedin" size={16} />
                  </span>
                  <span>LinkedIn</span>
                </span>
                <span className="flex items-center gap-2 font-mono-tech text-[11px] text-[#A5A59D]">
                  Connect
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href={`mailto:${identity.email}`}
                className="group flex items-center justify-between py-4 text-sm text-[#EAE9E2] transition-colors hover:text-[#B9F36B]"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[#A5A59D] group-hover:text-[#B9F36B]" />
                  <span>Direct Email</span>
                </span>
                <span className="flex items-center gap-2 font-mono-tech text-[11px] text-[#A5A59D]">
                  Open mail
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </div>
          </div>

          {/* Functional Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-[#EAE9E2]/12 bg-[#191B18]/65 p-6 backdrop-blur-sm sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono-tech text-[10.5px] tracking-[0.18em] text-[#EAE9E2] uppercase">
                Send a Note
              </span>
              <span className="font-mono-tech text-[10px] text-[#A5A59D]">
                Opens your mail client with pre-filled draft
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
                  Name
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-lg border border-[#EAE9E2]/14 bg-[#10110F] px-4 py-3 text-sm text-[#EAE9E2] placeholder-[#A5A59D]/55 outline-none transition-colors focus:border-[#B9F36B]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
                  Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="rounded-lg border border-[#EAE9E2]/14 bg-[#10110F] px-4 py-3 text-sm text-[#EAE9E2] placeholder-[#A5A59D]/55 outline-none transition-colors focus:border-[#B9F36B]"
                />
              </label>
            </div>

            <label className="mt-5 flex flex-col gap-2">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
                Message
              </span>
              <textarea
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project, idea, or role..."
                className="resize-none rounded-lg border border-[#EAE9E2]/14 bg-[#10110F] px-4 py-3 text-sm text-[#EAE9E2] placeholder-[#A5A59D]/55 outline-none transition-colors focus:border-[#B9F36B]"
              />
            </label>

            {status === 'error' && (
              <p className="mt-4 font-mono-tech text-xs text-red-400" role="alert">
                {errorText}
              </p>
            )}

            {status === 'sent' && (
              <p className="mt-4 font-mono-tech text-xs text-[#B9F36B]" role="status">
                Draft prepared — complete sending inside your mail app, or copy {identity.email}.
              </p>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#A5A59D] uppercase">
                {identity.location}
              </span>
              <button
                type="submit"
                className="group inline-flex items-center gap-2 rounded-full bg-[#B9F36B] px-6 py-3 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#10110F] uppercase transition-colors hover:bg-[#EAE9E2]"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </form>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[#EAE9E2]/10 pt-8 font-mono-tech text-[10.5px] tracking-[0.16em] text-[#A5A59D] uppercase sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {identity.name} — {identity.venture}
          </span>
          <span>Engineered with restraint · Press ⌘K anywhere</span>
        </div>
      </div>
    </footer>
  )
}
