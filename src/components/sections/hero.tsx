import { motion, useReducedMotion } from "motion/react"

import { ArrowUpRight } from "lucide-react"
import { CountdownPill } from "@/components/results-countdown"
import { DnaHelix } from "./backdrops/dna-helix"
import { easeOutExpo } from "@/components/motion/variants"
import { BookGlyph } from "@/components/icons/book-glyph"
import { siteConfig } from "@/lib/site"
import action from "@/components/ui/action-motion.module.css"
import { usePhase } from "@/lib/phase"
import { projectsRouteHash, resourcesRouteHash } from "@/lib/results"
import styles from "./hero.module.css"

export function Hero() {
  const reduced = useReducedMotion()
  const phase = usePhase()

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: easeOutExpo },
        }

  return (
    <section className={styles.hero}>
      <div className={styles.art}>
        <DnaHelix />
        <div className={styles.veil} aria-hidden />
      </div>

      <div className={styles.copy}>
        <div className={styles.column}>
          <motion.p className={styles.kicker} {...fade(0.15)}>
            Malaysia Science Scholar&rsquo;s Programme (MYSSP) 2026
          </motion.p>
          <motion.h1
            className={styles.headline}
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: easeOutExpo }}
          >
            Malaysia&rsquo;s first{" "}
            <span className={styles.mark}>science research</span> programme for
            pre-university students.
          </motion.h1>
          <motion.p className={styles.lede} {...fade(0.45)}>
            Welcome to the Malaysia Science Scholar&rsquo;s Programme (MYSSP).
            Created by{" "}
            <a
              href={siteConfig.mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-wipe"
            >
              MYResearchGuide
            </a>
            , MYSSP is an{" "}
            <strong>
              8-week free mentorship programme pairing students with experienced
              researchers
            </strong>{" "}
            under a selection of STEM-based projects.
          </motion.p>

          {/* The status line and lead button are the only parts of the page
              that change with the programme phase. Everything else is the same
              all year. */}
          <motion.div className={styles.actions} {...fade(0.6)}>
            <p className={styles.status}>
              <BookGlyph className="size-4 shrink-0" />
              {phase.note}
            </p>
            {phase.cta ? (
              <a
                href={phase.cta.href}
                className={`btn-light ${action.light}`}
                {...(phase.cta.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {phase.cta.label}
                <ArrowUpRight aria-hidden className="size-[17px] shrink-0" />
              </a>
            ) : (
              <CountdownPill className="border-white/20 bg-black/55 text-white" />
            )}
            <div className={styles.links}>
              <a href={projectsRouteHash} className={`btn-dark ${action.dark}`}>
                Projects
                <ArrowUpRight aria-hidden className="size-[17px] shrink-0" />
              </a>
              <a
                href={resourcesRouteHash}
                className={`btn-dark ${action.dark}`}
              >
                Infopack
                <ArrowUpRight aria-hidden className="size-[17px] shrink-0" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
