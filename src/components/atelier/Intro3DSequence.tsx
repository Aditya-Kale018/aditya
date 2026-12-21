import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type Vec3 = [number, number, number]
type Vec2 = [number, number]

// Architectural bold 2D polygons for "A" and "K" centered around (0, 0)
// Coordinate span: x in [-1.55, 1.55], y in [-0.95, 0.95] (y-down canvas coords)
const POLYGONS_2D: Vec2[][] = [
  // Letter "A" — left diagonal leg
  [
    [-1.42, 0.92],
    [-1.02, 0.92],
    [-0.58, -0.92],
    [-0.92, -0.92],
  ],
  // Letter "A" — right diagonal leg
  [
    [-0.58, -0.92],
    [-0.24, -0.92],
    [0.2, 0.92],
    [-0.2, 0.92],
  ],
  // Letter "A" — horizontal crossbar
  [
    [-1.08, 0.14],
    [-0.14, 0.14],
    [-0.08, 0.42],
    [-1.14, 0.42],
  ],
  // Letter "K" — vertical stem
  [
    [0.42, -0.92],
    [0.74, -0.92],
    [0.74, 0.92],
    [0.42, 0.92],
  ],
  // Letter "K" — upper diagonal arm
  [
    [0.7, 0.08],
    [1.26, -0.92],
    [1.62, -0.92],
    [0.98, 0.18],
  ],
  // Letter "K" — lower diagonal leg
  [
    [0.74, -0.04],
    [1.04, -0.18],
    [1.66, 0.92],
    [1.28, 0.92],
  ],
]

interface Face3D {
  pts: Vec3[]
  kind: 'front' | 'back' | 'side'
  accent?: boolean
}

// Extrude 2D polygons into solid 3D faces
const EXTRUDE_DEPTH = 0.22
const FACES_3D: Face3D[] = []

POLYGONS_2D.forEach((poly, polyIdx) => {
  const isCrossbar = polyIdx === 2
  const front: Vec3[] = poly.map(([x, y]) => [x, y, -EXTRUDE_DEPTH])
  const back: Vec3[] = poly.map(([x, y]) => [x, y, EXTRUDE_DEPTH])

  FACES_3D.push({ pts: front, kind: 'front', accent: isCrossbar })
  FACES_3D.push({ pts: back, kind: 'back', accent: isCrossbar })

  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length
    FACES_3D.push({
      pts: [front[i], front[j], back[j], back[i]],
      kind: 'side',
      accent: isCrossbar,
    })
  }
})

// Golden-ratio icosahedron sphere rendered behind the 3D AK sculpture
const PHI = (1 + Math.sqrt(5)) / 2
const SPHERE_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return [x / len, y / len, z / len] as Vec3
})

const SPHERE_EDGES: Array<[number, number]> = []
for (let i = 0; i < SPHERE_VERTS.length; i++) {
  for (let j = i + 1; j < SPHERE_VERTS.length; j++) {
    const d = Math.hypot(
      SPHERE_VERTS[i][0] - SPHERE_VERTS[j][0],
      SPHERE_VERTS[i][1] - SPHERE_VERTS[j][1],
      SPHERE_VERTS[i][2] - SPHERE_VERTS[j][2],
    )
    if (d < 1.15) SPHERE_EDGES.push([i, j])
  }
}

function rotate3([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cy = Math.cos(ry), sy = Math.sin(ry)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy

  const cx = Math.cos(rx), sx = Math.sin(rx)
  const y2 = y * cx - z1 * sx
  const z2 = y * sx + z1 * cx

  const cz = Math.cos(rz), sz = Math.sin(rz)
  return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2]
}

interface Intro3DSequenceProps {
  visible: boolean
  onComplete: () => void
}

export function Intro3DSequence({ visible, onComplete }: Intro3DSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState<'lock' | 'pulse'>('lock')

  useEffect(() => {
    if (!visible) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  useEffect(() => {
    if (!visible) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    const start = performance.now()
    const DURATION = 2600 // ms

    const stars = Array.from({ length: 75 }, () => ({
      x: (Math.random() - 0.5) * 2.5,
      y: (Math.random() - 0.5) * 2.5,
      z: Math.random() * 4.2 + 0.4,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const project = ([x, y, z]: Vec3, scale: number, cx: number, cy: number, camZ = 4.6) => {
      const p = camZ / Math.max(0.5, camZ + z)
      return { x: cx + x * scale * p, y: cy + y * scale * p, z, p }
    }

    const drawRing = (
      cx: number,
      cy: number,
      r: number,
      rx: number,
      ry: number,
      rz: number,
      stroke: string,
      lw: number,
    ) => {
      ctx.strokeStyle = stroke
      ctx.lineWidth = lw
      ctx.beginPath()
      const segs = 72
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2
        const pt = project(rotate3([Math.cos(a), 0, Math.sin(a)], rx, ry, rz), r, cx, cy)
        if (i === 0) ctx.moveTo(pt.x, pt.y)
        else ctx.lineTo(pt.x, pt.y)
      }
      ctx.stroke()
    }

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / DURATION)
      const easeOut = 1 - Math.pow(1 - t, 3)

      setProgress(Math.round(t * 100))
      if (t > 0.72) setPhase('pulse')

      ctx.fillStyle = '#10110F'
      ctx.fillRect(0, 0, width, height)

      const cx = width * 0.5
      const cy = height * 0.49

      // 1. Warp dust particles
      for (const s of stars) {
        s.z -= t > 0.74 ? 0.085 : 0.038
        if (s.z < 0.15) s.z = 4.2
        const p = 1.6 / s.z
        const sx = cx + s.x * width * 0.34 * p
        const sy = cy + s.y * height * 0.34 * p
        const alpha = Math.min(0.6, (1 - s.z / 4.2) * 0.65)
        ctx.fillStyle = `rgba(234, 233, 226, ${alpha})`
        ctx.fillRect(sx, sy, Math.max(1, p), Math.max(1, p))
      }

      // 2. Subtle architectural vanishing floor grid
      ctx.strokeStyle = 'rgba(234, 233, 226, 0.05)'
      ctx.lineWidth = 1
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath()
        ctx.moveTo(cx + i * 28, cy + 28)
        ctx.lineTo(cx + i * width * 0.24, height)
        ctx.stroke()
      }

      // 3. Rotation choreography: dramatic sweep settling to crisp heroic 3/4 lock, then zoom-through
      const settleT = Math.min(1, t / 0.74)
      const settleEase = 1 - Math.pow(1 - settleT, 3)
      const ry = (1 - settleEase) * -Math.PI * 1.15 + Math.sin(t * Math.PI * 1.2) * 0.14
      const rx = (1 - settleEase) * 0.55 - 0.08
      const rz = (1 - settleEase) * -0.18

      const zoomOut = t > 0.76 ? 1 + Math.pow((t - 0.76) / 0.24, 2) * 3.4 : 1
      const scale = Math.min(width * 0.23, height * 0.24) * (0.42 + easeOut * 0.58) * zoomOut

      // 4. Radial spotlight behind sculpture
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 2.3)
      glow.addColorStop(0, `rgba(185, 243, 107, ${0.24 * easeOut})`)
      glow.addColorStop(0.5, `rgba(234, 233, 226, ${0.05 * easeOut})`)
      glow.addColorStop(1, 'rgba(16, 17, 15, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // 5. Dual orbital gyro rings + earlier icosahedron wireframe sphere behind the 3D AK
      drawRing(cx, cy, scale * 2.05, 0.9 + t * 1.4, t * 2.2, 0.2, 'rgba(234, 233, 226, 0.18)', 1)
      drawRing(cx, cy, scale * 1.82, -0.65 - t * 1.1, -t * 1.8, -0.35, 'rgba(185, 243, 107, 0.45)', 1.2)

      const sphereScale = scale * 1.62
      const spherePts = SPHERE_VERTS.map((v) =>
        project(rotate3(v, 0.35 + t * 1.25, -t * 1.75, 0.15), sphereScale, cx, cy),
      )
      for (const [a, b] of SPHERE_EDGES) {
        const pa = spherePts[a]
        const pb = spherePts[b]
        const avgZ = (pa.z + pb.z) / 2
        const alpha = Math.max(0.08, Math.min(0.42, (0.34 - avgZ * 0.2) * easeOut))
        ctx.strokeStyle = `rgba(234, 233, 226, ${alpha})`
        ctx.lineWidth = avgZ < 0 ? 1.05 : 0.7
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.stroke()
      }
      for (const p of spherePts) {
        ctx.fillStyle = p.z < 0 ? `rgba(185, 243, 107, ${0.62 * easeOut})` : `rgba(234, 233, 226, ${0.22 * easeOut})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.z < 0 ? 2.1 : 1.2, 0, Math.PI * 2)
        ctx.fill()
      }

      // 6. Transform & Z-sort extruded 3D AK faces (painter's algorithm)
      const transformed = FACES_3D.map((face) => {
        const rotPts = face.pts.map((p) => rotate3(p, rx, ry, rz))
        const projPts = rotPts.map((p) => project(p, scale, cx, cy))
        const avgZ = rotPts.reduce((acc, p) => acc + p[2], 0) / rotPts.length

        // Compute face normal for crisp studio directional lighting
        const a = rotPts[0], b = rotPts[1], c = rotPts[2]
        const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2]
        const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]
        const nx = uy * vz - uz * vy
        const ny = uz * vx - ux * vz
        const nz = ux * vy - uy * vx
        const nLen = Math.hypot(nx, ny, nz) || 1
        // Light from top-front-right
        const light = Math.abs((nx * 0.45 + ny * -0.5 + nz * -0.74) / nLen)

        return { face, projPts, avgZ, light }
      })

      transformed.sort((a, b) => b.avgZ - a.avgZ)

      for (const { face, projPts, light } of transformed) {
        ctx.beginPath()
        projPts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        })
        ctx.closePath()

        if (face.accent) {
          // Crossbar in signature acid lime!
          const a = 0.25 + light * 0.65
          ctx.fillStyle =
            face.kind === 'side'
              ? `rgba(115, 162, 58, ${0.7 + light * 0.25})`
              : `rgba(185, 243, 107, ${a})`
          ctx.strokeStyle = 'rgba(185, 243, 107, 0.95)'
          ctx.lineWidth = 1.2
        } else if (face.kind === 'front' || face.kind === 'back') {
          // Brushed obsidian-alabaster faces
          const tone = Math.round(28 + light * 198)
          ctx.fillStyle = `rgb(${tone}, ${tone}, ${Math.max(20, tone - 5)})`
          ctx.strokeStyle = 'rgba(234, 233, 226, 0.6)'
          ctx.lineWidth = 1
        } else {
          // Deep matte metallic extrusion sides with subtle lime rim
          const sideTone = Math.round(18 + light * 62)
          ctx.fillStyle = `rgb(${sideTone}, ${sideTone + 2}, ${sideTone - 1})`
          ctx.strokeStyle = 'rgba(185, 243, 107, 0.34)'
          ctx.lineWidth = 0.85
        }

        ctx.fill()
        ctx.stroke()
      }

      // 7. Radial shockwave on lock-in
      if (t > 0.7) {
        const wave = (t - 0.7) / 0.3
        ctx.strokeStyle = `rgba(185, 243, 107, ${(1 - wave) * 0.8})`
        ctx.lineWidth = 2.2 * (1 - wave) + 0.5
        ctx.beginPath()
        ctx.arc(cx, cy, scale * (1.2 + wave * 3.8), 0, Math.PI * 2)
        ctx.stroke()
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        onComplete()
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [visible, onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#10110F]"
          role="presentation"
        >
          <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />

          {/* Top Bar */}
          <div className="atelier-shell relative z-10 flex items-center justify-between pt-7 font-mono-tech text-[10px] tracking-[0.2em] text-[#A5A59D] uppercase">
            <span className="flex items-center gap-2.5 text-[#EAE9E2]">
              <span className="eyebrow-dot" />
              <span>Aditya Kale</span>
            </span>
            <span className="text-[#B9F36B]">
              {phase === 'pulse' ? 'LOCKED // ENTERING' : 'MONOLITH SEQUENCE'}
            </span>
          </div>

          {/* Empty center — the extruded 3D AK sculpture commands full stage */}
          <div className="pointer-events-none flex-1" />

          {/* Bottom Progress + Descriptor + Skip */}
          <div className="atelier-shell relative z-10 flex items-center justify-between gap-4 pb-8">
            <div className="flex items-center gap-4">
              <div className="h-[2px] w-24 overflow-hidden rounded-full bg-[#EAE9E2]/15 sm:w-40">
                <div
                  className="h-full bg-[#B9F36B] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="font-mono-tech text-[10.5px] tabular-nums text-[#EAE9E2]/80">
                {String(progress).padStart(3, '0')}%
              </span>
              <span className="hidden font-mono-tech text-[9.5px] tracking-[0.22em] text-[#A5A59D] uppercase md:inline">
                Engineering · AI · Creative Tech
              </span>
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="rounded-full border border-[#EAE9E2]/20 bg-[#10110F]/70 px-4 py-1.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#EAE9E2]/85 uppercase backdrop-blur-sm transition-colors hover:border-[#B9F36B] hover:text-[#B9F36B]"
            >
              Skip Intro →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
