import type { FocusEvent } from "react"
import { useTransform, wrap, type MotionValue } from "motion/react"

// Each item appears once in the DOM. Reserve one slot offscreen for the wrap.
export function useMarqueeSlot(offset: MotionValue<number>, index: number, count: number) {
  const position = useTransform(offset, value => wrap(-1, count - 1, index + value))
  function centerOnFocus(event: FocusEvent<HTMLElement>) {
    const slot = event.currentTarget
    if (!slot.matches(":focus-visible")) return
    offset.set((slot.parentElement!.clientWidth / slot.offsetWidth - 1) / 2 - index)
  }
  return { position, centerOnFocus }
}
