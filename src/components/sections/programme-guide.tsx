import { useEffect, useState } from "react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { contactMailto, siteConfig } from "@/lib/site"
import action from "@/components/ui/action-motion.module.css"
import { programmeGuides } from "./programme-guide-content"
import styles from "./programme-guide.module.css"

type Audience = keyof typeof programmeGuides
const contentsTitle = "Table of contents"

// Rising wave from MYResearchGuide's About page, mirrored on the right.
function ResearchWaves() {
  return (
    <svg className={styles.waves} viewBox="0 0 1200 360" preserveAspectRatio="none" aria-hidden>
      <defs>
        <g id="guide-wave" fill="none" stroke="currentColor" strokeLinecap="round">
          {Array.from({ length: 36 }, (_, i) => {
            const t = i / 35
            return (
              <path key={i}
                d={`M-10 ${110 + 230*t} C150 ${350 - 85*t} 146 ${10 + 205*t} 472 ${44 + 142*t}`}
                strokeWidth={i % 7 ? 1.5 : 2.2} strokeDasharray="0.1 7"
                strokeDashoffset={i * .55} opacity={.28 + t * .63} />
            )
          })}
        </g>
      </defs>
      <use href="#guide-wave" />
      <use href="#guide-wave" transform="translate(1200 360) rotate(180)" />
    </svg>
  )
}

function GuideIndex({ audience }: { audience: Audience }) {
  const { sections } = programmeGuides[audience]
  const [current, setCurrent] = useState(sections[0].id)

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(`/${audience}/${id}`)!)
    function update() {
      const line = Math.min(200, window.innerHeight / 3)
      const active = headings.findLastIndex(heading => heading.getBoundingClientRect().top <= line)
      setCurrent(sections[Math.max(0, active)].id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [audience, sections])

  return (
    <nav aria-label={contentsTitle} className={styles.index}>
      <span>{contentsTitle}</span>
      <div>
        {sections.map(({ id, title }) => (
          <a key={id} href={`#/${audience}/${id}`} aria-current={current === id ? "location" : undefined}>
            {title}
          </a>
        ))}
      </div>
      <label>
        <select
          aria-label={contentsTitle}
          value=""
          onChange={event => { window.location.hash = event.target.value }}
        >
          <option value="" disabled>{contentsTitle}</option>
          {sections.map(({ id, title }) => (
            <option key={id} value={`#/${audience}/${id}`}>{title}</option>
          ))}
        </select>
        <ChevronDown size={16} aria-hidden />
      </label>
    </nav>
  )
}

function ApplicationLink({ audience }: { audience: Audience }) {
  const student = audience === "students"
  return (
    <a
      href={student ? siteConfig.mailingListUrl : siteConfig.mentorApplicationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={action.glassButton}
    >
      {student ? "Get application updates" : "Apply as a mentor"}
      {student && <ArrowUpRight size={15} aria-hidden />}
    </a>
  )
}

export function ProgrammeGuide({ audience }: { audience: Audience }) {
  const student = audience === "students"
  const { headline, intro, opening, sections } = programmeGuides[audience]
  return (
    <div className={`content-container ${styles.guide}`}>
      <header className={styles.hero}>
        <ResearchWaves />
        <h1>{headline}</h1>
        <p className={styles.intro}>{intro}</p>
      </header>
      <div className={styles.layout}>
        <GuideIndex audience={audience} />
        <article className={styles.article}>
          <div className={styles.opening}>{opening}</div>
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={`/${audience}/${id}`}>
              <h2 id={`/${audience}/${id}`} tabIndex={-1}>{title}</h2>
              {id === "applying" && (
                <p>Applications · {student ? "1 March – 4 April" : "1 January – 20 February"} 2027</p>
              )}
              {content}
              {id === "applying" && <ApplicationLink audience={audience} />}
            </section>
          ))}
          <a className="link-dim inline-flex items-center gap-2" href={contactMailto}>
            Contact the MYSSP team <ArrowUpRight size={15} aria-hidden />
          </a>
        </article>
      </div>
    </div>
  )
}
