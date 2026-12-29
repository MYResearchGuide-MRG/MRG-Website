// Adapted from Kedhareswer Naidu's Lanyard Badge (MIT).
// https://21st.dev/@kedhareswer/components/lanyard-badge
import * as React from "react"
import { useInView, useReducedMotion } from "motion/react"

interface LanyardBadgeProps {
  front: React.ReactNode
  back: React.ReactNode
  strapLogo: string
  label: string
}

// #region physics
type Pt = { x: number; y: number; px: number; py: number; w: number }
type Link = [number, number, number]
type Spin = { a: number; v: number }

/** Verlet step. `w` is inverse mass; 0 pins a point in place. */
function integrate(pts: Pt[], dt: number, gravity: number, damping: number) {
  for (const p of pts) {
    if (!p.w) continue
    const vx = (p.x - p.px) * damping
    const vy = (p.y - p.py) * damping
    p.px = p.x
    p.py = p.y
    p.x += vx
    p.y += vy + gravity * dt * dt
  }
}

/** Relax distance constraints, heavier points moving less. */
function solve(pts: Pt[], links: Link[], iterations: number) {
  for (let k = 0; k < iterations; k++) {
    for (const [i, j, rest] of links) {
      const a = pts[i]
      const b = pts[j]
      const ws = a.w + b.w
      if (!ws) continue
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      const f = (d - rest) / (d * ws)
      a.x += dx * f * a.w
      a.y += dy * f * a.w
      b.x -= dx * f * b.w
      b.y -= dy * f * b.w
    }
  }
}

/**
 * The card's turn on the ring. The strap's own twist is the spring pulling it
 * back to `target`; `drive` is whatever is twisting it right now.
 */
function spinStep(s: Spin, target: number, dt: number, drive: number) {
  s.v += (-(s.a - target) * 18 - s.v * 3.2 + drive) * dt
  s.a += s.v * dt
}

/** How far the card swings from hanging straight down, in radians. Right is positive. */
function swingAngle(top: Pt, bottom: Pt) {
  return Math.atan2(bottom.x - top.x, bottom.y - top.y)
}
// #endregion

// Paint the full lockup once. Each segment of the simulated ribbon samples
// its own length of this texture, so the print moves with the fabric.
function makeStrap(
  length: number,
  width: number,
  dpr: number,
  logo?: HTMLImageElement
) {
  const c = document.createElement("canvas")
  c.width = Math.round(width * dpr)
  c.height = Math.round(length * dpr)
  const ctx = c.getContext("2d")!
  ctx.setTransform(0, dpr, -dpr, 0, c.width, 0)
  ctx.fillStyle = "#1a1b1e"
  ctx.fillRect(0, 0, length, width)
  ctx.fillStyle = "#ffffff10"
  for (let x = 0; x < length; x += 1.5) ctx.fillRect(x, 0, 0.65, width)
  ctx.fillStyle = "#ffffff48"
  ctx.fillRect(0, 1, length, 0.7)
  ctx.fillRect(0, width - 1.7, length, 0.7)
  if (logo?.naturalWidth) {
    const w = Math.min(width * 3.1, length * 0.52)
    const h = (w * logo.naturalHeight) / logo.naturalWidth
    ctx.drawImage(logo, length * 0.58 - w / 2, (width - h) / 2, w, h)
  }
  return c
}

export default function LanyardBadge({
  front,
  back,
  strapLogo,
  label,
}: LanyardBadgeProps) {
  const rootRef = React.useRef<HTMLDivElement | null>(null)
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const cardRef = React.useRef<HTMLDivElement | null>(null)
  const innerRef = React.useRef<HTMLDivElement | null>(null)
  const reduced = useReducedMotion()
  const visible = useInView(rootRef)
  const flipRef = React.useRef<() => void>(() => {})
  const [showBack, setShowBack] = React.useState(false)
  const backRef = React.useRef(false)
  const [cw, setWidth] = React.useState(0)
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const resize = new ResizeObserver(() =>
      setWidth(Math.round(root.clientWidth * 0.51))
    )
    resize.observe(root)
    return () => resize.disconnect()
  }, [])
  const ch = Math.round(cw * 1.5)
  const ringR = Math.max(7, Math.round(cw * 0.036))
  const clipH = Math.round(cw * 0.1)

  React.useEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    const card = cardRef.current
    const inner = innerRef.current
    const ctx = canvas?.getContext("2d")
    if (!cw || !visible || !root || !canvas || !card || !inner || !ctx) return

    const logo = new Image()
    const sw = Math.max(18, Math.round(cw * 0.13)) // strap width
    const lowLen = sw * 2.2 // buckle to ring
    const arm = ringR * 2 + clipH + ch * 0.55 // ring to the card's centre of mass
    const N = 14

    let pts: Pt[] = []
    let links: Link[] = []
    let left: number[] = []
    let right: number[] = []
    let low: number[] = []
    let iB = 0
    let iT = 0
    let iC = 0
    let strandRest = 1
    let dpr = 1
    let W = 1
    let H = 1
    let strapTex: HTMLCanvasElement | null = null
    let plainTex: HTMLCanvasElement | null = null
    const spin: Spin = { a: 0, v: 0 }
    let spinTarget = backRef.current ? Math.PI : 0
    spin.a = spinTarget

    const add = (x: number, y: number, w: number) => {
      pts.push({ x, y, px: x, py: y, w })
      return pts.length - 1
    }
    const strand = (from: number, to: number, n: number, slack: number) => {
      const a = pts[from]
      const b = pts[to]
      const rest = (Math.hypot(b.x - a.x, b.y - a.y) * slack) / n
      const ids = [from]
      for (let i = 1; i < n; i++)
        ids.push(
          add(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n, 1)
        )
      ids.push(to)
      for (let i = 0; i < n; i++) links.push([ids[i], ids[i + 1], rest])
      return { ids, rest }
    }

    const build = () => {
      dpr = Math.max(2, Math.min(window.devicePixelRatio || 1, 3))
      W = Math.max(1, root.clientWidth)
      H = Math.max(1, root.clientHeight)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)

      pts = []
      links = []
      const cx = W / 2
      const spread = W * 0.31
      const top = -sw
      // hang the buckle so the whole card fits, but never above a sixth of the frame
      const bY = Math.max(
        H * 0.16,
        Math.min(H * 0.42, H - (lowLen + ringR * 2 + clipH + ch) - 36)
      )

      const aL = add(cx - spread, top, 0)
      iB = add(cx, bY, 1.4)
      const l = strand(aL, iB, N, 1.03)
      const aR = add(cx + spread, top, 0)
      const r = strand(aR, iB, N, 1.03)
      iT = add(cx, bY + lowLen, 0.8)
      const lo = strand(iB, iT, 3, 1)
      iC = add(cx, bY + lowLen + arm, 0.25)
      links.push([iT, iC, arm])
      left = l.ids
      right = r.ids
      low = lo.ids
      strandRest = l.rest

      strapTex = makeStrap(strandRest * N + 4, sw, dpr, logo)
      plainTex = makeStrap(lowLen + 4, sw * 0.8, dpr)

      if (reduced) {
        for (let i = 0; i < 900; i++) {
          integrate(pts, STEP, GRAVITY, 0.98)
          solve(pts, links, ITER)
        }
      } else {
        // enter mid-swing, as if someone just let go of it
        pts[iC].x += cw * 0.37
        pts[iC].px = pts[iC].x - 2
        spin.v = 3.5
      }
    }

    const STEP = 1 / 120
    const GRAVITY = 2400
    const ITER = 18

    // ---- drawing ---------------------------------------------------------
    const ribbon = (
      ids: number[],
      tex: HTMLCanvasElement,
      rest: number,
      light: number
    ) => {
      const Wt = tex.width
      for (let i = 0; i < ids.length - 1; i++) {
        const a = pts[ids[i]]
        const b = pts[ids[i + 1]]
        const dx = (b.x - a.x) * dpr
        const dy = (b.y - a.y) * dpr
        const len = Math.hypot(dx, dy) || 1e-6
        const tx = dx / len
        const ty = dy / len
        // glyph tops face +n; this pairing keeps the print readable, not mirrored
        const nx = ty
        const ny = -tx
        const v0 = i * rest * dpr
        const dv = rest * dpr
        const k = len / dv
        ctx.setTransform(
          nx,
          ny,
          tx * k,
          ty * k,
          a.x * dpr - (nx * Wt) / 2 - tx * k * v0,
          a.y * dpr - (ny * Wt) / 2 - ty * k * v0
        )
        // +1.5 overlaps the next slice, so bends never show a hairline seam
        const src = Math.min(dv + 1.5, tex.height - v0)
        if (src > 0) ctx.drawImage(tex, 0, v0, Wt, src, 0, v0, Wt, src)
        // a strand turned away from the light reads darker, which sells the 3D
        const shade = 0.22 * (1 - Math.max(0, nx * light))
        ctx.fillStyle = "rgba(0,0,0," + shade.toFixed(3) + ")"
        ctx.fillRect(0, v0, Wt, dv + 1)
      }
    }

    const metal = (x0: number, y0: number, x1: number, y1: number) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1)
      g.addColorStop(0, "#f4f5f6")
      g.addColorStop(0.45, "#b7bac0")
      g.addColorStop(0.55, "#72757b")
      g.addColorStop(1, "#eaecf1")
      return g
    }

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (!strapTex || !plainTex) return
      ctx.imageSmoothingEnabled = true
      ribbon(left, strapTex, strandRest, -1)
      ribbon(right, strapTex, strandRest, 1)
      ribbon(low, plainTex, (lowLen * 1) / 3, 0)

      // side-release buckle, turned to follow the short strap
      const B = pts[iB]
      const T = pts[iT]
      const ang = Math.atan2(T.x - B.x, T.y - B.y)
      const u = sw / 20
      ctx.setTransform(dpr, 0, 0, dpr, B.x * dpr, B.y * dpr)
      ctx.rotate(-ang)
      ctx.shadowColor = "rgba(0,0,0,0.3)"
      ctx.shadowBlur = 6 * dpr
      ctx.shadowOffsetY = 2 * dpr
      ctx.fillStyle = metal(-16 * u, 0, 16 * u, 0)
      ctx.beginPath()
      ctx.roundRect(-15 * u, -14 * u, 30 * u, 17 * u, 3 * u)
      ctx.fill()
      ctx.beginPath()
      ctx.roundRect(-11 * u, 1 * u, 22 * u, 15 * u, [
        2 * u,
        2 * u,
        6 * u,
        6 * u,
      ])
      ctx.fill()
      ctx.shadowColor = "transparent"
      ctx.fillStyle = "rgba(40,36,30,0.55)"
      ctx.fillRect(-10 * u, -9 * u, 20 * u, 2.2 * u)
      ctx.fillRect(-5 * u, 6 * u, 10 * u, 3 * u)
      ctx.strokeStyle = "rgba(255,255,255,0.6)"
      ctx.lineWidth = 0.8 * u
      ctx.beginPath()
      ctx.moveTo(-13 * u, -12.5 * u)
      ctx.lineTo(13 * u, -12.5 * u)
      ctx.stroke()

      // split ring
      ctx.setTransform(dpr, 0, 0, dpr, T.x * dpr, (T.y + ringR * 0.8) * dpr)
      ctx.lineWidth = Math.max(2.5, ringR * 0.38)
      ctx.strokeStyle = metal(-ringR, -ringR, ringR, ringR)
      ctx.beginPath()
      ctx.arc(0, 0, ringR, 0, Math.PI * 2)
      ctx.stroke()
    }

    const place = () => {
      const T = pts[iT]
      const C = pts[iC]
      const swing = swingAngle(T, C)
      card.style.transform =
        "translate3d(" +
        (T.x - cw / 2).toFixed(2) +
        "px," +
        (T.y + ringR).toFixed(2) +
        "px,0) rotate(" +
        (-swing).toFixed(4) +
        "rad)"
      inner.style.transform =
        "perspective(1100px) rotateY(" + spin.a.toFixed(4) + "rad)"
      const edge = 1 - Math.abs(Math.cos(spin.a))
      inner.style.setProperty("--lyd-dim", (edge * 0.5).toFixed(3))
      inner.style.setProperty(
        "--lyd-shine",
        (50 + Math.sin(spin.a) * 70 + swing * 90).toFixed(1) + "%"
      )
    }

    // ---- interaction -----------------------------------------------------
    type Drag = {
      id: number
      ox: number
      oy: number
      tx: number
      ty: number
      sx: number
      sy: number
      moved: boolean
    }
    let drag: Drag | null = null
    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect()
      return [e.clientX - r.left, e.clientY - r.top]
    }
    const flip = () => {
      spinTarget = spinTarget === 0 ? Math.PI : 0
      backRef.current = spinTarget !== 0
      setShowBack(backRef.current)
      if (reduced) {
        spin.a = spinTarget
        place()
      }
    }
    flipRef.current = flip
    const onDown = (e: PointerEvent) => {
      if (e.button > 0 || drag || reduced) return
      const [x, y] = local(e)
      const T = pts[iT]
      drag = {
        id: e.pointerId,
        ox: T.x - x,
        oy: T.y - y,
        tx: T.x,
        ty: T.y,
        sx: x,
        sy: y,
        moved: false,
      }
      pts[iT].w = 0
      card.setPointerCapture(e.pointerId)
      card.style.cursor = "grabbing"
    }
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const [x, y] = local(e)
      drag.tx = Math.max(cw / 2, Math.min(W - cw / 2, x + drag.ox))
      drag.ty = Math.max(sw, Math.min(H - ch - clipH, y + drag.oy))
      if (Math.hypot(x - drag.sx, y - drag.sy) > 5) drag.moved = true
    }
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      if (!drag.moved && e.type === "pointerup") flip()
      drag = null
      pts[iT].w = 0.8
      card.style.cursor = "grab"
    }
    card.addEventListener("pointerdown", onDown)
    card.addEventListener("pointermove", onMove)
    card.addEventListener("pointerup", onUp)
    card.addEventListener("pointercancel", onUp)
    card.addEventListener("lostpointercapture", onUp)

    // ---- loop --------------------------------------------------------------
    let raf = 0
    let acc = 0
    let last = performance.now()
    let t = 0
    const tick = (now: number) => {
      acc += Math.min(0.05, (now - last) / 1000)
      last = now
      let steps = 0
      while (acc >= STEP && steps < 8) {
        acc -= STEP
        steps++
        t += STEP
        if (drag) {
          const T = pts[iT]
          T.px = T.x
          T.py = T.y
          T.x += (drag.tx - T.x) * 0.35
          T.y += (drag.ty - T.y) * 0.35
        }
        const C = pts[iC]
        if (!reduced && !drag) {
          // a draught in the room, so the badge is never perfectly still
          C.x += (22 * Math.sin(t * 0.7) + 12 * Math.sin(t * 1.9)) * STEP * STEP
        }
        integrate(pts, STEP, GRAVITY, 0.992)
        solve(pts, links, ITER)
        const vx = (C.x - C.px) / STEP
        spinStep(
          spin,
          spinTarget,
          STEP,
          vx * 0.03 + (reduced ? 0 : 0.6 * Math.sin(t * 0.5))
        )
      }
      draw()
      place()
      raf = requestAnimationFrame(tick)
    }
    build()
    draw()
    place()
    logo.onload = () => {
      strapTex = makeStrap(strandRest * N + 4, sw, dpr, logo)
      draw()
    }
    logo.src = strapLogo
    if (!reduced) raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      logo.onload = null
      card.removeEventListener("pointerdown", onDown)
      card.removeEventListener("pointermove", onMove)
      card.removeEventListener("pointerup", onUp)
      card.removeEventListener("pointercancel", onUp)
      card.removeEventListener("lostpointercapture", onUp)
    }
  }, [reduced, cw, ch, ringR, clipH, strapLogo, visible])

  const face: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: cw * 0.06,
    overflow: "hidden",
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
    boxShadow: "0 18px 40px -12px rgba(0,0,0,0.45), 0 2px 6px rgba(0,0,0,0.2)",
  }
  const shade = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        background:
          "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.14) 50%, transparent 65%) var(--lyd-shine, 50%) 0 / 250% 100% no-repeat, rgba(0,0,0,var(--lyd-dim, 0))",
      }}
    />
  )
  const slot = (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        top: cw * 0.05,
        left: "50%",
        width: cw * 0.2,
        height: cw * 0.035,
        transform: "translateX(-50%)",
        borderRadius: 999,
        background: "rgba(0,0,0,0.85)",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.5)",
      }}
    />
  )
  return (
    <div ref={rootRef} className="relative size-full select-none">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          maxWidth: "none",
          display: "block",
          pointerEvents: "none",
          maskImage: "linear-gradient(transparent,black 10%)",
        }}
      />
      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={(e) => {
          if (reduced || e.detail === 0) flipRef.current()
        }}
        onKeyDown={(e) => {
          if (!e.repeat && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault()
            flipRef.current()
          }
        }}
        aria-pressed={showBack}
        className="absolute top-0 left-0 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        style={{
          visibility: cw && visible ? "visible" : "hidden",
          width: cw,
          height: ch + ringR + clipH,
          transformOrigin: "50% 0",
          cursor: "grab",
          touchAction: "none",
          willChange: "transform",
        }}
      >
        {/* badge clip: hooks the ring, bites the card */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            width: cw * 0.075,
            height: clipH + cw * 0.05,
            transform: "translateX(-50%)",
            borderRadius: cw * 0.02,
            background: "linear-gradient(90deg, #f4f5f6, #9d9fa5 50%, #eaecf1)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.35)",
            zIndex: 2,
          }}
        />
        <div
          ref={innerRef}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: ringR + clipH * 0.6,
            height: ch,
            transformStyle: "preserve-3d",
          }}
        >
          <div style={face}>
            {front}
            {slot}
            {shade}
          </div>
          <div style={{ ...face, transform: "rotateY(180deg)" }}>
            {back}
            {slot}
            {shade}
          </div>
        </div>
      </div>
    </div>
  )
}
