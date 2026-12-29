import { useRef } from "react"
import { LockKeyhole } from "lucide-react"
import action from "@/components/ui/action-motion.module.css"
import { ProgrammeMark } from "./programme-mark"
import { siteConfig } from "@/lib/site"
import styles from "./hero.module.css"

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
            Malaysia’s first 10-week STEM research programme by{" "}
            <a
              href={siteConfig.mainSiteUrl}
              className="link-wipe"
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
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply as a mentor
            </a>
            <button
              type="button"
              disabled
              title="Mentee applications open on 1 March 2027"
            >
              Apply as a mentee
              <LockKeyhole size={13} aria-hidden />
            </button>
          </div>
        </div>
        <ProgrammeMark stage={hero} />
      </div>
    </section>
  )
}
