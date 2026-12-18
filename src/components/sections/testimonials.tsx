/*
 * Stack placement and throw interaction adapted from Kokonut UI's Throw Deck,
 * using Motion springs in place of its manual physics solver:
 * https://github.com/kokonut-labs/kokonutui/blob/ade00ed01fb4e952d55b26e24762d9a2ec7e892c/components/kokonutui/card-stack.tsx
 * MIT License · Copyright (c) 2025 kokonutUI
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { AnimatePresence, motion, useInView } from "motion/react"
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react"
import styles from "./testimonials.module.css"

// Exact excerpts from the 2026 Cohort 01 feedback form, responses 12, 10,
// 11, 21, 19 and 23. Keep the private source CSV and contact details out of Git.
const testimonials = [
  {
    name: "Junyi Chai",
    quote:
      "Before MYSSP, I never thought I would be able to complete a full research project at my age, especially within eight weeks. This experience has definitely given me the confidence to explore my own research ideas.",
  },
  {
    name: "Stephanie Teh En Yue",
    quote:
      "We truly could not have achieved what we did without her patience and guidance.",
  },
  {
    name: "Hong Li Thon",
    quote:
      "I was quite surprised at just how much we achieved in a mere eight weeks.",
  },
  {
    name: "Muhammad Nazhan bin Zailani",
    quote:
      "The most meaningful part was working with a supportive mentor and teammates, which made it much easier to learn something unfamiliar. It showed me I can grow in an area I wasn't sure about.",
  },
  {
    name: "Hasif Hammani bin Mohd Alizam",
    quote:
      "MYSSP gave me a chance to do real research before university, and I am grateful for it.",
  },
  {
    name: "Zahra Adam",
    quote:
      "Everything was so well organised and the committee showed up anytime someone needed help, always ready with a helping hand.",
  },
]

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)")
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

export function Testimonials() {
  const reduced = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true
  )
  const [shiny] = useState(() => Math.random() < 0.01)
  const cards = shiny
    ? [
        {
          name: "Dun Li Chan",
          quote:
            "MYSSP is the greatest thing to happen to young Malaysian scientists. The mentors? World-class. The research? Unreal. This programme is building the next generation of legends. Nothing else comes close.",
        },
        ...testimonials,
      ]
    : testimonials
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const stageRef = useRef<HTMLDivElement>(null)
  const inView = useInView(stageRef, { amount: 0.5 })
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const autoThrow =
    inView && !reduced && !hovered && !focused && !dragging && !paused

  useEffect(() => {
    if (!autoThrow) return
    const timer = window.setInterval(() => {
      if (document.hidden) return
      setDirection(-1)
      setActive((index) => (index + 1) % cards.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [autoThrow, active, cards.length])

  function select(index: number, throwDirection = index >= active ? 1 : -1) {
    setDirection(throwDirection)
    setActive((index + cards.length) % cards.length)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault()
        select(active - 1)
        break
      case "ArrowRight":
        event.preventDefault()
        select(active + 1)
        break
      case "Home":
        event.preventDefault()
        select(0)
        break
      case "End":
        event.preventDefault()
        select(cards.length - 1)
        break
    }
  }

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

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className={styles.section}
    >
      <div className="content-container">
        <h2 id="testimonials-heading">From the first cohort.</h2>
        <div
          ref={stageRef}
          className={styles.stage}
          onPointerEnter={(event) => {
            if (event.pointerType !== "touch") setHovered(true)
          }}
          onPointerLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setFocused(false)
          }}
        >
          <div
            id="testimonial-track"
            className={styles.viewport}
            tabIndex={0}
            role="group"
            aria-label="Testimonials"
            onKeyDown={onKeyDown}
          >
            <AnimatePresence
              initial={false}
              custom={direction}
              mode="popLayout"
            >
              {[0, 1, 2].map((depth) => {
                const index = (active + depth) % cards.length
                const { name, quote } = cards[index]
                const pose = {
                  x: depth === 0 ? 0 : depth === 1 ? -24 : 24,
                  y: depth * 18,
                  rotate: depth === 0 ? 0 : depth === 1 ? -7 : 7,
                  scale: 1 - depth * 0.035,
                  opacity: 1,
                }
                return (
                  <motion.div
                    key={name}
                    className={styles.slide}
                    style={{ zIndex: 3 - depth }}
                    initial={
                      reduced
                        ? false
                        : {
                            ...pose,
                            x: depth === 0 ? -direction * 380 : pose.x,
                            opacity: 0,
                          }
                    }
                    animate={
                      reduced
                        ? {
                            x: 0,
                            y: depth * 8,
                            rotate: 0,
                            scale: 1 - depth * 0.035,
                            opacity: 1,
                          }
                        : pose
                    }
                    variants={{
                      exit: (way: number) =>
                        reduced
                          ? { opacity: 0 }
                          : {
                              x: depth === 0 ? way * 440 : pose.x,
                              y: -40,
                              rotate: way * 18,
                              opacity: 0,
                            },
                    }}
                    exit="exit"
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 240, damping: 26 }
                    }
                    drag={depth === 0 ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={reduced ? 0 : 0.7}
                    dragMomentum={false}
                    onDragStart={() => setDragging(true)}
                    onDragEnd={(_, info) => {
                      setDragging(false)
                      if (
                        info.offset.x < -70 ||
                        (info.offset.x < -16 && info.velocity.x < -500)
                      )
                        select(active + 1, -1)
                      else if (
                        info.offset.x > 70 ||
                        (info.offset.x > 16 && info.velocity.x > 500)
                      )
                        select(active - 1, 1)
                    }}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${index + 1} of ${cards.length}`}
                    aria-hidden={active !== index}
                    inert={active !== index}
                    onPointerMove={move}
                    onPointerLeave={(event) => {
                      event.currentTarget.style.removeProperty("--rx")
                      event.currentTarget.style.removeProperty("--ry")
                    }}
                  >
                    <figure
                      className={styles.card}
                      data-shiny={shiny && index === 0 ? "true" : undefined}
                    >
                      <blockquote>
                        <p>“{quote}”</p>
                      </blockquote>
                      <figcaption>
                        {shiny && index === 0 && (
                          <img
                            src="/dun-li-chan.jpg"
                            alt=""
                            width={48}
                            height={48}
                            draggable={false}
                          />
                        )}
                        <div>
                          <span className={styles.name}>{name}</span>
                          <span className={styles.cohort}>
                            {shiny && index === 0
                              ? "Founder, MYResearchGuide"
                              : "MYSSP 2026 · Cohort 01"}
                          </span>
                        </div>
                      </figcaption>
                    </figure>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
          <div className={styles.controls}>
            <span aria-live={autoThrow ? "off" : "polite"} aria-atomic="true">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(cards.length).padStart(2, "0")}
            </span>
            <div>
              {!reduced && (
                <button
                  type="button"
                  aria-label={
                    paused
                      ? "Resume automatic testimonials"
                      : "Pause automatic testimonials"
                  }
                  aria-controls="testimonial-track"
                  onClick={() => setPaused(!paused)}
                >
                  {paused ? (
                    <Play size={18} aria-hidden="true" />
                  ) : (
                    <Pause size={18} aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                aria-label="Previous testimonials"
                aria-controls="testimonial-track"
                onClick={() => select(active - 1)}
              >
                <ArrowLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                aria-controls="testimonial-track"
                onClick={() => select(active + 1)}
              >
                <ArrowRight size={22} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
