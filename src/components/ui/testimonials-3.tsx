import { useRef, useState, type ReactNode } from "react"
import { motion, useInView, useReducedMotion, type MotionStyle, type MotionValue } from "motion/react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MarqueeRow } from "@/components/ui/marquee-row"
import { useMarqueeSlot } from "@/components/ui/use-marquee-slot"
import styles from "./testimonials-3.module.css"

export type Testimonial = {
  quote: ReactNode
  name: string
  role?: string
  company: string
  initials: string
  image?: string
}

export function TestimonialsSection({ testimonials }: { testimonials: readonly Testimonial[] }) {
  const gallery = useRef<HTMLDivElement>(null)
  const visible = useInView(gallery)
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const running = visible && !reduced && !hovered && !focused
  const middle = Math.ceil(testimonials.length / 2)
  const rows = [testimonials.slice(0, middle), testimonials.slice(middle)]

  return (
    <div
      ref={gallery}
      className={styles.gallery}
      onPointerEnter={event => setHovered(event.pointerType === "mouse")}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {rows.map((items, row) => (
        <MarqueeRow key={row} className={styles.row} reverse={row === 1} running={running} snap={!!reduced} secondsPerItem={20}>
          {offset => items.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index}
              count={items.length} offset={offset} />
          ))}
        </MarqueeRow>
      ))}
    </div>
  )
}

function Author({ name, image, initials, role, company }: Testimonial) {
  return (
    <figcaption className="flex items-center gap-2.5">
      <Avatar className="size-8">
        <AvatarImage alt="" src={image} width={32} height={32} draggable={false} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <span className="min-w-0">
        <span className="block text-sm leading-5 font-medium text-foreground">{name}</span>
        <span className="block text-xs leading-[18px] font-normal text-muted-foreground">
          {role && `${role}, `}{company}
        </span>
      </span>
    </figcaption>
  )
}

function TestimonialCard({ testimonial, index, count, offset }: {
  testimonial: Testimonial
  index: number
  count: number
  offset: MotionValue<number>
}) {
  const { position, centerOnFocus } = useMarqueeSlot(offset, index, count)
  return (
    <motion.div
      className={styles.slot}
      style={{ "--position": position } as MotionStyle}
      onFocus={centerOnFocus}
      tabIndex={0}
    >
      <figure className={styles.card}>
        <Author {...testimonial} />
        <blockquote className="text-[15px] leading-relaxed text-muted-foreground [&_strong]:font-normal [&_strong]:text-white">
          “{testimonial.quote}”
        </blockquote>
      </figure>
    </motion.div>
  )
}
