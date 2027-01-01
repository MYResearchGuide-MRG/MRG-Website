import { useEffect, useRef, type ReactNode } from "react"
import { cancelFrame, frame, motion, useMotionValue, type MotionValue } from "motion/react"

export function MarqueeRow({ className, reverse, running, secondsPerItem = 10, snap = false, children }: {
  className: string
  reverse: boolean
  running: boolean
  secondsPerItem?: number
  snap?: boolean
  children: (offset: MotionValue<number>) => ReactNode
}) {
  const row = useRef<HTMLDivElement>(null)
  const offset = useMotionValue(reverse ? -.55 : -.05)
  const swipe = useRef({ start: 0, width: 1, moved: false, resume: 0, velocity: 0 })

  useEffect(() => {
    if (!snap || !row.current) return
    const element = row.current
    const observer = new ResizeObserver(() => centerNearest(element, offset))
    observer.observe(element)
    return () => observer.disconnect()
  }, [snap, offset])

  useEffect(() => {
    if (!running) return
    // Let a swipe coast before resuming.
    const tick = ({ delta, timestamp }: { delta: number; timestamp: number }) => {
      const drag = swipe.current
      const seconds = Math.min(delta, 50) / 1000
      const speed = timestamp < drag.resume ? 0 : (reverse ? 1 : -1) / secondsPerItem
      offset.set(offset.get() + (speed + drag.velocity) * seconds)
      drag.velocity *= Math.exp(-seconds * 6)
    }
    frame.update(tick, true)
    return () => cancelFrame(tick)
  }, [running, reverse, offset, secondsPerItem])

  return (
    <motion.div
      ref={row}
      className={className}
      onPointerDown={event => {
        swipe.current = {
          start: offset.get(), width: event.currentTarget.firstElementChild!.getBoundingClientRect().width,
          moved: false, resume: Infinity, velocity: 0,
        }
      }}
      onPointerUp={() => { swipe.current.resume = performance.now() + 1500 }}
      onPointerCancel={() => { swipe.current.resume = 0 }}
      onPan={(_, { offset: distance }) => {
        const drag = swipe.current
        if (Math.abs(distance.x) <= Math.abs(distance.y) && !drag.moved) return
        drag.moved = true
        offset.set(drag.start + distance.x / drag.width)
      }}
      onPanEnd={(_, { velocity }) => {
        const drag = swipe.current
        drag.resume = performance.now() + 1500
        if (drag.moved && snap && row.current) centerNearest(row.current, offset)
        if (drag.moved && running) drag.velocity = Math.max(-6, Math.min(6, velocity.x / drag.width))
      }}
      onClickCapture={event => {
        if (event.detail && swipe.current.moved) event.preventDefault()
      }}
    >
      {children(offset)}
    </motion.div>
  )
}

// On narrow screens a paused row can otherwise show two unreadable half-cards.
function centerNearest(row: HTMLElement, offset: MotionValue<number>) {
  const width = row.firstElementChild?.getBoundingClientRect().width
  if (!width || row.clientWidth >= 2 * width) return
  const center = (row.clientWidth / width - 1) / 2
  offset.set(center + Math.round(offset.get() - center))
}
