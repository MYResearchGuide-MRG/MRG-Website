import { useRef } from "react"
import { useInView } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { MaskedLines, RevealGroup, RevealItem } from "@/components/motion/reveal"
import { viewportOnce } from "@/components/motion/variants"
import action from "@/components/ui/action-motion.module.css"
import { awards2026 } from "@/data/awards-2026"
import { projects } from "@/data/competition-data"
import { awardsRouteHash, projectsRouteHash, resourcesRouteHash } from "@/lib/results"
import { boardUrl, libraryHash } from "../projectboard/paths"
import styles from "./featured-papers.module.css"

// First-page previews of the teams' publicly shared final reports.
const papers = [
  {
    award: awards2026.champion,
    mentorId: "microalgae-harvesting",
    field: "Chemistry",
    cover: "c-1",
    report: "https://drive.google.com/file/d/1emZbnpjXr_Oi9UA_Gu0E34pwdYKnNqZx/view",
  },
  {
    award: awards2026.main[1],
    mentorId: "space-of-trees",
    field: "Mathematics",
    cover: "m-1",
    report: "https://drive.google.com/file/d/1jLgqNABtwMC-VmQC2gPwuWn1m8nhhEM9/view",
  },
  {
    award: awards2026.special[0],
    mentorId: "active-suspension-nonlinearities",
    field: "Control engineering",
    title: "A Comparative Study of a Data-Driven Systematic Approach and an Ad-Hoc Approach to PID Tuning",
    cover: "i-2b",
    report: "https://drive.google.com/file/d/1snNl9Nt9Uxi1D-UBFFYdncyzJrF40_NS/view",
  },
  {
    award: awards2026.special[1],
    mentorId: "llm-personality-emotion",
    field: "AI & computing",
    title: "Large Language Models for Emotion Understanding",
    cover: "a-2",
    report: "https://drive.google.com/file/d/1CPmskBGtCWS-EPaOJ9pV4mCQC3gozSYV/view",
  },
]

export function FeaturedPapers() {
  const archiveRef = useRef<HTMLAnchorElement>(null)
  const archiveVisible = useInView(archiveRef, viewportOnce)

  return (
    <section id="projects" aria-labelledby="featured-papers-heading" className={`section-y ${styles.section}`}>
      <div className="content-container">
        <div className={styles.heading}>
          <div>
            <h2 id="featured-papers-heading" className="display-lg">
              <MaskedLines inView lines={["2026 projects"]} />
            </h2>
            <p>A selection of award-winning research from our first cohort.</p>
            <div className={styles.actions}>
              <a href={awardsRouteHash} className={`btn-light ${action.light}`}>
                See the awards <ArrowUpRight aria-hidden size={17} />
              </a>
              <a href={projectsRouteHash} className={`btn-dark ${action.dark}`}>
                Projects <ArrowUpRight aria-hidden size={17} />
              </a>
              <a href={resourcesRouteHash} className={`btn-dark ${action.dark}`}>
                Infopack <ArrowUpRight aria-hidden size={17} />
              </a>
            </div>
          </div>
          <a ref={archiveRef} className={styles.archive} href={libraryHash} data-visible={archiveVisible}>
            <span className="link-wipe">Browse the Project Archive</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <RevealGroup as="div" className={styles.papers}>
          {papers.map(({ award, mentorId, field, title = award.team.project, cover, report }) => (
            <RevealItem as="article" className={styles.paper} key={award.team.code}>
              <a className={styles.preview} href={report} target="_blank" rel="noopener noreferrer"
                aria-label={`Read Team ${award.team.code}'s research paper: ${title} (opens in a new tab)`}>
                <img src={`/papers/2026/${cover}.webp`} alt={`First page of ${title}`}
                  width={640} height={829} loading="lazy" decoding="async" />
                <span className={styles.read}>Read paper <ArrowUpRight size={16} aria-hidden="true" /></span>
              </a>
              <h3><a href={boardUrl(award.team.projectId)}>{title}</a></h3>
              <p className={styles.field}>{field}</p>
              <p className={styles.mentor}>Mentored by {projects.find(project => project.id === mentorId)?.mentor}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
