import { ArrowUpRight, Mail } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { ParticleFigure } from "./backdrops/particle-figure"
import { siteConfig } from "@/lib/site"
import styles from "./stay-connected.module.css"

export function StayConnected() {
  return (
    <section id="stay-connected" className="section-y scroll-mt-24" aria-labelledby="stay-connected-title">
      <div className="content-container">
        <Reveal className={styles.banner}>
          <ParticleFigure className={styles.figure} />
          <div className={styles.content}>
            <h2 id="stay-connected-title" className={styles.title}>
              Curious about the next cohort?
              <span>Stay in the loop.</span>
            </h2>
            <div className={styles.actions}>
              <a
                href={siteConfig.mailingListUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primary}
              >
                <Mail size={18} aria-hidden />
                Join the mailing list
                <ArrowUpRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
