import { useRef } from "react"
import { motion, useReducedMotion, useScroll } from "motion/react"
import { CalendarClock, FilePenLine, Flag, MailOpen, Microscope, Trophy } from "lucide-react"

import { timeline } from "@/data/competition-data"
import styles from "./timeline.module.css"

const icons = {
  apply: FilePenLine,
  deadline: CalendarClock,
  mail: MailOpen,
  flag: Flag,
  research: Microscope,
  award: Trophy,
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", timeZone: "Asia/Kuala_Lumpur",
})

function DateLabel({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
}

export function TimelineSection() {
  const listRef = useRef<HTMLOListElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 65%"],
  })
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kuala_Lumpur" })
  const current = timeline.find(event => {
    if ("openUntil" in event) return today >= event.start && today < event.openUntil
    return today >= event.start && today <= ("end" in event ? event.end : event.start)
  })
  const next = current ? undefined : timeline.find(event => event.start > today)

  return (
    <section id="timeline" className="section-y" aria-labelledby="timeline-heading">
      <div className={`content-container ${styles.layout}`}>
        <h2 className={`display-lg ${styles.intro}`} id="timeline-heading">
          Programme timeline
          <span>{timeline[0].start.slice(0, 4)} cohort</span>
        </h2>

        <div className={styles.rail}>
          <motion.div
            aria-hidden
            className={styles.progress}
            style={{ scaleY: reduced ? 1 : scrollYProgress }}
          />
          <ol ref={listRef}>
            {timeline.map(event => {
              const Icon = icons[event.icon]
              const active = event === current
              const status = active
                ? "openUntil" in event ? "Open now" : "end" in event ? "In progress" : "Today"
                : event === next ? "Up next" : null
              return (
                <li
                  key={event.start}
                  id={`milestone-${event.start}`}
                  aria-current={active ? "date" : undefined}
                  data-next={event === next || undefined}
                  tabIndex={-1}
                >
                  <motion.span
                    aria-hidden
                    className={styles.marker}
                    initial={reduced ? false : { scale: 0.65, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35 }}
                  >
                    <Icon size={17} strokeWidth={1.7} />
                  </motion.span>
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <div className={styles.date}>
                      <DateLabel date={event.start} />
                      {"end" in event && <> – <DateLabel date={event.end} /></>}
                      {status && <span>{status}</span>}
                    </div>
                    <h3>{event.title}</h3>
                    {"description" in event && <p>{event.description}</p>}
                  </motion.div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
