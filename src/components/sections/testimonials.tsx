import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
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

export function Testimonials() {
  const [shiny] = useState(() => Math.random() < 0.01)
  const cards = shiny
    ? [
        {
          name: "Dun Li Chan",
          quote:
            "The best programme for young Malaysians to get into science. Completely unbiased. I only founded it.",
        },
        ...testimonials,
      ]
    : testimonials
  const trackRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [active, setActive] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    function updateEdges() {
      if (!track) return
      let closest = Infinity
      let selected = 0
      Array.from(track.children).forEach((slide, index) => {
        if (!(slide instanceof HTMLElement)) return
        const distance =
          (slide.offsetLeft -
            track.scrollLeft -
            (track.clientWidth - slide.offsetWidth) / 2) /
          slide.offsetWidth
        slide.style.setProperty(
          "--distance",
          String(Math.max(-1, Math.min(1, distance)))
        )
        slide.style.setProperty(
          "--depth",
          String(Math.min(1, Math.abs(distance)))
        )
        if (Math.abs(distance) < closest) {
          closest = Math.abs(distance)
          selected = index
        }
      })
      setActive(selected)
      const start = track.scrollLeft <= 1
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1
      setEdges((previous) =>
        previous.start === start && previous.end === end
          ? previous
          : { start, end }
      )
    }

    const frame = requestAnimationFrame(updateEdges)
    const observer = new ResizeObserver(updateEdges)
    observer.observe(track)
    track.addEventListener("scroll", updateEdges, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      track.removeEventListener("scroll", updateEdges)
    }
  }, [])

  function navigate(direction: "previous" | "next" | "start" | "end") {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const track = trackRef.current
    if (!track) return
    const first = track.children.item(0)
    const second = track.children.item(1)
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement))
      return
    const step = second.offsetLeft - first.offsetLeft
    const left =
      direction === "start"
        ? 0
        : direction === "end"
          ? track.scrollWidth
          : track.scrollLeft + (direction === "next" ? step : -step)
    track.scrollTo({ left, behavior: reduced ? "instant" : "smooth" })
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault()
        navigate("previous")
        break
      case "ArrowRight":
        event.preventDefault()
        navigate("next")
        break
      case "Home":
        event.preventDefault()
        navigate("start")
        break
      case "End":
        event.preventDefault()
        navigate("end")
        break
    }
  }

  function move(event: PointerEvent<HTMLElement>) {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (reduced || event.pointerType === "touch") return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty("--x", `${x * 100}%`)
    event.currentTarget.style.setProperty("--y", `${y * 100}%`)
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 10}deg`)
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 10}deg`)
  }

  function reset(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty("--rx")
    event.currentTarget.style.removeProperty("--ry")
  }

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className={styles.section}
    >
      <div className="content-container">
        <div className={styles.header}>
          <h2 id="testimonials-heading">From the first cohort.</h2>
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous testimonials"
              aria-controls="testimonial-track"
              disabled={edges.start}
              onClick={() => navigate("previous")}
            >
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              aria-controls="testimonial-track"
              disabled={edges.end}
              onClick={() => navigate("next")}
            >
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          ref={trackRef}
          id="testimonial-track"
          className={styles.track}
          tabIndex={0}
          role="group"
          aria-label={
            shiny
              ? "Participant testimonials and founder Easter egg"
              : "Participant testimonials"
          }
          onKeyDown={onKeyDown}
        >
          {cards.map(({ name, quote }, index) => (
            <div
              key={name}
              className={styles.slide}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${cards.length}`}
              onPointerMove={move}
              onPointerLeave={reset}
              onPointerCancel={reset}
            >
              <figure
                className={styles.card}
                data-shiny={shiny && index === 0 ? "true" : undefined}
              >
                {shiny && index === 0 && (
                  <span className={styles.rare}>Shiny founder · 1 in 100</span>
                )}
                <blockquote>
                  <p>“{quote}”</p>
                </blockquote>
                <figcaption>
                  {shiny && index === 0 && (
                    <img src="/dun-li-chan.jpg" alt="" width={48} height={48} />
                  )}
                  <div>
                    <span className={styles.name}>{name}</span>
                    <span className={styles.cohort}>
                      {shiny && index === 0
                        ? "Founder’s self-review · Easter egg"
                        : "MYSSP 2026 · Cohort 01"}
                    </span>
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
        <div className={styles.pagination}>
          <span aria-live="polite" aria-atomic="true">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(cards.length).padStart(2, "0")}
          </span>
          <div className={styles.positions}>
            {cards.map(({ name }, index) => (
              <button
                key={name}
                type="button"
                aria-label={`Show ${name}’s card`}
                aria-current={active === index ? "true" : undefined}
                aria-controls="testimonial-track"
                onClick={() => {
                  const reduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                  const track = trackRef.current
                  const slide = track?.children.item(index)
                  if (track && slide instanceof HTMLElement) {
                    track.scrollTo({
                      left:
                        slide.offsetLeft -
                        (track.clientWidth - slide.offsetWidth) / 2,
                      behavior: reduced ? "instant" : "smooth",
                    })
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
