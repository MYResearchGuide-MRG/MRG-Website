import { useEffect, useRef } from "react"
import { useInView, useReducedMotion } from "motion/react"

// Motion study of Movin's Particle Agent, Error state.
// https://21st.dev/@movin/components/particle-agent
const width = 600
const height = 500

// One pose per cut, sampled at about seven cuts per second. Each entry maps a
// 15-unit slice (crown = 0, chin = 14, collar = 18) to its sideways displacement.
const poses: Record<number, number>[] = [
  { 4: 10, 5: 12, 11: 4, 16: 10, 25: -6 },
  { 0: -20, 5: 18, 22: 7 },
  { 1: -21, 5: -21, 8: 8, 10: -10, 12: 5, 13: 7, 22: -8, 23: 16 },
  { 7: 6, 10: 8, 12: -14, 21: -17, 22: -18, 24: 12 },
  { 13: -22, 16: -12, 27: 20, 29: -9 },
  { 1: -18, 10: 17, 14: 19, 15: -9, 28: -18 },
  { 1: 18, 2: 19, 5: -9, 12: 23, 23: -20, 26: 17 },
  { 7: -22, 8: 6, 9: 7, 13: 22, 14: -12, 18: 15, 20: -16 },
  { 0: -7, 3: -9, 6: 6, 11: -4, 20: -18, 23: -13 },
  { 0: -13, 1: 22, 5: -5, 7: 11, 13: -22, 26: -22 },
  { 5: 19, 7: 12, 8: -5, 17: -17 },
  { 12: -4, 16: -13, 17: 22, 21: 6, 24: 9 },
  { 3: -21, 8: -5, 10: 22, 12: -6, 24: 18 },
  { 1: -18, 3: -21, 11: 13, 13: 14, 29: 18 },
  { 0: -18, 1: 18, 2: -23, 5: -15, 7: 17, 11: 18, 24: 21, 25: -12 },
  { 0: 21, 6: -16, 9: -5, 24: -11, 27: -10 },
  { 4: -24, 5: 11, 9: -16, 11: -13, 14: 15, 20: -15, 21: 18 },
  { 3: 19, 5: -17, 7: 21, 11: 21, 24: -21 },
  { 5: -21, 10: -25, 16: -14, 22: -19 },
  { 0: -18, 4: -9, 9: 16, 10: -15, 14: 17, 22: 18, 23: 21 },
  { 7: 18, 12: -22, 18: -12, 22: 22, 25: 20, 26: -20 },
]

// Cross sections of the bust, expressed as [height from top, radius].
const head = [
  [34, 0], [35, 16], [41, 38], [53, 58], [70, 74], [90, 85],
  [111, 90], [134, 89], [158, 85], [181, 78], [202, 67],
  [221, 54], [236, 45], [245, 39], [250, 30], [254, 0],
]
const torso = [
  [246, 39], [258, 37], [269, 36], [281, 39], [294, 50],
  [306, 68], [320, 97], [335, 130], [351, 164], [366, 191],
  [381, 211], [398, 224], [417, 228], [444, 228], [492, 227],
]

function createFigure(scale: number) {
  const points = []
  const random = Math.random
  for (const profile of [head, torso]) {
    const isHead = profile === head
    const count = (isHead ? 31000 : 34000) * scale ** 2
    for (let i = 0; i < count; i++) {
      const pos = random() * (profile.length - 1)
      const index = Math.floor(pos)
      const t = pos - index
      const [y0, r0] = profile[index]
      const [y1, r1] = profile[index + 1]
      const y = y0 + (y1 - y0) * t
      const radius = r0 + (r1 - r0) * t
      // Narrow rings need fewer points, especially at the seam with the neck.
      if (isHead && y > 200 && random() > (254 - y) / 54) continue
      if (!isHead && random() > radius / 142) continue
      const angle = random() * Math.PI * 2
      const depth = Math.sin(angle)
      const x = radius * Math.cos(angle)
      const z = depth * (isHead ? radius : Math.min(radius, 84))
      const rim = (1 - Math.abs(depth)) ** 3
      const fade = Math.min(1, (height - y) / 191)
      const light = isHead
        ? 0.18 + 1.9 * rim + 0.78 * Math.exp((34 - y) / 14) + 0.3 * Math.exp((y - 253) / 24)
        : (0.14 + 1.6 * rim) * fade ** 1.85 * (y < 286 ? 0.48 : 1)
      const phase = random() * Math.PI * 2
      points.push({
        isHead,
        x: x + (random() + random() - 1) * 4,
        y: y + (random() + random() - 1) * 3,
        z,
        slice: Math.floor((y - 27) / 15),
        dx: Math.cos(phase),
        dy: Math.sin(phase),
        brightness: light * (40 + 480 * random() ** 2),
      })
    }
  }
  return points
}

export function ParticleFigure({ className }: { className: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const visible = useInView(ref, { margin: "100px" })
  const reduced = useReducedMotion()

  useEffect(() => {
    const button = ref.current
    const canvas = button?.querySelector("canvas")
    const ctx = canvas?.getContext("2d")
    if (!button || !canvas || !ctx || !visible) return

    let points: ReturnType<typeof createFigure> = []
    let image: ImageData
    let scale = 1
    let targetX = 0
    let targetY = 0
    let turn = 0
    let tilt = 0
    let start = performance.now()
    let stillPose = 5

    function track(event: PointerEvent) {
      if (event.pointerType === "touch") return
      const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
      targetX = (event.clientX - bounds.left) / bounds.width - 0.5
      targetY = (event.clientY - bounds.top) / bounds.height - 0.32
    }

    function reset() {
      targetX = targetY = 0
    }

    const draw = (now: number) => {
      if (!image) return
      const pixels = image.data
      for (let i = 3; i < pixels.length; i += 4) pixels[i] = 0

      const elapsed = Math.max(0, now - start) / 1000
      const time = reduced ? 0 : now / 1000
      const pose = poses[reduced ? stillPose : Math.floor(elapsed * 7) % poses.length]
      const strength = reduced ? 1 : Math.min(1, elapsed * 3)
      turn += (targetX - turn) * 0.15
      tilt += (targetY - tilt) * 0.15
      const roll = 0.094 + turn * 0.27 + Math.sin(time * 0.86) * 0.012
      const sin = Math.sin(roll)
      const cos = Math.cos(roll)
      const sway = Math.sin(time * 2.3)
      const drift = Math.cos(time * 2.3)

      for (const p of points) {
        // Cut before projection. The head's slices follow its tilt, while
        // the shoulders stay level and the grain keeps moving between cuts.
        const offset = (pose[p.slice] ?? 0) * strength
        const wave = sway * p.dx + drift * p.dy
        let x = p.x + offset
        let y = p.y
        if (p.isHead) {
          y += x * sin + (p.y - 253) * (cos - 1) + tilt * p.z * 0.28
          x = x * cos + (253 - p.y) * sin + turn * p.z * 0.35
        }
        const px = Math.round((width / 2 + x + wave * 0.8) * scale)
        const py = Math.round((y + (drift * p.dx - sway * p.dy) * 0.8) * scale)
        if (py < 0 || py >= image.height || px < 0 || px >= image.width) continue
        const alpha = (py * image.width + px) * 4 + 3
        pixels[alpha] += p.brightness * (1 + wave * 0.24 + Math.abs(offset) * 0.105)
      }
      ctx.putImageData(image, 0, 0)
    }

    // Render at the displayed pixel density to keep individual specks sharp.
    function resize() {
      if (!canvas || !ctx) return
      const columns = Math.min(width, Math.round(canvas.clientWidth * window.devicePixelRatio))
      if (!columns || image?.width === columns) return
      scale = columns / width
      canvas.width = columns
      canvas.height = Math.round(height * scale)
      image = ctx.createImageData(canvas.width, canvas.height)
      image.data.fill(255)
      points = createFigure(scale)
      draw(performance.now())
    }

    function activate() {
      if (reduced) {
        stillPose = (stillPose + 1) % poses.length
      } else {
        start = performance.now()
      }
      draw(performance.now())
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(button)
    button.addEventListener("click", activate)
    let frame = 0
    let last = 0
    const tick = (now: number) => {
      if (now - last >= 1000 / 60 - 1) {
        draw(now)
        last = now
      }
      frame = requestAnimationFrame(tick)
    }
    if (!reduced) {
      button.addEventListener("pointerenter", track)
      button.addEventListener("pointermove", track)
      button.addEventListener("pointerleave", reset)
      button.addEventListener("pointercancel", reset)
      frame = requestAnimationFrame(tick)
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      button.removeEventListener("click", activate)
      button.removeEventListener("pointerenter", track)
      button.removeEventListener("pointermove", track)
      button.removeEventListener("pointerleave", reset)
      button.removeEventListener("pointercancel", reset)
    }
  }, [visible, reduced])

  return (
    <button ref={ref} type="button" className={className} aria-label="Glitch the particle figure">
      <canvas width={width} height={height} aria-hidden />
    </button>
  )
}
