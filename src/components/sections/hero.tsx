import { useRef } from "react"
import { LockKeyhole } from "lucide-react"
import action from "@/components/ui/action-motion.module.css"
import { ProgrammeMark } from "./programme-mark"
import { siteConfig } from "@/lib/site"
import { applicationWindows } from "@/data/competition-data"
import styles from "./hero.module.css"

const shortDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", timeZone: "Asia/Kuala_Lumpur",
})

function ApplicationDates({ audience }: { audience: keyof typeof applicationWindows }) {
  const { start, end } = applicationWindows[audience]
  return (
    <span id={`${audience}-dates`} className="sr-only">
      <time dateTime={start}>{shortDate.format(new Date(start))}</time>
      {" – "}
      <time dateTime={end}>{shortDate.format(new Date(end))} {end.slice(0, 4)}</time>
    </span>
  )
}

export function Hero() {
  const hero = useRef<HTMLElement>(null)

  return (
    <section ref={hero} className={styles.hero} aria-labelledby="programme-title">
      <div className={styles.intro}>
        <div className={styles.identity}>
          <h1 id="programme-title">
            Malaysia Science<br />
            Scholar’s Programme<span className="sr-only"> (MYSSP)</span>
          </h1>
          <p className={styles.description}>
            Malaysia’s flagship STEM research programme by{" "}
            <a
              href={siteConfig.mainSiteUrl}
              className="link-dim"
              target="_blank"
              rel="noopener noreferrer"
            >
              MYResearchGuide
            </a>
            .
          </p>
          <div className={styles.applications}>
            <a
              className={action.glassButton}
              href={siteConfig.mentorApplicationUrl}
              aria-describedby="mentor-dates"
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply as a mentor
            </a>
            <button type="button" disabled aria-describedby="mentee-dates">
              Apply as a mentee
              <LockKeyhole size={13} aria-hidden />
            </button>
            <ApplicationDates audience="mentor" />
            <ApplicationDates audience="mentee" />
          </div>
        </div>
        <ProgrammeMark stage={hero} />
      </div>
      <a className={styles.scrollDown} href="#partners" aria-label="Scroll down to programme partners">
        <svg width="28" height="22" viewBox="0 0 28 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
          <path d="M3 3l11 7L25 3" />
          <path d="M3 12l11 7 11-7" />
        </svg>
      </a>
    </section>
  )
}
