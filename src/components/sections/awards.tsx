import { useId, useLayoutEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronDown, Crown, Presentation, Users, type LucideIcon } from "lucide-react"
import { getDemoDayEdition } from "@/data/demo-day"
import type { PartnerAward, ProjectAward } from "@/data/awards-2026"
import { useDemoDayYear } from "@/lib/demo-day"
import { useBackend } from "../admin/backend"
import { boardUrl } from "../projectboard/paths"
import { PublishedCover } from "../projectboard/PublishedCover"
import { AwardBadges } from "../projectboard/AwardBadges"
import { DemoDayHeading } from "./demo-day-heading"
import styles from "./awards.module.css"

const names = new Intl.ListFormat("en-GB", { style: "long", type: "conjunction" })
const awardIcons: Record<string, LucideIcon> = {
  "Grand Champion": Crown,
  "Best Collaboration": Users,
  "Best Presentation": Presentation,
}

function WinnerCard({ award, champion = false }: {
  award: ProjectAward | PartnerAward
  champion?: boolean
}) {
  const { team } = award
  const [detailsOpen, setDetailsOpen] = useState(false)
  const detailsId = useId()
  const backend = useBackend()
  const cover = backend.visibility[team.projectId] ? backend.summaries[team.projectId] : undefined
  const titleId = `award-${"partner" in award ? "special" : "main"}-${team.code}`
  const AwardIcon = awardIcons[award.title]

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <div className={styles.cover}>
        {cover?.hasCover && (
          <PublishedCover id={team.projectId} version={cover.version} alt={cover.coverAlt || ""}
            priority={champion ? "high" : "lazy"} />
        )}
        <AwardBadges awards={[{
          category: champion ? "grand" : "partner" in award ? "special" : "main",
          name: award.title,
        }]} />
      </div>
      <div className={styles.caption}>
        <div className={styles.identitySlot}>
          <div className={styles.identity} data-award-row="identity">
            <h3 id={titleId} className={styles.projectTitle}>{team.project}</h3>
            <p className={styles.winners}>{names.format(team.members)}</p>
          </div>
        </div>
        <div className={styles.creditSlot}>
          <div className={styles.credit} data-award-row="credit">
            <p className={champion ? styles.champion : undefined}>
              {AwardIcon && <AwardIcon size={16} strokeWidth={1.5} aria-hidden />}
              {award.title}
            </p>
            {"partner" in award && (
              <span className={styles.logo}><img src={award.logo} alt={award.partner} loading="lazy" /></span>
            )}
          </div>
        </div>
        <div className={styles.actions}>
          <button type="button" aria-expanded={detailsOpen} aria-controls={detailsId}
            onClick={() => setDetailsOpen(open => !open)}>
            Award details <ChevronDown size={14} aria-hidden />
          </button>
          <a href={boardUrl(team.projectId)} aria-label={`View project by Team ${team.code}: ${team.project}`}>
            View project <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <div className={styles.reveal} id={detailsId} data-open={detailsOpen}
          inert={!detailsOpen} aria-hidden={!detailsOpen}>
          <div className={styles.clip}>
            <div className={styles.details}>
              <p className={styles.team}>Team {team.code}</p>
              <p>{award.citation}</p>
              <ul>{award.prizes.map(prize => <li key={prize}>{prize}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Awards() {
  const year = useDemoDayYear()
  const awards = getDemoDayEdition(year)?.awards
  const container = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = container.current
    if (!element || !awards) return
    const rows = ["identity", "credit"].map(name => ({
      property: `--award-${name}-height`,
      elements: [...element.querySelectorAll<HTMLElement>(`[data-award-row="${name}"]`)],
    }))
    const alignCards = () => {
      const heights = rows.map(row => Math.ceil(Math.max(0, ...row.elements.map(item => item.getBoundingClientRect().height))))
      rows.forEach((row, index) => element.style.setProperty(row.property, `${heights[index]}px`))
    }
    // Measure the natural content, not the sized slots, so cards can shrink again
    // on wider screens. Expanded award details stay independent of these rows.
    alignCards()
    const observer = new ResizeObserver(alignCards)
    rows.forEach(row => row.elements.forEach(item => observer.observe(item)))
    return () => {
      observer.disconnect()
      rows.forEach(row => element.style.removeProperty(row.property))
    }
  }, [awards])

  return (
    <section className={styles.page} aria-labelledby="awards-heading">
      <div className={styles.container} ref={container}>
        <div className={styles.intro}>
          <DemoDayHeading section="awards" year={year} description={awards?.date} />
          {awards && <p className={styles.summary}>{awards.summary}</p>}
        </div>
        {awards ? (
          <>
            <section className={styles.awardGroup} aria-labelledby="main-awards-heading">
              <h2 id="main-awards-heading">Main awards</h2>
              <div className={styles.grid}>
                <WinnerCard award={awards.champion} champion />
                {awards.main.map(award => <WinnerCard key={award.title} award={award} />)}
              </div>
            </section>
            <section className={styles.awardGroup} aria-labelledby="special-heading">
              <h2 id="special-heading">Special awards</h2>
              <div className={styles.grid}>
                {awards.special.map(award => <WinnerCard key={award.title} award={award} />)}
              </div>
            </section>
          </>
        ) : <p className={styles.empty}>Awards for MYSSP {year} have not been published.</p>}
      </div>
    </section>
  )
}
