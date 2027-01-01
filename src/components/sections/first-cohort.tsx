import { useEffect, useRef, useState, type CSSProperties } from "react"
import { ChevronLeft, ChevronRight, Globe, GraduationCap } from "lucide-react"
import { useInView } from "motion/react"

import { LinkedinIcon } from "@/components/layout/social-icons"
import finalists from "@/assets/finalists-2026.webp"
import { firstCohortMentors as profiles } from "@/data/first-cohort-mentors"
import { SELECTED, selectedCount } from "@/data/selected"
import { applicantAgeRange, peakAgeBin, wrappedAge } from "@/data/wrapped-stats"
import { Applications, MentorMap, Students, Teams } from "./impact-visuals"
import styles from "./first-cohort.module.css"

const teams = new Map<string, number>()
for (const { code } of SELECTED) teams.set(code, (teams.get(code) ?? 0) + 1)
const fields = new Set(profiles.map(({ project }) => project.track))

function ApplicantAges() {
  return (
    <span className={styles.ages}>
      {wrappedAge.map(({ age, count }) => (
        <span key={age} data-peak={age === peakAgeBin.age}>
          <span style={{ height: `${100 * count / peakAgeBin.count}%` }} />
          {age}
        </span>
      ))}
    </span>
  )
}

function PaperCovers() {
  return (
    <span className={styles.covers}>
      {[...teams.keys()].map((code, index) => {
        const offset = index - (teams.size - 1) / 2
        return (
          <img key={code} src={`/papers/2026/${code.toLowerCase()}.webp`} alt=""
            width="640" height="829" loading="lazy"
            style={{ "--offset": offset, zIndex: teams.size - Math.abs(offset) } as CSSProperties} />
        )
      })}
    </span>
  )
}

function FeaturedLogos() {
  return (
    <>
      <img src="/affiliations/cambridge.svg" alt="University of Cambridge" loading="lazy" />
      <img src="/affiliations/nus.svg" alt="National University of Singapore" loading="lazy" />
      <img src="/affiliations/warwick.svg" alt="University of Warwick" loading="lazy" />
    </>
  )
}

const stats = [
  {
    label: "Applications", value: 300, suffix: "+",
    detail: `Ages ${applicantAgeRange} in 2026`, context: `Peak at ${peakAgeBin.age} in 2026`,
    visual: (
      <span className={styles.swapVisual}>
        <Applications />
        <ApplicantAges />
      </span>
    ),
  },
  {
    label: "Students selected", value: selectedCount,
    detail: "Teams of up to 3", context: "2026 finalists",
    visual: (
      <span className={styles.swapVisual}>
        <Students />
        <img className={styles.finalists} src={finalists} alt="" width="768" height="288" />
      </span>
    ),
  },
  {
    label: "Research projects", value: teams.size,
    detail: `Across ${fields.size} fields`, context: "2026 research papers",
    visual: (
      <span className={styles.swapVisual}>
        <Teams sizes={[...teams.values()]} />
        <PaperCovers />
      </span>
    ),
  },
  {
    label: "Mentors", value: profiles.length,
    detail: "Across 3 continents", context: "Mentor affiliations",
    visual: (
      <span className={styles.swapVisual}>
        <MentorMap />
        <span className={styles.featured}><FeaturedLogos /></span>
      </span>
    ),
  },
]

export function CohortImpact() {
  const group = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<string | null>(null)
  const visible = useInView(group, { once: true, amount: 0.2 })

  return (
    <section id="impact" className="section-y" aria-labelledby="impact-title">
      <div className="content-container">
        <h2 id="impact-title" className="display-lg">Our impact</h2>
        <p className={styles.intro}>
          In 2026, our first cohort brought together Malaysian students and researchers from around
          the world to work on STEM research projects.
        </p>
        <div ref={group} className={styles.stats} data-visible={visible}>
          {stats.map(({ label, value, suffix, detail, context, visual }) => (
            <button
              key={label}
              type="button"
              className={styles.stat}
              aria-pressed={active === label}
              onClick={() => setActive(active === label ? null : label)}
              onBlur={() => setActive(null)}
            >
              <span className={styles.figure}>
                {value}{suffix && <span className={styles.plus}>{suffix}</span>}
              </span>
              <span className={styles.label}>{label}</span>
              <span className={styles.detail}>
                <span>{detail}</span>
                <span>{context}</span>
              </span>
              <span className={styles.visual} aria-hidden>{visual}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function MentorLinks({ profile }: { profile: typeof profiles[number] }) {
  const { project, linkedin, x, scholar } = profile
  const url = project.mentorUrl
  const isLinkedin = url?.includes("linkedin.com/")
  const links = [
    { href: isLinkedin ? undefined : url, label: "Profile", icon: <Globe /> },
    { href: isLinkedin ? url : linkedin, label: "LinkedIn", icon: <LinkedinIcon /> },
    { href: x, label: "X", icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M18.9 2H22l-7.2 8.2L23.2 22h-6.6l-5.2-7.1L5.2 22H2l7.9-9L1.8 2h6.7l4.7 6.4L18.9 2Zm-1.1 18h1.8L7.5 3.9h-2z" />
      </svg>
    ) },
    { href: scholar, label: "Google Scholar", icon: <GraduationCap /> },
  ]

  return (
    <div className={styles.links}>
      {links.map(({ href, label, icon }) => href && (
        <a key={href} href={href} title={label} aria-label={`${project.mentor} · ${label}`}
          target="_blank" rel="noopener noreferrer">
          {icon}
        </a>
      ))}
    </div>
  )
}

export function MentorGallery() {
  const strip = useRef<HTMLUListElement>(null)
  const target = useRef<number | null>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const list = strip.current
    if (!list) return
    function sync() {
      if (!list) return
      setAtStart(list.scrollLeft <= 1)
      setAtEnd(list.scrollLeft >= list.scrollWidth - list.clientWidth - 1)
      if (target.current !== null && Math.abs(list.scrollLeft - target.current) <= 1) {
        target.current = null
      }
    }
    const observer = new ResizeObserver(() => {
      target.current = null
      sync()
    })
    observer.observe(list)
    list.addEventListener("scroll", sync)
    return () => {
      observer.disconnect()
      list.removeEventListener("scroll", sync)
    }
  }, [])

  function move(direction: -1 | 1) {
    const list = strip.current
    if (!list?.firstElementChild) return
    const width = list.firstElementChild.getBoundingClientRect().width
    // Count rapid presses from the intended position while a smooth scroll is in flight.
    const current = Math.round((target.current ?? list.scrollLeft) / width)
    target.current = Math.max(0, Math.min((current + direction) * width, list.scrollWidth - list.clientWidth))
    list.scrollTo({ left: target.current })
  }

  function releaseTarget() {
    target.current = null
  }

  return (
    <section id="mentor-gallery" className="section-y" aria-labelledby="gallery-title">
      <div className="content-container">
        <h2 id="gallery-title" className="display-lg">Past mentors</h2>
        <p className={styles.intro}>
          Researchers from leading universities and frontier labs mentored our first cohort
          on projects ranging from pure mathematics to particle physics &amp; more.
        </p>
        <div className={styles.carousel}>
          <div className={styles.controls}>
            <button type="button" aria-label="Previous mentor" disabled={atStart}
              aria-controls="past-mentors" onClick={() => move(-1)}>
              <ChevronLeft size={19} aria-hidden />
            </button>
            <button type="button" aria-label="Next mentor" disabled={atEnd}
              aria-controls="past-mentors" onClick={() => move(1)}>
              <ChevronRight size={19} aria-hidden />
            </button>
          </div>
          <ul ref={strip} id="past-mentors" className={styles.mentors} aria-label="2026 mentors"
            onPointerDown={releaseTarget} onWheel={releaseTarget} onKeyDown={releaseTarget} onFocus={releaseTarget}>
            {profiles.map(profile => {
              const { project, name, institution, affiliation } = profile
              return (
                <li key={project.id}>
                  <div className={styles.profile}>
                    <div className={styles.portrait}>
                      <div className={styles.avatar}>
                        <img src={project.photo} alt="" loading="lazy" decoding="async" width="200" height="200" />
                      </div>
                      {institution?.badge && (
                        <img
                          className={styles.badge}
                          src={`/affiliations/badges/${institution.badge}.png`}
                          alt=""
                          loading="lazy"
                          width="44"
                          height="44"
                        />
                      )}
                    </div>
                    <span>{name ?? project.mentor}</span>
                  </div>
                  <p className={styles.affiliation}>
                    {institution ? <a href={institution.url} target="_blank" rel="noopener noreferrer">{institution.name}</a> : affiliation}
                    {profile.previous && ` · ${profile.previous}`}
                  </p>
                  <MentorLinks profile={profile} />
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
