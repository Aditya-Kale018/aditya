import { useEffect, useRef } from 'react'

type Vec3 = [number, number, number]

// Golden-ratio icosahedron vertices (normalized)
const PHI = (1 + Math.sqrt(5)) / 2
const RAW_VERTS: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
]
const BASE_VERTS: Vec3[] = RAW_VERTS.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z)
  return [x / len, y / len, z / len]
})

// Icosahedron edges
const EDGES: Array<[number, number]> = []
for (let i = 0; i < BASE_VERTS.length; i++) {
  for (let j = i + 1; j < BASE_VERTS.length; j++) {
    const d = Math.hypot(
      BASE_VERTS[i][0] - BASE_VERTS[j][0],
      BASE_VERTS[i][1] - BASE_VERTS[j][1],
      BASE_VERTS[i][2] - BASE_VERTS[j][2],
    )
    if (d < 1.15) EDGES.push([i, j])
  }
}

// Inner octahedron core
const CORE_VERTS: Vec3[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
]
const CORE_EDGES: Array<[number, number]> = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
]

function rotateVec([x, y, z]: Vec3, rx: number, ry: number): Vec3 {
  // Rotate around Y
  const cosY = Math.cos(ry)
  const sinY = Math.sin(ry)
  const x1 = x * cosY + z * sinY
  const z1 = -x * sinY + z * cosY
  // Rotate around X
  const cosX = Math.cos(rx)
  const sinX = Math.sin(rx)
  const y2 = y * cosX - z1 * sinX
  const z2 = y * sinX + z1 * cosX
  return [x1, y2, z2]
}

interface Hero3DObjectProps {
  className?: string
}

export function Hero3DObject({ className = '' }: Hero3DObjectProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = 0
    let height = 0
    let rafId = 0
    let visible = true
    let angleY = 0.4
    let angleX = 0.35
    let targetTiltX = 0
    let targetTiltY = 0
    let curTiltX = 0
    let curTiltY = 0
    let introProgress = reducedMotion ? 1 : 0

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

    const onMove = (e: PointerEvent) => {
      targetTiltY = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 0.65
      targetTiltX = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 0.45
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    const project = ([x, y, z]: Vec3, scale: number, cx: number, cy: number) => {
      const fov = 3.2
      const perspective = fov / (fov + z)
      return {
        x: cx + x * scale * perspective,
        y: cy + y * scale * perspective,
        z,
        p: perspective,
      }
    }

    const drawRing = (
      cx: number,
      cy: number,
      radius: number,
      rx: number,
      ry: number,
      stroke: string,
      lw: number,
      segments = 64,
    ) => {
      ctx.strokeStyle = stroke
      ctx.lineWidth = lw
      ctx.beginPath()
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2
        const v = rotateVec([Math.cos(a), 0, Math.sin(a)], rx, ry)
        const pt = project(v, radius, cx, cy)
        if (i === 0) ctx.moveTo(pt.x, pt.y)
        else ctx.lineTo(pt.x, pt.y)
      }
      ctx.stroke()
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const cx = width * 0.5
      const cy = height * 0.5

      // Smooth ease-out intro scale expansion
      const ease = 1 - Math.pow(1 - introProgress, 3)
      const baseScale = Math.min(width, height) * 0.36 * (0.45 + ease * 0.55)

      const rx = angleX + curTiltX
      const ry = angleY + curTiltY

      // Subtle core atmospheric glow
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, baseScale * 1.45)
      glow.addColorStop(0, `rgba(185, 243, 107, ${0.18 * ease})`)
      glow.addColorStop(0.45, `rgba(234, 233, 226, ${0.05 * ease})`)
      glow.addColorStop(1, 'rgba(16, 17, 15, 0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      // Outer orbital gyro rings
      drawRing(
        cx,
        cy,
        baseScale * 1.28,
        rx + Math.PI * 0.42,
        ry * 0.6,
        `rgba(234, 233, 226, ${0.18 * ease})`,
        1,
      )
      drawRing(
        cx,
        cy,
        baseScale * 1.12,
        -rx * 0.7 + 0.3,
        ry * 1.25,
        `rgba(185, 243, 107, ${0.42 * ease})`,
        1.25,
      )

      // Outer icosahedron wireframe (depth-sorted opacity)
      const projected = BASE_VERTS.map((v) => project(rotateVec(v, rx, ry), baseScale, cx, cy))
      for (const [a, b] of EDGES) {
        const pa = projected[a]
        const pb = projected[b]
        const avgZ = (pa.z + pb.z) / 2
        const depthAlpha = Math.max(0.08, Math.min(0.68, (0.55 - avgZ * 0.42) * ease))
        ctx.strokeStyle = `rgba(234, 233, 226, ${depthAlpha})`
        ctx.lineWidth = avgZ < 0 ? 1.15 : 0.75
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.stroke()
      }

      // Outer vertex nodes
      for (const p of projected) {
        const front = p.z < 0
        ctx.fillStyle = front
          ? `rgba(185, 243, 107, ${Math.min(0.95, (0.65 - p.z * 0.35) * ease)})`
          : `rgba(234, 233, 226, ${0.28 * ease})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, front ? 2.4 * p.p : 1.5 * p.p, 0, Math.PI * 2)
        ctx.fill()
      }

      // Inner counter-rotating octahedron core
      const coreProj = CORE_VERTS.map((v) =>
        project(rotateVec(v, -rx * 1.4, -ry * 1.7), baseScale * 0.48, cx, cy),
      )
      for (const [a, b] of CORE_EDGES) {
        const pa = coreProj[a]
        const pb = coreProj[b]
        const avgZ = (pa.z + pb.z) / 2
        ctx.strokeStyle = `rgba(185, 243, 107, ${Math.max(0.2, (0.72 - avgZ * 0.3) * ease)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.moveTo(pa.x, pa.y)
        ctx.lineTo(pb.x, pb.y)
        ctx.stroke()
      }

      // Center singularity dot
      ctx.fillStyle = `rgba(185, 243, 107, ${0.95 * ease})`
      ctx.beginPath()
      ctx.arc(cx, cy, 3.2 * ease, 0, Math.PI * 2)
      ctx.fill()
    }

    const tick = () => {
      if (!visible) {
        rafId = 0
        return
      }
      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + 0.018)
      }
      angleY += 0.0045
      angleX += 0.0022
      curTiltX += (targetTiltX - curTiltX) * 0.06
      curTiltY += (targetTiltY - curTiltY) * 0.06

      draw()
      if (!reducedMotion) {
        rafId = requestAnimationFrame(tick)
      }
    }

    draw()

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !rafId && !reducedMotion) rafId = requestAnimationFrame(tick)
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
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  )
}
