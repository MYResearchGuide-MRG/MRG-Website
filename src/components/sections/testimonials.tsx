import { useState, type PointerEvent } from "react"
import { useReducedMotion } from "motion/react"
import styles from "./testimonials.module.css"

// Exact excerpts from the 2026 Cohort 01 feedback form, responses 12, 10,
// 11, 21, 19 and 23. Keep the private source CSV and contact details out of Git.
const testimonials = [
  "Before MYSSP, I never thought I would be able to complete a full research project at my age, especially within eight weeks. This experience has definitely given me the confidence to explore my own research ideas.",
  "We truly could not have achieved what we did without her patience and guidance.",
  "I was quite surprised at just how much we achieved in a mere eight weeks.",
  "The most meaningful part was working with a supportive mentor and teammates, which made it much easier to learn something unfamiliar. It showed me I can grow in an area I wasn't sure about.",
  "MYSSP gave me a chance to do real research before university, and I am grateful for it.",
  "Everything was so well organised and the committee showed up anytime someone needed help, always ready with a helping hand.",
]

export function Testimonials() {
  const reduced = useReducedMotion()
  const [shiny] = useState(() => Math.random() < 0.01)

  function move(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty("--x", `${x * 100}%`)
    event.currentTarget.style.setProperty("--y", `${y * 100}%`)
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 5}deg`)
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 5}deg`)
  }

  function reset(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--rx")
    event.currentTarget.style.removeProperty("--ry")
  }

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className={styles.section}>
      <div className="content-container">
        <h2 id="testimonials-heading">From the first cohort.</h2>
        <div className={styles.grid}>
          {testimonials.map((quote, index) => (
            <figure
              key={quote}
              className={styles.card}
              data-shiny={shiny && index === 0 ? "true" : undefined}
              onPointerMove={move}
              onPointerLeave={reset}
            >
              <blockquote><p>“{quote}”</p></blockquote>
              <figcaption>MYSSP 2026 participant</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
