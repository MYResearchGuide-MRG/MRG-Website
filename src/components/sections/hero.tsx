import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react"

import { MaskedLines } from "@/components/motion/reveal"
import { CountdownPill } from "@/components/results-countdown"
import action from "@/components/ui/action-motion.module.css"
import { usePhase } from "@/lib/phase"
import { siteConfig } from "@/lib/site"
import { NeuronBackdrop } from "./backdrops/neuron-backdrop"
import styles from "./hero.module.css"

/** How far the page scrolls, as a share of the hero's height, before its
 * inset frame has opened to the page edge. */
const OPEN_BY = 0.16
const headline = ["Do real research", "before university."]

function ArrivalHeadline() {
  const title = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const letters = title.current!.querySelectorAll(":scope > span > span")
    const animations = Array.from(letters, (letter, index) =>
      letter.animate(
        [{ opacity: 0, filter: "blur(6px)" }, { opacity: 1, filter: "blur(0)" }],
        {
          delay: 70 + index * 9 + Math.random() * 420,
          duration: 340,
          easing: "ease-out",
          fill: "backwards",
        }
      )
    )
    return () => animations.forEach((animation) => animation.cancel())
  }, [])

  return (
    <span className={styles.headline} ref={title}>
      {headline.map((line) => (
        <span key={line} aria-hidden="true" className="block">
          {Array.from(line, (letter, index) => <span key={index}>{letter}</span>)}
        </span>
      ))}
      <span className="sr-only">{headline.join(" ")}</span>
    </span>
  )
}

/** How far the frame is still inset: 1 in its frame, 0 at the page edge. */
function frameClosure(progress: number, reduced: boolean) {
  return reduced ? 1 : Math.max(0, 1 - progress / OPEN_BY)
}

/**
 * Homepage hero: the research film from MYResearchGuide, with the site's
 * line network over it, in an inset scene. The headline says what the
 * programme offers; the header already carries the logo.
 *
 * As the page scrolls away, the frame opens to the page edge, the film draws
 * back and brightens, and the copy leaves ahead of it, so the scene hands off
 * to the content instead of ending at a hard edge. All of that is skipped
 * under reduced motion, which also holds the film on its poster.
 */
export function Hero() {
  const phase = usePhase()
  const forms = siteConfig.nextCohortForms
  const student = phase.id === "applications" ? siteConfig.applicationFormUrl : forms.student
  const mentor = forms.mentor
  const reduced = useReducedMotion() === true
  const [fromMrg] = useState(() => new URLSearchParams(location.search).get("from") === "mrg")
  const arriving = fromMrg && !reduced
  useEffect(() => {
    if (!fromMrg) return
    const url = new URL(location.href)
    url.searchParams.delete("from")
    history.replaceState(history.state, "", url)
  }, [fromMrg])
  const section = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const film = useRef<HTMLVideoElement>(null)
  const inView = useInView(panel)
  const [paused, setPaused] = useState(false)
  // The network answers a pointer, so it only mounts where there is one.
  const [finePointer, setFinePointer] = useState(false)

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end start"],
  })

  const applyFrame = useCallback(
    (progress: number) => {
      panel.current?.style.setProperty(
        "--closed",
        String(frameClosure(progress, reduced))
      )
    },
    [reduced]
  )
  useMotionValueEvent(scrollYProgress, "change", applyFrame)
  useEffect(() => {
    applyFrame(scrollYProgress.get())
  }, [applyFrame, scrollYProgress])

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)")
    const update = () => setFinePointer(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const video = film.current
    if (!video || reduced || paused || !inView) return
    const sync = () => {
      if (document.hidden) return video.pause()
      void video.play().catch((error: unknown) => {
        // Autoplay blocked: keep the poster and offer the play control.
        if (error instanceof DOMException && error.name === "NotAllowedError") {
          setPaused(true)
        }
      })
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    return () => {
      document.removeEventListener("visibilitychange", sync)
      video.pause()
    }
  }, [paused, reduced, inView])

  const scale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.14])
  const veil = useTransform(
    scrollYProgress,
    [0.15, 0.65],
    [1, reduced ? 1 : 0.45]
  )
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 110])
  const copyOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.75],
    [1, reduced ? 1 : 0]
  )

  return (
    <section ref={section} className={styles.hero}>
      <div ref={panel} className={`dark ${styles.panel}`}>
        <motion.div aria-hidden className={styles.film} style={{ scale }}>
          <video
            key={reduced ? "still" : "film"}
            ref={film}
            className={styles.video}
            src={reduced ? undefined : "/media/research-montage-dots-dense.mp4"}
            poster="/media/research-montage-dots-start.webp"
            muted
            loop
            playsInline
            preload="none"
          />
          {finePointer && !reduced && !paused && inView && (
            <div className={styles.network}>
              <NeuronBackdrop />
            </div>
          )}
          <motion.div className={styles.veil} style={{ opacity: veil }} />
        </motion.div>

        <motion.div
          className={styles.copy}
          data-arriving={arriving}
          style={{ y: copyY, opacity: copyOpacity }}
        >
          <h1 className="display-xl">
            <span className="sr-only">MYSSP: </span>
            {arriving ? <ArrivalHeadline /> : <MaskedLines className={styles.headline} lines={headline} />}
          </h1>
          <p className={styles.lede}>
            The Malaysia Science Scholar&rsquo;s Programme (MYSSP) pairs you
            with an experienced researcher for eight weeks on a STEM project.
            It&rsquo;s free, and no research experience is needed.
          </p>
          <div className={styles.actions}>
            {[
              { label: "Apply as a student", href: student, style: "btn-light", motion: action.light },
              { label: "Apply as a mentor", href: mentor, style: "btn-dark", motion: action.dark },
            ].map(({ label, href, style, motion }) => href ? (
              <a key={label} href={href} className={`${style} ${motion}`} target="_blank" rel="noopener noreferrer">
                {label} <ArrowUpRight aria-hidden size={17} />
              </a>
            ) : (
              <button key={label} type="button" disabled className={style}>{label}</button>
            ))}
          </div>
          {phase.id === "review" ? (
            <CountdownPill className="mt-5" />
          ) : (!student || !mentor) && (
            <p className={styles.note}>
              {student ? "Mentor applications" : mentor ? "Student applications" : "Applications"} are closed.{" "}
              <a href={siteConfig.mailingListUrl} target="_blank" rel="noopener noreferrer">Get updates</a>
            </p>
          )}
        </motion.div>

        <div className={styles.corner}>
          <a href="#about" className={styles.about}>
            <ArrowDown aria-hidden size={16} />
            About MYSSP
          </a>
          {!reduced && (
            <button
              type="button"
              className={styles.pause}
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play background" : "Pause background"}
            >
              {paused ? (
                <Play aria-hidden size={16} />
              ) : (
                <Pause aria-hidden size={16} />
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
