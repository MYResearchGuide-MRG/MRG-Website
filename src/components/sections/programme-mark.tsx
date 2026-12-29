import { useEffect, useRef, useState, type RefObject } from "react"
import { useReducedMotion } from "motion/react"
import silhouette from "@/assets/myssp-silhouette.png"
import styles from "./programme-mark.module.css"

type Props = { stage: RefObject<HTMLElement | null> }

const orbitSpeed = (2 * Math.PI) / 14000

export function ProgrammeMark({ stage }: Props) {
  const mark = useRef<HTMLButtonElement>(null)
  const halo = useRef<HTMLSpanElement>(null)
  const [colour, setColour] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const area = stage.current
    const button = mark.current
    const lights = halo.current
    if (!area || !button || !lights || reduced) return

    const layers = Array.from(lights.children) as HTMLElement[]
    let angle = -2.35
    let x = Math.cos(angle)
    let y = Math.sin(angle)
    let pointerX = 0
    let pointerY = 0
    let followUntil = 0
    let colourMix = 0
    let lastFrame = 0
    let frame = 0

    const track = (event: PointerEvent) => {
      const box = button.getBoundingClientRect()
      const dx = (event.clientX - box.left) / box.width - 0.5
      const dy = (event.clientY - box.top) / box.height - 0.475
      const radius = Math.max(0.32, Math.hypot(dx, dy))
      pointerX = dx / radius
      pointerY = dy / radius
      followUntil = performance.now() + 1400
    }

    function release() {
      followUntil = 0
    }

    const draw = (now: number) => {
      const dt = Math.min(60, Math.max(0, now - lastFrame))
      lastFrame = now
      if (now < followUntil) {
        const ease = 1 - Math.exp(-dt / 165)
        x += (pointerX - x) * ease
        y += (pointerY - y) * ease
        if (Math.hypot(x, y) > 0.01) angle = Math.atan2(y, x)
      } else {
        // Ease into the orbit where the pointer left the light.
        angle += orbitSpeed * dt
        const ease = 1 - Math.exp(-dt / 310)
        x += (Math.cos(angle) - x) * ease
        y += (Math.sin(angle) - y) * ease
      }

      // Bring up the unlit edges in colour, keeping the directional highlight.
      const target = button.ariaPressed === "true" ? 1 : 0
      colourMix += (target - colourMix) * (1 - Math.exp(-dt / 180))
      const centre = 1 - Math.hypot(x, y)
      const fill = 0.07 + 0.3 * centre + colourMix * (0.12 - 0.07 * centre)
      const weights = [-y, x, y, -x]
      layers.forEach((layer, i) => {
        const strength = Math.max(0, weights[i]) ** 1.45
        layer.style.opacity = Math.min(1, fill + 0.88 * strength).toFixed(3)
      })
      frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting) {
        lastFrame = performance.now()
        frame = requestAnimationFrame(draw)
      }
    })
    observer.observe(button)
    area.addEventListener("pointermove", track)
    area.addEventListener("pointerdown", track)
    area.addEventListener("pointerleave", release)
    area.addEventListener("pointercancel", release)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      area.removeEventListener("pointermove", track)
      area.removeEventListener("pointerdown", track)
      area.removeEventListener("pointerleave", release)
      area.removeEventListener("pointercancel", release)
      layers.forEach((layer) => layer.style.removeProperty("opacity"))
    }
  }, [stage, reduced])

  return (
    <button
      ref={mark}
      type="button"
      aria-label="Colour glow on the MYSSP logo"
      aria-pressed={colour}
      className={styles.mark}
      onClick={() => setColour(enabled => !enabled)}
    >
      <span ref={halo} className={styles.halo} aria-hidden="true">
        <span className={styles.north} />
        <span className={styles.east} />
        <span className={styles.south} />
        <span className={styles.west} />
      </span>
      <img src={silhouette} width="1024" height="1024" alt="" draggable={false} />
    </button>
  )
}
