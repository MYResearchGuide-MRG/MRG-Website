import { useRef, type ComponentProps, type CSSProperties } from "react"
import { motion, useInView, useReducedMotion, type Variants } from "motion/react"

import { easeOutExpo, viewportOnce } from "@/components/motion/variants"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export type Testimonial = {
  quote: string
  name: string
  role?: string
  company: string
  initials: string
  image?: string
}

function DecorIcon({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-0 top-0 z-1 size-3.5 -translate-x-[calc(50%+0.5px)] -translate-y-[calc(50%+0.5px)] stroke-1 text-muted-foreground",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function QuoteIcon({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      {...props}
    >
      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" />
      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" />
    </svg>
  )
}

const RULE_X: Variants = { hidden: { scaleX: 0 }, visible: { scaleX: 1 } }
const RULE_Y: Variants = { hidden: { scaleY: 0 }, visible: { scaleY: 1 } }

/**
 * One hairline of the grid the cards sit on. It draws out from its own corner
 * once its card is in view, so the grid plots itself as the reader arrives.
 */
function Rule({
  axis,
  className,
  delay,
  visible,
}: {
  axis: "x" | "y"
  className: string
  delay: number
  visible: boolean
}) {
  const reduced = useReducedMotion()
  if (reduced) {
    return (
      <div aria-hidden="true" className={`pointer-events-none ${className}`} />
    )
  }
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={axis === "x" ? RULE_X : RULE_Y}
      style={axis === "x" ? { originX: 0 } : { originY: 0 }}
      transition={{ duration: 0.9, ease: easeOutExpo, delay }}
    />
  )
}

/** The plus where four hairlines meet. It arrives once they have drawn in. */
function Cross({ visible, delay }: { visible: boolean; delay: number }) {
  const reduced = useReducedMotion()
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-1 size-0"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: visible || reduced ? 1 : 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      <DecorIcon />
    </motion.span>
  )
}

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: readonly Testimonial[]
}) {
  if (!testimonials.length) return null

  return (
    <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-x-6 gap-y-12 px-4 sm:grid-cols-2 sm:pb-12 lg:grid-cols-3 lg:pb-24">
      {testimonials.map((testimonial, index) => (
        <TestimonialCard key={testimonial.name} index={index} testimonial={testimonial} />
      ))}
    </div>
  )
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial
  index: number
}) {
  const { quote, name, role, company, image, initials } = testimonial
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, viewportOnce)
  // Columns draw in turn, so each row plots itself left to right.
  const delay = (index % 3) * 0.08

  return (
    <figure
      ref={ref}
      className={cn(
        "group relative m-0 flex min-w-0 flex-col justify-between gap-8 px-6 pb-6 pt-8",
        "sm:translate-y-[calc(3rem*var(--tablet-index))] lg:translate-y-[calc(3rem*var(--desktop-index))]",
        "dark:bg-[radial-gradient(50%_80%_at_25%_0%,rgb(255_255_255/0.06),transparent)]",
      )}
      style={{
        "--tablet-index": index % 2,
        "--desktop-index": index % 3,
      } as CSSProperties}
    >
      <Rule axis="y" visible={inView} delay={delay} className="absolute -inset-y-4 -left-px w-px bg-border" />
      <Rule axis="y" visible={inView} delay={delay} className="absolute -inset-y-4 -right-px w-px bg-border" />
      <Rule axis="x" visible={inView} delay={delay} className="absolute -inset-x-4 -top-px h-px bg-border" />
      <Rule axis="x" visible={inView} delay={delay} className="absolute -inset-x-4 -bottom-px h-px bg-border" />
      <Cross visible={inView} delay={delay + 0.7} />

      <blockquote className="m-0 flex min-w-0 gap-3">
        <QuoteIcon className="size-5 shrink-0 stroke-1 text-muted-foreground" />
        <p className="m-0 min-w-0 flex-1 text-base font-normal leading-relaxed text-muted-foreground">
          {quote}
        </p>
      </blockquote>

      <figcaption className="flex items-center gap-3">
        <Avatar className="ring-2 ring-border ring-offset-2 ring-offset-background transition-shadow group-hover:ring-foreground/20 motion-reduce:transition-none">
          <AvatarImage alt={`${name}'s profile picture`} src={image} width={40} height={40} decoding="async" />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <cite className="block text-sm font-medium not-italic leading-snug text-foreground">{name}</cite>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {role && `${role}, `}<span className="text-foreground/80">{company}</span>
          </p>
        </div>
      </figcaption>
    </figure>
  )
}

export default TestimonialsSection
