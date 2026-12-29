import { useEffect, useRef } from "react"
import { useInView, useReducedMotion } from "motion/react"
import { useCanvasSize } from "./use-ink"

// Give the two strands a bright core and a looser cloud of outlying points.
// A fixed seed keeps the same particles in place on resize.
function makeParticles(count: number) {
  let seed = 2026
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: count }, (_, i) => {
    const spread = random() ** 3
    return {
      position: random(),
      strand: i % 2 ? 1 : -1,
      offset: (random() + random() - 1) * (0.05 + spread * 0.68),
      angle: random() * Math.PI * 2,
      light: random() ** 2,
      scatter: spread,
    }
  })
}

function paint(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  particles: ReturnType<typeof makeParticles>,
  time: number
) {
  const scale = Math.min(1, width / 1050)
  const turns = 1.15 + scale * 0.55
  const rotation = time * 0.24 + 0.35
  const radius = Math.min(height * 0.32, width * 0.128)
  const centre = (u: number) =>
    height * (0.5 + 0.105 * Math.sin(6.28 * u + 0.75))
  const twist = (u: number) => u * turns * 2 * Math.PI + rotation
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = "#f1f4ff"

  // Project depth onto the x axis so the cross-links rotate with the strands.
  const links = Math.round(width / 22)
  for (let i = 0; i <= links; i++) {
    const u = i / links
    const y = centre(u)
    const dx = Math.cos(twist(u)) * radius * 0.32
    const dy = Math.sin(twist(u)) * radius
    const dots = Math.ceil(Math.hypot(dx, dy) / 2.4)
    for (let j = -dots; j <= dots; j++) {
      const f = j / dots
      ctx.globalAlpha = 0.17 + 0.28 * Math.abs(f)
      ctx.fillRect(u * width + dx * f, y + dy * f, 1.35, 1.35)
    }
  }

  for (const p of particles) {
    const u = p.position
    const angle = twist(u) + p.offset * 0.55
    const depth = Math.cos(angle) * p.strand
    const drift = Math.sin(p.angle + time * 0.5)
    const x = u * width + radius * (depth * 0.32 + p.offset * 0.42)
    const y =
      centre(u) +
      radius *
        (Math.sin(angle) * p.strand + p.offset + p.scatter * drift * 0.25)
    const size = (0.68 + p.light * 1.5 + depth * 0.32) * (0.76 + scale * 0.24)
    ctx.globalAlpha =
      (0.52 + 0.25 * depth + 0.21 * drift) *
      (0.5 + 0.5 * p.light) *
      (1 - p.scatter * 0.5)
    ctx.fillRect(x, y, size, size)
  }
  ctx.globalAlpha = 1
}

export function ResearchHelix() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { w, h } = useCanvasSize(ref)
  const reduced = useReducedMotion()
  const visible = useInView(ref)
  const elapsed = useRef(0)

  useEffect(() => {
    const ctx = ref.current?.getContext("2d")
    if (!ctx || !w || !h) return
    const particles = makeParticles(Math.round(w * 7))
    paint(ctx, w, h, particles, elapsed.current)
    if (reduced || !visible) return

    let last = performance.now()
    let frame: number
    function tick(now: number) {
      const delta = now - last
      if (delta >= 1000 / 30 && ctx) {
        last = now
        elapsed.current += Math.min(delta, 64) / 1000
        paint(ctx, w, h, particles, elapsed.current)
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [w, h, reduced, visible])

  return <canvas ref={ref} className="block" />
}
