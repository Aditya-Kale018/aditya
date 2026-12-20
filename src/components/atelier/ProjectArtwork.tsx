import { useEffect, useRef } from 'react'

type VisualKey =
  | 'caseease'
  | 'sentry'
  | 'groupledger'
  | 'urbanpulse'
  | 'cityflow'
  | 'quantcore'
  | 'senate'
  | 'power'

interface ProjectArtworkProps {
  variant: VisualKey
  className?: string
}

export function ProjectArtwork({ variant, className = '' }: ProjectArtworkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let rafId = 0
    let t = 0
    let hoverX = 0.5
    let hoverY = 0.5
    let isVisible = false

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      hoverX = (e.clientX - rect.left) / Math.max(1, rect.width)
      hoverY = (e.clientY - rect.top) / Math.max(1, rect.height)
    }
    container.addEventListener('pointermove', onMove)

    const drawCaseEase = () => {
      // Ordered judicial glass & basalt columns with surgical lime alignment scanline
      ctx.fillStyle = '#121411'
      ctx.fillRect(0, 0, width, height)

      const grad = ctx.createRadialGradient(
        width * (0.3 + hoverX * 0.4),
        height * (0.2 + hoverY * 0.35),
        10,
        width * 0.5,
        height * 0.5,
        width * 0.85,
      )
      grad.addColorStop(0, 'rgba(234, 233, 226, 0.14)')
      grad.addColorStop(0.6, 'rgba(25, 27, 24, 0.6)')
      grad.addColorStop(1, 'rgba(16, 17, 15, 1)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      const cols = 10
      const gap = width * 0.018
      const padX = width * 0.08
      const colW = (width - padX * 2 - gap * (cols - 1)) / cols
      for (let i = 0; i < cols; i++) {
        const wave = Math.sin(t * 0.7 + i * 0.65) * 0.08
        const h = height * (0.32 + (i % 3) * 0.12 + wave + (i === 4 || i === 5 ? 0.12 : 0))
        const x = padX + i * (colW + gap)
        const y = height - h - height * 0.1

        const colGrad = ctx.createLinearGradient(x, y, x + colW, y + h)
        colGrad.addColorStop(0, 'rgba(234, 233, 226, 0.18)')
        colGrad.addColorStop(0.5, 'rgba(234, 233, 226, 0.05)')
        colGrad.addColorStop(1, 'rgba(16, 17, 15, 0.9)')
        ctx.fillStyle = colGrad
        ctx.fillRect(x, y, colW, h)

        ctx.strokeStyle = 'rgba(234, 233, 226, 0.16)'
        ctx.lineWidth = 1
        ctx.strokeRect(x, y, colW, h)

        // Internal docket notch lines
        for (let r = 1; r < 5; r++) {
          const ly = y + (h / 5) * r
          ctx.strokeStyle = 'rgba(234, 233, 226, 0.07)'
          ctx.beginPath()
          ctx.moveTo(x + 6, ly)
          ctx.lineTo(x + colW - 6, ly)
          ctx.stroke()
        }
      }

      // Surgical lime alignment beam
      const scanY = height * (0.28 + Math.sin(t * 0.55) * 0.22 + 0.18)
      ctx.strokeStyle = 'rgba(185, 243, 107, 0.85)'
      ctx.lineWidth = 1.25
      ctx.beginPath()
      ctx.moveTo(0, scanY)
      ctx.lineTo(width, scanY)
      ctx.stroke()

      const scanGlow = ctx.createLinearGradient(0, scanY - 28, 0, scanY + 28)
      scanGlow.addColorStop(0, 'rgba(185, 243, 107, 0)')
      scanGlow.addColorStop(0.5, 'rgba(185, 243, 107, 0.14)')
      scanGlow.addColorStop(1, 'rgba(185, 243, 107, 0)')
      ctx.fillStyle = scanGlow
      ctx.fillRect(0, scanY - 28, width, 56)

      // Timestamp node indicator
      const nx = width * (0.25 + ((Math.sin(t * 0.35) + 1) / 2) * 0.5)
      ctx.fillStyle = '#B9F36B'
      ctx.beginPath()
      ctx.arc(nx, scanY, 3.5, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawSentry = () => {
      // Precision anodized server fins with calm autonomous radar pulse
      ctx.fillStyle = '#0D0E0C'
      ctx.fillRect(0, 0, width, height)

      const finCount = 26
      const spacing = width / (finCount + 1)
      const cx = width * (0.48 + (hoverX - 0.5) * 0.14)
      const cy = height * (0.5 + (hoverY - 0.5) * 0.12)

      for (let i = 1; i <= finCount; i++) {
        const x = i * spacing
        const dist = Math.abs(x - cx) / width
        const alpha = Math.max(0.06, 0.28 - dist * 0.45)
        ctx.strokeStyle = `rgba(234, 233, 226, ${alpha})`
        ctx.lineWidth = Math.max(1, spacing * 0.22)
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()

        // Vertical telemetry highlight tick
        const tickY = ((t * 36 + i * 29) % (height + 80)) - 40
        if (i % 3 === 0) {
          ctx.strokeStyle = `rgba(185, 243, 107, ${alpha * 1.9})`
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(x, tickY)
          ctx.lineTo(x, tickY + 34)
          ctx.stroke()
        }
      }

      // Autonomous radar ring
      const pulse = (t * 0.42) % 1
      const maxR = Math.min(width, height) * 0.42
      ctx.strokeStyle = `rgba(185, 243, 107, ${(1 - pulse) * 0.65})`
      ctx.lineWidth = 1.2
      ctx.beginPath()
      ctx.arc(cx, cy, pulse * maxR, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(234, 233, 226, 0.18)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, maxR * 0.55, 0, Math.PI * 2)
      ctx.stroke()

      // Core node
      const coreGlow = ctx.createRadialGradient(cx, cy, 1, cx, cy, 60)
      coreGlow.addColorStop(0, 'rgba(185, 243, 107, 0.65)')
      coreGlow.addColorStop(0.35, 'rgba(185, 243, 107, 0.12)')
      coreGlow.addColorStop(1, 'rgba(185, 243, 107, 0)')
      ctx.fillStyle = coreGlow
      ctx.fillRect(cx - 60, cy - 60, 120, 120)

      ctx.fillStyle = '#B9F36B'
      ctx.beginPath()
      ctx.arc(cx, cy, 4, 0, Math.PI * 2)
      ctx.fill()

      // Hairline crosshair
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.12)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, cy)
      ctx.lineTo(width, cy)
      ctx.stroke()
    }

    const drawGroupLedger = () => {
      // Interlocking isometric obsidian ledger blocks in equilibrium
      ctx.fillStyle = '#111210'
      ctx.fillRect(0, 0, width, height)

      const bgGlow = ctx.createRadialGradient(width * 0.5, height * 0.5, 20, width * 0.5, height * 0.5, width * 0.6)
      bgGlow.addColorStop(0, 'rgba(234, 233, 226, 0.08)')
      bgGlow.addColorStop(1, 'rgba(16, 17, 15, 0)')
      ctx.fillStyle = bgGlow
      ctx.fillRect(0, 0, width, height)

      const drawIsoCube = (cx: number, cy: number, s: number, highlight = false) => {
        const dx = s * 0.866
        const dy = s * 0.5

        // Top
        ctx.beginPath()
        ctx.moveTo(cx, cy - s)
        ctx.lineTo(cx + dx, cy - dy)
        ctx.lineTo(cx, cy)
        ctx.lineTo(cx - dx, cy - dy)
        ctx.closePath()
        ctx.fillStyle = highlight ? 'rgba(185, 243, 107, 0.16)' : 'rgba(234, 233, 226, 0.1)'
        ctx.fill()
        ctx.strokeStyle = highlight ? 'rgba(185, 243, 107, 0.8)' : 'rgba(234, 233, 226, 0.28)'
        ctx.lineWidth = 1
        ctx.stroke()

        // Left
        ctx.beginPath()
        ctx.moveTo(cx - dx, cy - dy)
        ctx.lineTo(cx, cy)
        ctx.lineTo(cx, cy + s)
        ctx.lineTo(cx - dx, cy + dy)
        ctx.closePath()
        ctx.fillStyle = 'rgba(22, 24, 20, 0.92)'
        ctx.fill()
        ctx.strokeStyle = highlight ? 'rgba(185, 243, 107, 0.45)' : 'rgba(234, 233, 226, 0.16)'
        ctx.stroke()

        // Right
        ctx.beginPath()
        ctx.moveTo(cx + dx, cy - dy)
        ctx.lineTo(cx, cy)
        ctx.lineTo(cx, cy + s)
        ctx.lineTo(cx + dx, cy + dy)
        ctx.closePath()
        ctx.fillStyle = 'rgba(32, 35, 30, 0.92)'
        ctx.fill()
        ctx.strokeStyle = highlight ? 'rgba(185, 243, 107, 0.55)' : 'rgba(234, 233, 226, 0.22)'
        ctx.stroke()
      }

      const unit = Math.min(width, height) * 0.13
      const originX = width * 0.5 + (hoverX - 0.5) * 20
      const originY = height * 0.52 + (hoverY - 0.5) * 14

      const blocks = [
        { gx: -2, gy: 0, h: 0 },
        { gx: -1, gy: -1, h: 0.4 },
        { gx: 0, gy: -2, h: 0.2 },
        { gx: -1, gy: 0, h: 0.7 },
        { gx: 0, gy: -1, h: 1.0, active: true },
        { gx: 1, gy: -1, h: 0.35 },
        { gx: 0, gy: 0, h: 0.5 },
        { gx: 1, gy: 0, h: 0.15 },
        { gx: 2, gy: 0, h: 0 },
      ]

      // Connecting hash links
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.1)'
      ctx.setLineDash([3, 5])
      ctx.beginPath()
      ctx.moveTo(originX - unit * 2.2, originY)
      ctx.lineTo(originX + unit * 2.2, originY)
      ctx.stroke()
      ctx.setLineDash([])

      blocks.forEach((b, idx) => {
        const float = Math.sin(t * 1.1 + idx * 0.7) * 6
        const bx = originX + (b.gx - b.gy) * unit * 0.92
        const by = originY + (b.gx + b.gy) * unit * 0.48 - b.h * unit * 0.5 + float
        drawIsoCube(bx, by, unit * 0.72, Boolean(b.active))
      })
    }

    const drawUrbanPulse = () => {
      // Top-down arterial traffic graph with warm ivory and lime light trails
      ctx.fillStyle = '#0F100E'
      ctx.fillRect(0, 0, width, height)

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.045)'
      ctx.lineWidth = 1
      const step = Math.max(28, width / 16)
      for (let x = 0; x < width; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      const nodes = [
        [0.08, 0.78],
        [0.24, 0.54],
        [0.34, 0.28],
        [0.5, 0.5],
        [0.64, 0.22],
        [0.72, 0.68],
        [0.92, 0.3],
        [0.86, 0.8],
        [0.44, 0.82],
      ].map(([nx, ny]) => ({ x: nx * width, y: ny * height }))

      const edges = [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 3],
        [2, 4],
        [3, 4],
        [3, 5],
        [4, 6],
        [5, 6],
        [5, 7],
        [0, 8],
        [8, 3],
        [8, 5],
      ]

      // Draw roads
      edges.forEach(([a, b], idx) => {
        const isPriority = idx === 2 || idx === 5 || idx === 7
        ctx.strokeStyle = isPriority ? 'rgba(185, 243, 107, 0.32)' : 'rgba(234, 233, 226, 0.14)'
        ctx.lineWidth = isPriority ? 2 : 1.1
        ctx.beginPath()
        ctx.moveTo(nodes[a].x, nodes[a].y)
        ctx.lineTo(nodes[b].x, nodes[b].y)
        ctx.stroke()

        // Moving vehicle/signal pulse
        const speed = 0.22 + (idx % 4) * 0.08
        const p = (t * speed + idx * 0.17) % 1
        const px = nodes[a].x + (nodes[b].x - nodes[a].x) * p
        const py = nodes[a].y + (nodes[b].y - nodes[a].y) * p
        const tail = Math.max(0, p - 0.18)
        const tx = nodes[a].x + (nodes[b].x - nodes[a].x) * tail
        const ty = nodes[a].y + (nodes[b].y - nodes[a].y) * tail

        const trail = ctx.createLinearGradient(tx, ty, px, py)
        trail.addColorStop(0, 'rgba(185, 243, 107, 0)')
        trail.addColorStop(
          1,
          isPriority ? 'rgba(185, 243, 107, 0.95)' : 'rgba(234, 233, 226, 0.75)',
        )
        ctx.strokeStyle = trail
        ctx.lineWidth = isPriority ? 2.6 : 1.8
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(px, py)
        ctx.stroke()

        ctx.fillStyle = isPriority ? '#B9F36B' : '#EAE9E2'
        ctx.beginPath()
        ctx.arc(px, py, isPriority ? 2.8 : 1.8, 0, Math.PI * 2)
        ctx.fill()
      })

      // Junction nodes
      nodes.forEach((n, idx) => {
        const hot = idx === 3 || idx === 4 || idx === 1
        ctx.fillStyle = '#10110F'
        ctx.strokeStyle = hot ? '#B9F36B' : 'rgba(234, 233, 226, 0.45)'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(n.x, n.y, hot ? 5.5 : 3.5, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        if (hot) {
          const ring = 9 + ((t * 14 + idx * 5) % 18)
          ctx.strokeStyle = `rgba(185, 243, 107, ${Math.max(0, 0.5 - (ring - 9) / 36)})`
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.arc(n.x, n.y, ring, 0, Math.PI * 2)
          ctx.stroke()
        }
      })
    }

    const drawQuantCore = () => {
      ctx.fillStyle = '#0F100E'
      ctx.fillRect(0, 0, width, height)

      // Subtle terminal grid
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.05)'
      ctx.lineWidth = 1
      for (let i = 1; i < 6; i++) {
        const y = (height / 6) * i
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Candlestick silhouettes
      const bars = 34
      const bw = width / (bars + 4)
      for (let i = 0; i < bars; i++) {
        const x = bw * 2 + i * bw
        const h = (0.14 + Math.abs(Math.sin(i * 0.45 + t * 0.4)) * 0.34) * height
        const mid = height * (0.58 - (i / bars) * 0.24 + Math.sin(i * 0.28) * 0.06)
        const up = Math.cos(i * 0.7) > -0.15
        ctx.strokeStyle = up ? 'rgba(185, 243, 107, 0.28)' : 'rgba(234, 233, 226, 0.16)'
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.moveTo(x, mid - h * 0.65)
        ctx.lineTo(x, mid + h * 0.45)
        ctx.stroke()

        ctx.fillStyle = up ? 'rgba(185, 243, 107, 0.18)' : 'rgba(234, 233, 226, 0.09)'
        ctx.fillRect(x - bw * 0.26, mid - h * 0.25, bw * 0.52, h * 0.42)
      }

      // Glowing equity line
      ctx.strokeStyle = '#B9F36B'
      ctx.lineWidth = 2.2
      ctx.beginPath()
      for (let i = 0; i <= 60; i++) {
        const nx = i / 60
        const x = nx * width
        const y =
          height * 0.74 -
          nx * height * 0.46 +
          Math.sin(nx * 10 + t * 0.9) * height * 0.045 +
          Math.cos(nx * 22 - t * 0.5) * height * 0.02
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    const drawSenate = () => {
      ctx.fillStyle = '#111210'
      ctx.fillRect(0, 0, width, height)

      const cx = width * 0.5 + (hoverX - 0.5) * 18
      const cy = height * 0.5 + (hoverY - 0.5) * 14
      const orbitR = Math.min(width, height) * 0.3

      // Consensus rings
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.12)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(cx, cy, orbitR, 0, Math.PI * 2)
      ctx.stroke()

      ctx.strokeStyle = 'rgba(185, 243, 107, 0.2)'
      ctx.setLineDash([4, 6])
      ctx.beginPath()
      ctx.arc(cx, cy, orbitR * 0.62, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])

      // 6 Specialist Agents
      const agentCount = 6
      for (let i = 0; i < agentCount; i++) {
        const angle = (i / agentCount) * Math.PI * 2 + t * 0.22
        const ax = cx + Math.cos(angle) * orbitR
        const ay = cy + Math.sin(angle) * orbitR

        const active = Math.floor(t * 0.9) % agentCount === i
        ctx.strokeStyle = active ? 'rgba(185, 243, 107, 0.85)' : 'rgba(234, 233, 226, 0.18)'
        ctx.lineWidth = active ? 1.8 : 1
        ctx.beginPath()
        ctx.moveTo(ax, ay)
        ctx.lineTo(cx, cy)
        ctx.stroke()

        ctx.fillStyle = '#10110F'
        ctx.strokeStyle = active ? '#B9F36B' : 'rgba(234, 233, 226, 0.45)'
        ctx.lineWidth = 1.6
        ctx.beginPath()
        ctx.arc(ax, ay, active ? 11 : 8, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        if (active) {
          ctx.fillStyle = '#B9F36B'
          ctx.beginPath()
          ctx.arc(ax, ay, 3.5, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Central CEO Arbiter node
      const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, 48)
      glow.addColorStop(0, 'rgba(185, 243, 107, 0.5)')
      glow.addColorStop(1, 'rgba(185, 243, 107, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(cx - 48, cy - 48, 96, 96)

      ctx.fillStyle = '#B9F36B'
      ctx.beginPath()
      ctx.arc(cx, cy, 7, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawPower = () => {
      ctx.fillStyle = '#0F110E'
      ctx.fillRect(0, 0, width, height)

      const cx = width * 0.5
      const cy = height * 0.5
      const maxR = Math.min(width, height) * 0.42

      // Concentric sensor calibration rings
      for (let i = 1; i <= 7; i++) {
        const r = (maxR / 7) * i + Math.sin(t * 1.1 - i * 0.6) * 5
        ctx.strokeStyle =
          i === 4 || i === 5
            ? `rgba(185, 243, 107, ${0.55 - i * 0.05})`
            : `rgba(234, 233, 226, ${0.22 - i * 0.022})`
        ctx.lineWidth = i === 4 ? 1.8 : 1
        ctx.beginPath()
        ctx.arc(cx, cy, Math.max(8, r), 0, Math.PI * 2)
        ctx.stroke()
      }

      // Ambient telemetry sine ribbon
      ctx.strokeStyle = 'rgba(185, 243, 107, 0.85)'
      ctx.lineWidth = 1.6
      ctx.beginPath()
      for (let x = 0; x <= width; x += 4) {
        const nx = x / width
        const y =
          cy +
          Math.sin(nx * Math.PI * 6 + t * 1.8) * Math.sin(nx * Math.PI) * height * 0.16
        if (x === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      ctx.stroke()
    }

    const drawFrame = () => {
      if (variant === 'caseease') drawCaseEase()
      else if (variant === 'sentry') drawSentry()
      else if (variant === 'groupledger') drawGroupLedger()
      else if (variant === 'quantcore') drawQuantCore()
      else if (variant === 'senate') drawSenate()
      else if (variant === 'power') drawPower()
      else drawUrbanPulse()
    }

    const render = () => {
      if (!isVisible) {
        rafId = 0
        return
      }
      drawFrame()
      if (!reducedMotion) {
        t += 0.016
        rafId = requestAnimationFrame(render)
      }
    }

    // Draw one initial frame immediately, then only animate while visible on screen
    drawFrame()

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !rafId && !reducedMotion) {
          rafId = requestAnimationFrame(render)
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      },
      { rootMargin: '120px 0px' },
    )
    io.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      io.disconnect()
      ro.disconnect()
      container.removeEventListener('pointermove', onMove)
    }
  }, [variant])

  const meta = {
    caseease: { code: 'CASE // STATE MACHINE', coord: 'SYS.01' },
    sentry: { code: 'AUTONOMOUS TRIAGE LOOP', coord: 'SYS.02' },
    groupledger: { code: 'IMMUTABLE LEDGER GRAPH', coord: 'SYS.03' },
    urbanpulse: { code: 'CORRIDOR DIGITAL TWIN', coord: 'SYS.04' },
    cityflow: { code: 'ADAPTIVE TRAFFIC ENGINE', coord: 'SYS.05' },
    quantcore: { code: 'EQUITY BACKTEST ENGINE', coord: 'SYS.06' },
    senate: { code: 'MULTI-AGENT CONSENSUS', coord: 'SYS.07' },
    power: { code: 'SENSOR CONTROL LOOP', coord: 'SYS.08' },
  }[variant]

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#121411] ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10110F]/65 via-transparent to-[#10110F]/25" />
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono-tech text-[9.5px] tracking-[0.18em] text-[#EAE9E2]/65 uppercase">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#B9F36B]" />
          {meta.code}
        </span>
        <span>{meta.coord}</span>
      </div>
    </div>
  )
}
