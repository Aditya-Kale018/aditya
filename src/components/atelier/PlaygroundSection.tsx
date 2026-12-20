import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw, Sparkles, Zap, Grid3x3, Waves, Terminal } from 'lucide-react'

type LabTab = 'gravity' | 'pathfinder' | 'wave' | 'reflex'

/* ----------------------------------------------------------
 * 01 · Gravity Well — Creative Coding Particle Physics
 * ---------------------------------------------------------- */
function GravityLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [repel, setRepel] = useState(false)
  const [burstCount, setBurstCount] = useState(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let visible = false
    const pointer = { x: 0, y: 0, active: false }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const particles = Array.from({ length: 100 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 1.4,
      vy: (Math.random() - 0.5) * 1.4,
      r: 1.2 + Math.random() * 2,
      accent: i % 5 === 0,
    }))

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
    }
    const onLeave = () => {
      pointer.active = false
    }
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    const tick = () => {
      if (!visible) {
        rafId = 0
        return
      }
      ctx.fillStyle = 'rgba(16, 17, 15, 0.24)'
      ctx.fillRect(0, 0, width, height)

      const tx = pointer.active ? pointer.x : width * 0.5
      const ty = pointer.active ? pointer.y : height * 0.5

      for (const p of particles) {
        const dx = tx - p.x
        const dy = ty - p.y
        const dist = Math.hypot(dx, dy) + 18
        const force = (pointer.active ? 95 : 18) / (dist * 0.08 + 12)
        const dir = repel && pointer.active ? -1 : 1

        p.vx += (dx / dist) * force * 0.045 * dir
        p.vy += (dy / dist) * force * 0.045 * dir
        p.vx *= 0.965
        p.vy *= 0.965
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > width) p.vx *= -0.8
        if (p.y < 0 || p.y > height) p.vy *= -0.8
        p.x = Math.max(0, Math.min(width, p.x))
        p.y = Math.max(0, Math.min(height, p.y))

        ctx.fillStyle = p.accent ? '#B9F36B' : 'rgba(234, 233, 226, 0.78)'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Subtle attractor ring
      ctx.strokeStyle = repel ? 'rgba(234, 233, 226, 0.35)' : 'rgba(185, 243, 107, 0.35)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.arc(tx, ty, pointer.active ? 26 : 16, 0, Math.PI * 2)
      ctx.stroke()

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
      ro.disconnect()
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [repel, burstCount])

  return (
    <div className="flex flex-col gap-4">
      <div className="relative h-[320px] w-full overflow-hidden rounded-lg border border-[#EAE9E2]/12 bg-[#10110F] sm:h-[380px]">
        <canvas ref={canvasRef} data-cursor="PLAY" className="block h-full w-full touch-none" />
        <div className="pointer-events-none absolute top-4 left-4 font-mono-tech text-[10px] tracking-[0.16em] text-[#A5A59D] uppercase">
          Move cursor to bend orbit · 140 bodies
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#A5A59D]">
          Real-time orbital particle simulation demonstrating inverse-distance attraction fields.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRepel((r) => !r)}
            className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors ${
              repel
                ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F]'
                : 'border-[#EAE9E2]/18 text-[#EAE9E2] hover:border-[#B9F36B]'
            }`}
          >
            {repel ? 'Mode: Repel' : 'Mode: Attract'}
          </button>
          <button
            type="button"
            onClick={() => setBurstCount((c) => c + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE9E2]/18 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#EAE9E2] uppercase transition-colors hover:border-[#B9F36B] hover:text-[#B9F36B]"
          >
            <RotateCcw className="h-3 w-3" />
            Reseed
          </button>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 02 · A* Pathfinder — Interactive DSA Experiment
 * ---------------------------------------------------------- */
const ROWS = 9
const COLS = 18
const START = { r: 4, c: 2 }
const END = { r: 4, c: 15 }
const keyOf = (r: number, c: number) => `${r},${c}`

function PathfinderLab() {
  const [walls, setWalls] = useState<Set<string>>(
    () =>
      new Set([
        '2,7',
        '3,7',
        '4,7',
        '5,7',
        '6,7',
        '1,11',
        '2,11',
        '3,11',
        '5,11',
        '6,11',
        '7,11',
      ]),
  )
  const [visited, setVisited] = useState<Set<string>>(new Set())
  const [path, setPath] = useState<Set<string>>(new Set())
  const [status, setStatus] = useState('Draw walls or run A* search.')
  const [drawing, setDrawing] = useState(false)

  const toggleWall = (r: number, c: number) => {
    const k = keyOf(r, c)
    if (k === keyOf(START.r, START.c) || k === keyOf(END.r, END.c)) return
    setVisited(new Set())
    setPath(new Set())
    setWalls((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })
  }

  const runAStar = () => {
    const open: Array<{ r: number; c: number; g: number; f: number }> = [
      { ...START, g: 0, f: Math.abs(START.r - END.r) + Math.abs(START.c - END.c) },
    ]
    const gScore = new Map<string, number>([[keyOf(START.r, START.c), 0]])
    const cameFrom = new Map<string, string>()
    const seen = new Set<string>()
    const visitOrder: string[] = []

    let found = false
    while (open.length > 0) {
      open.sort((a, b) => a.f - b.f)
      const current = open.shift()!
      const ck = keyOf(current.r, current.c)
      if (seen.has(ck)) continue
      seen.add(ck)
      visitOrder.push(ck)

      if (current.r === END.r && current.c === END.c) {
        found = true
        break
      }

      const dirs = [
        [0, 1],
        [1, 0],
        [0, -1],
        [-1, 0],
      ]
      for (const [dr, dc] of dirs) {
        const nr = current.r + dr
        const nc = current.c + dc
        const nk = keyOf(nr, nc)
        if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || walls.has(nk)) continue
        const tentativeG = current.g + 1
        if (tentativeG < (gScore.get(nk) ?? Infinity)) {
          cameFrom.set(nk, ck)
          gScore.set(nk, tentativeG)
          const h = Math.abs(nr - END.r) + Math.abs(nc - END.c)
          open.push({ r: nr, c: nc, g: tentativeG, f: tentativeG + h })
        }
      }
    }

    const finalPath: string[] = []
    if (found) {
      let cur: string | undefined = keyOf(END.r, END.c)
      while (cur) {
        finalPath.unshift(cur)
        cur = cameFrom.get(cur)
      }
    }

    setVisited(new Set(visitOrder))
    setPath(new Set(finalPath))
    setStatus(
      found
        ? `Path found: ${finalPath.length - 1} steps · ${visitOrder.length} nodes explored.`
        : 'No path exists — clear a wall and try again.',
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div
        onMouseLeave={() => setDrawing(false)}
        onMouseUp={() => setDrawing(false)}
        className="overflow-x-auto rounded-lg border border-[#EAE9E2]/12 bg-[#10110F] p-4"
      >
        <div
          className="mx-auto grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${COLS}, minmax(20px, 1fr))`,
            maxWidth: '720px',
          }}
        >
          {Array.from({ length: ROWS }).map((_, r) =>
            Array.from({ length: COLS }).map((__, c) => {
              const k = keyOf(r, c)
              const isStart = r === START.r && c === START.c
              const isEnd = r === END.r && c === END.c
              const isWall = walls.has(k)
              const isPath = path.has(k) && !isStart && !isEnd
              const isVisited = visited.has(k) && !isPath && !isStart && !isEnd

              return (
                <button
                  key={k}
                  type="button"
                  onMouseDown={() => {
                    setDrawing(true)
                    toggleWall(r, c)
                  }}
                  onMouseEnter={() => drawing && toggleWall(r, c)}
                  aria-label={`Cell ${r},${c}`}
                  className={`aspect-square rounded-[3px] border transition-all duration-200 ${
                    isStart
                      ? 'border-[#B9F36B] bg-[#B9F36B]'
                      : isEnd
                        ? 'border-[#EAE9E2] bg-[#EAE9E2]'
                        : isWall
                          ? 'border-[#EAE9E2]/40 bg-[#EAE9E2]/25'
                          : isPath
                            ? 'border-[#B9F36B] bg-[#B9F36B]/75'
                            : isVisited
                              ? 'border-[#B9F36B]/25 bg-[#B9F36B]/18'
                              : 'border-[#EAE9E2]/8 bg-[#191B18] hover:border-[#EAE9E2]/30'
                  }`}
                />
              )
            }),
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-tech text-[11px] text-[#A5A59D]">{status}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setWalls(new Set())
              setVisited(new Set())
              setPath(new Set())
              setStatus('Grid cleared. Click cells to place obstacles.')
            }}
            className="rounded-full border border-[#EAE9E2]/18 px-3.5 py-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#EAE9E2] uppercase hover:border-[#EAE9E2]/45"
          >
            Clear
          </button>
          <button
            type="button"
            onClick={runAStar}
            className="rounded-full bg-[#B9F36B] px-4 py-1.5 font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#10110F] uppercase hover:bg-[#EAE9E2]"
          >
            Run A*
          </button>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 03 · Harmonic Signal Wave — Interactive Visualization
 * ---------------------------------------------------------- */
function WaveLab() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [frequency, setFrequency] = useState(3.2)
  const [harmonics, setHarmonics] = useState(4)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let t = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const render = () => {
      ctx.fillStyle = '#10110F'
      ctx.fillRect(0, 0, width, height)

      // Midline
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.08)'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(0, height / 2)
      ctx.lineTo(width, height / 2)
      ctx.stroke()

      for (let h = 1; h <= harmonics; h++) {
        ctx.strokeStyle =
          h === 1 ? '#B9F36B' : `rgba(234, 233, 226, ${Math.max(0.14, 0.55 - h * 0.1)})`
        ctx.lineWidth = h === 1 ? 2 : 1.1
        ctx.beginPath()
        for (let x = 0; x <= width; x += 4) {
          const nx = x / width
          const env = Math.sin(nx * Math.PI)
          const y =
            height / 2 +
            Math.sin(nx * Math.PI * 2 * frequency * (0.5 + h * 0.25) + t * (1 + h * 0.3)) *
              (height * 0.32 * env * (1 / Math.sqrt(h)))
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.stroke()
      }

      t += 0.032
      rafId = requestAnimationFrame(render)
    }
    render()

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [frequency, harmonics])

  return (
    <div className="flex flex-col gap-4">
      <div className="relative h-[320px] w-full overflow-hidden rounded-lg border border-[#EAE9E2]/12 bg-[#10110F] sm:h-[380px]">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>Frequency ({frequency.toFixed(1)} Hz)</span>
          <input
            type="range"
            min="1"
            max="8"
            step="0.2"
            value={frequency}
            onChange={(e) => setFrequency(Number(e.target.value))}
            className="accent-[#B9F36B]"
          />
        </label>
        <label className="flex flex-col gap-1.5 font-mono-tech text-[10px] tracking-[0.14em] text-[#A5A59D] uppercase">
          <span>Harmonic Layers ({harmonics})</span>
          <input
            type="range"
            min="1"
            max="7"
            step="1"
            value={harmonics}
            onChange={(e) => setHarmonics(Number(e.target.value))}
            className="accent-[#B9F36B]"
          />
        </label>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------
 * 04 · Terminal Reflex — Minimal Browser Game
 * ---------------------------------------------------------- */
function ReflexLab() {
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'go' | 'result' | 'early'>('idle')
  const [ms, setMs] = useState<number | null>(null)
  const [best, setBest] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem('ak-reflex-best')
      return saved ? Number(saved) : null
    } catch {
      return null
    }
  })
  const startTimeRef = useRef(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const start = () => {
    setPhase('waiting')
    setMs(null)
    const delay = 1400 + Math.random() * 2400
    timerRef.current = window.setTimeout(() => {
      startTimeRef.current = performance.now()
      setPhase('go')
    }, delay)
  }

  const handlePadClick = () => {
    if (phase === 'idle' || phase === 'result' || phase === 'early') {
      start()
    } else if (phase === 'waiting') {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      setPhase('early')
    } else if (phase === 'go') {
      const elapsed = Math.round(performance.now() - startTimeRef.current)
      setMs(elapsed)
      setPhase('result')
      setBest((prev) => {
        const next = prev === null ? elapsed : Math.min(prev, elapsed)
        try {
          localStorage.setItem('ak-reflex-best', String(next))
        } catch {
          // ignore
        }
        return next
      })
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        onClick={handlePadClick}
        data-cursor="CLICK"
        className={`flex h-[320px] w-full flex-col items-center justify-center rounded-lg border transition-colors duration-200 sm:h-[380px] ${
          phase === 'go'
            ? 'border-[#B9F36B] bg-[#B9F36B] text-[#10110F]'
            : phase === 'early'
              ? 'border-red-400/50 bg-[#1B1312] text-[#EAE9E2]'
              : 'border-[#EAE9E2]/12 bg-[#10110F] text-[#EAE9E2] hover:border-[#B9F36B]/50'
        }`}
      >
        <span className="mb-3 font-mono-tech text-[10px] tracking-[0.22em] uppercase opacity-70">
          {phase === 'idle'
            ? 'REFLEX TEST // READY'
            : phase === 'waiting'
              ? 'HOLD STEADY...'
              : phase === 'go'
                ? 'SIGNAL LIVE'
                : phase === 'early'
                  ? 'TOO EARLY'
                  : 'MEASURED LATENCY'}
        </span>
        <span className="font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {phase === 'idle'
            ? 'Tap to begin'
            : phase === 'waiting'
              ? 'Wait for lime.'
              : phase === 'go'
                ? 'CLICK NOW!'
                : phase === 'early'
                  ? 'Retry'
                  : `${ms} ms`}
        </span>
      </button>
      <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#A5A59D]">
        <span>Best recorded: {best !== null ? `${best} ms` : '—'}</span>
        <span>Browser latency mini-game</span>
      </div>
    </div>
  )
}

const LAB_TABS: Array<{ id: LabTab; num: string; label: string; icon: React.ReactNode }> = [
  { id: 'gravity', num: '01', label: 'Gravity Well', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'pathfinder', num: '02', label: 'A* Pathfinder', icon: <Grid3x3 className="h-3.5 w-3.5" /> },
  { id: 'wave', num: '03', label: 'Signal Wave', icon: <Waves className="h-3.5 w-3.5" /> },
  { id: 'reflex', num: '04', label: 'Terminal Reflex', icon: <Terminal className="h-3.5 w-3.5" /> },
]

export function PlaygroundSection() {
  const [active, setActive] = useState<LabTab>('gravity')

  return (
    <section
      id="playground"
      className="relative border-t border-[#EAE9E2]/10 bg-[#141613] py-24 md:py-36"
    >
      {/* Subtle architectural dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#EAE9E2 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="atelier-shell relative z-10">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <div className="section-index mb-4 flex items-center gap-3">
              <span className="text-[#B9F36B]">04</span>
              <span>— THE PLAYGROUND / EXPERIMENTAL LAB</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,5.4vw,4.6rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-[#EAE9E2]">
              Experiments that{' '}
              <span className="font-serif-editorial font-normal italic text-[#B9F36B]">
                respond
              </span>
              .
            </h2>
          </div>

          <div className="flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.14em] text-[#A5A59D] uppercase">
            <Zap className="h-3.5 w-3.5 text-[#B9F36B]" />
            <span>4 Live Browser Demos</span>
          </div>
        </div>

        {/* Interactive Lab Shell */}
        <div className="overflow-hidden rounded-xl border border-[#EAE9E2]/12 bg-[#191B18]/90 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md">
          {/* Tab Bar */}
          <div className="flex overflow-x-auto border-b border-[#EAE9E2]/10 px-2 pt-2">
            {LAB_TABS.map((tab) => {
              const isActive = active === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`relative flex shrink-0 items-center gap-2.5 px-4 py-3 font-mono-tech text-[11px] tracking-[0.1em] uppercase transition-colors ${
                    isActive ? 'text-[#B9F36B]' : 'text-[#A5A59D] hover:text-[#EAE9E2]'
                  }`}
                >
                  <span className="opacity-60">{tab.num}</span>
                  {tab.icon}
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="lab-tab-underline"
                      className="absolute right-2 bottom-0 left-2 h-[2px] bg-[#B9F36B]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Active Demo Viewport */}
          <div className="p-4 sm:p-6">
            {active === 'gravity' && <GravityLab />}
            {active === 'pathfinder' && <PathfinderLab />}
            {active === 'wave' && <WaveLab />}
            {active === 'reflex' && <ReflexLab />}
          </div>
        </div>
      </div>
    </section>
  )
}
