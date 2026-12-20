import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function CustomCursor() {
  const { pathname } = useLocation()
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [label, setLabel] = useState<string>('')
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  // Clear sticky cursor badge (e.g. "VIEW") when navigating between routes
  useEffect(() => {
    setLabel('')
    setPressed(false)
  }, [pathname])

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)
    document.body.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)
      schedule()

      const target = e.target as HTMLElement | null
      const labeled = target?.closest('[data-cursor]') as HTMLElement | null
      const interactive = target?.closest('a, button, input, textarea, select, [role="button"]')

      if (labeled?.dataset.cursor) {
        setLabel(labeled.dataset.cursor)
      } else if (interactive) {
        setLabel('DOT')
      } else {
        setLabel('')
      }
    }

    const onLeave = () => setVisible(false)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    const tick = () => {
      const dx = mouseX - ringX
      const dy = mouseY - ringY
      ringX += dx * 0.22
      ringY += dy * 0.22

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafId)
    }
  }, [])

  if (!enabled) return null

  const hasText = Boolean(label && label !== 'DOT')
  const isInteractive = label === 'DOT'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] hidden transition-opacity duration-300 lg:block"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#B9F36B] transition-opacity duration-200"
        style={{ opacity: hasText ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          hasText
            ? 'h-16 w-16 border-[#B9F36B] bg-[#B9F36B] text-[#10110F]'
            : isInteractive
              ? 'h-10 w-10 border-[#B9F36B]/80 bg-[#B9F36B]/10'
              : 'h-7 w-7 border-[#EAE9E2]/35 bg-transparent'
        } ${pressed ? 'scale-90' : 'scale-100'}`}
      >
        {hasText && (
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.14em] uppercase">
            {label}
          </span>
        )}
      </div>
    </div>
  )
}
