import * as React from "react"
import { Pause, Play } from "lucide-react"
import { useReducedMotion } from "motion/react"

import styles from "./dna-helix.module.css"

/**
 * Code-driven double helix for the homepage hero. Two paired strands and
 * base-pair rungs are projected in 3D, depth-sorted, and drawn on canvas so
 * the nearer backbone reads brighter and thicker than the far one.
 *
 * Motion is a slow yaw plus a traveling highlight; the pointer adds a small
 * tilt, and scroll shifts the camera so the figure lags the copy. The loop
 * only runs while the hero is on screen, the tab is visible, the visitor has
 * not paused it, and reduced-motion is off. Reduced-motion visitors get one
 * still frame and no pause control.
 */
const TURNS = 3.15
const SAMPLES = 128
const PAIR_EVERY = 4
const FOCAL = 560
const TILT = 0.42
const YAW_SPEED = 0.00022
const HIGHLIGHT_SPEED = 0.000055
const PARALLAX = 0.22

type Point = { x: number; y: number; z: number; depth: number }

type Segment = {
  x0: number
  y0: number
  x1: number
  y1: number
  z: number
  width: number
  alpha: number
  r: number
  g: number
  b: number
}

type Node = {
  x: number
  y: number
  z: number
  radius: number
  alpha: number
}

function project(
  x: number,
  y: number,
  z: number,
  yaw: number,
  pitch: number,
  originX: number,
  originY: number
): Point {
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  const x1 = x * cy - z * sy
  const z1 = x * sy + z * cy
  const y1 = y * cp - z1 * sp
  const z2 = y * sp + z1 * cp
  const depth = FOCAL / (FOCAL + z2)
  return {
    x: originX + x1 * depth,
    y: originY + y1 * depth,
    z: z2,
    depth,
  }
}

function mix(a: number, b: number, t: number) {
  return a + (b - a) * t
}

export function DnaHelix() {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const pausedRef = React.useRef(false)
  const syncRef = React.useRef<(() => void) | null>(null)
  const reduced = useReducedMotion()
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const host = hostRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !host || !ctx) return

    let width = 0
    let height = 0
    let frame = 0
    let visible = false
    let disposed = false
    let last = 0
    let yaw = 0.62
    let highlight = 0.18
    let pointerX = 0
    let pointerY = 0
    let tiltX = 0
    let tiltY = 0
    let scrollShift = 0
    const segments: Segment[] = []
    const nodes: Node[] = []

    const running = () =>
      visible &&
      !document.hidden &&
      !pausedRef.current &&
      !reduced &&
      !disposed

    const paint = () => {
      ctx.clearRect(0, 0, width, height)
      if (!width || !height) return

      const compact = width < 720
      const radius = Math.min(width, height) * (compact ? 0.2 : 0.22)
      const rise = height * (compact ? 0.92 : 0.82)
      const originX = width * (compact ? 0.58 : 0.68) + tiltX * 28
      const originY = height * (compact ? 0.42 : 0.5) + scrollShift + tiltY * 18
      const pitch = TILT + tiltY * 0.16
      const spin = yaw + tiltX * 0.35

      segments.length = 0
      nodes.length = 0

      let prevA: Point | null = null
      let prevB: Point | null = null

      for (let i = 0; i <= SAMPLES; i++) {
        const t = i / SAMPLES
        const theta = t * TURNS * Math.PI * 2
        const y = (t - 0.5) * rise
        const a = project(
          radius * Math.cos(theta),
          y,
          radius * Math.sin(theta),
          spin,
          pitch,
          originX,
          originY
        )
        const b = project(
          radius * Math.cos(theta + Math.PI),
          y,
          radius * Math.sin(theta + Math.PI),
          spin,
          pitch,
          originX,
          originY
        )

        const pulseGap = Math.min(
          Math.abs(t - highlight),
          Math.abs(t - highlight + 1),
          Math.abs(t - highlight - 1)
        )
        const pulse = Math.max(0, 1 - pulseGap * 7)
        const depthA = mix(0.16, 1, a.depth)
        const depthB = mix(0.16, 1, b.depth)

        if (prevA) {
          segments.push({
            x0: prevA.x,
            y0: prevA.y,
            x1: a.x,
            y1: a.y,
            z: (prevA.z + a.z) / 2,
            width: 1.15 + depthA * 2.1 + pulse * 0.7,
            alpha: 0.22 + depthA * 0.62 + pulse * 0.18,
            r: 236,
            g: 232,
            b: 222,
          })
        }
        if (prevB) {
          segments.push({
            x0: prevB.x,
            y0: prevB.y,
            x1: b.x,
            y1: b.y,
            z: (prevB.z + b.z) / 2,
            width: 1.05 + depthB * 1.9 + pulse * 0.55,
            alpha: 0.18 + depthB * 0.55 + pulse * 0.14,
            r: 168,
            g: 180,
            b: 196,
          })
        }

        if (i % PAIR_EVERY === 0) {
          const midZ = (a.z + b.z) / 2
          const midDepth = mix(0.14, 0.85, (a.depth + b.depth) / 2)
          segments.push({
            x0: a.x,
            y0: a.y,
            x1: b.x,
            y1: b.y,
            z: midZ,
            width: 0.7 + midDepth * 0.9,
            alpha: 0.1 + midDepth * 0.32 + pulse * 0.12,
            r: 196,
            g: 198,
            b: 204,
          })
          nodes.push({
            x: a.x,
            y: a.y,
            z: a.z,
            radius: 1.1 + depthA * 1.7,
            alpha: 0.28 + depthA * 0.55 + pulse * 0.2,
          })
          nodes.push({
            x: b.x,
            y: b.y,
            z: b.z,
            radius: 1 + depthB * 1.5,
            alpha: 0.22 + depthB * 0.5 + pulse * 0.16,
          })
        }

        prevA = a
        prevB = b
      }

      segments.sort((left, right) => right.z - left.z)
      nodes.sort((left, right) => right.z - left.z)

      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      for (const segment of segments) {
        ctx.strokeStyle = `rgba(${segment.r},${segment.g},${segment.b},${segment.alpha * 0.28})`
        ctx.lineWidth = segment.width * 2.4
        ctx.beginPath()
        ctx.moveTo(segment.x0, segment.y0)
        ctx.lineTo(segment.x1, segment.y1)
        ctx.stroke()
        ctx.strokeStyle = `rgba(${segment.r},${segment.g},${segment.b},${segment.alpha})`
        ctx.lineWidth = segment.width
        ctx.beginPath()
        ctx.moveTo(segment.x0, segment.y0)
        ctx.lineTo(segment.x1, segment.y1)
        ctx.stroke()
      }

      for (const node of nodes) {
        ctx.fillStyle = `rgba(244,241,234,${node.alpha})`
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = (now: number) => {
      if (disposed) return
      const elapsed = Math.min(now - last, 48)
      last = now
      yaw += elapsed * YAW_SPEED
      highlight = (highlight + elapsed * HIGHLIGHT_SPEED) % 1
      tiltX += (pointerX - tiltX) * PARALLAX
      tiltY += (pointerY - tiltY) * PARALLAX
      paint()
      frame = running() ? requestAnimationFrame(tick) : 0
    }

    const sync = () => {
      if (disposed) return
      cancelAnimationFrame(frame)
      frame = 0
      if (running()) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else {
        paint()
      }
    }
    syncRef.current = sync

    const resize = () => {
      if (disposed) return
      const bounds = host.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint()
    }

    const onMove = (event: PointerEvent) => {
      if (reduced || pausedRef.current || event.pointerType !== "mouse") return
      const box = host.getBoundingClientRect()
      if (!box.width || !box.height) return
      pointerX = ((event.clientX - box.left) / box.width) * 2 - 1
      pointerY = ((event.clientY - box.top) / box.height) * 2 - 1
    }
    const onLeave = () => {
      pointerX = 0
      pointerY = 0
    }
    const onScroll = () => {
      if (reduced || pausedRef.current || !visible) return
      const box = host.getBoundingClientRect()
      scrollShift = -box.top * 0.14
      if (!running()) paint()
    }

    const visibility = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      { threshold: 0.05 }
    )
    const sizing = new ResizeObserver(resize)
    visibility.observe(host)
    sizing.observe(host)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerleave", onLeave)
    window.addEventListener("scroll", onScroll, { passive: true })
    document.addEventListener("visibilitychange", sync)
    resize()
    onScroll()
    sync()

    return () => {
      disposed = true
      syncRef.current = null
      cancelAnimationFrame(frame)
      visibility.disconnect()
      sizing.disconnect()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("scroll", onScroll)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [reduced])

  React.useEffect(() => {
    pausedRef.current = paused
    syncRef.current?.()
  }, [paused])

  return (
    <div ref={hostRef} className={styles.host}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden />
      {!reduced && (
        <button
          type="button"
          className={styles.pause}
          aria-pressed={paused}
          aria-label={
            paused ? "Resume helix animation" : "Pause helix animation"
          }
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? (
            <Play size={14} fill="currentColor" aria-hidden />
          ) : (
            <Pause size={14} aria-hidden />
          )}
          {paused ? "Resume" : "Pause"}
        </button>
      )}
    </div>
  )
}
