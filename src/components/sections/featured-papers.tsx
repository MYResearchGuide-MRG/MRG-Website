import { useRef, useState, type CSSProperties } from "react"
import { useInView } from "motion/react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import action from "@/components/ui/action-motion.module.css"
import { boardUrl, libraryHash } from "../projectboard/paths"
import styles from "./featured-papers.module.css"

// Titles follow the published PDFs, which can differ from the project briefs.
// From the front of the curve to the back. Coordinates are percentages.
const papers = [
  {
    projectId: "microalgae-harvesting",
    cover: "c-1",
    title: "Harvesting of Microalgae via Flocculation and Sedimentation Method",
    x: 82.5, y: 75,
  },
  {
    projectId: "active-suspension-nonlinearities-b-4e8011bb",
    cover: "i-2b",
    title: "A Comparative Study of a Data-Driven Systematic Approach and an Ad-Hoc Approach to PID Tuning",
    x: 75.2, y: 93,
  },
  {
    projectId: "llm-inference-nondeterminism",
    cover: "a-5",
    title: "How Jailbreak Rewrites Move the Internal State of Chat Models, and What It Means for Activation Safety Monitors",
    x: 66.6, y: 100,
  },
  {
    projectId: "active-suspension-nonlinearities-a-5fe79ced",
    cover: "i-2a",
    title: "Identifying the Nonlinearities in an Active Suspension System",
    x: 57.2, y: 97,
  },
  {
    projectId: "llm-personality-emotion",
    cover: "a-2",
    title: "Large Language Models for Emotion Understanding",
    x: 48.3, y: 85,
  },
  {
    projectId: "financial-document-tampering",
    cover: "a-4",
    title: "Can Off-the-Shelf Tampering Detectors Find AI Edits in Bank Statements?",
    x: 40, y: 70,
  },
  {
    projectId: "cosmic-ray-muon-imaging",
    cover: "p-1",
    title: "Simulation Study of Exposure Time and Systematics for Cosmic-Ray Muography of Hidden Chambers",
    x: 32.5, y: 53,
  },
  {
    projectId: "cancer-immunotherapy",
    cover: "b-1",
    title: "Distinct Mechanisms with Convergent Effects in Acquired Resistance to PD-1 Blockade in Melanoma",
    x: 25.3, y: 37,
  },
  {
    projectId: "self-evolving-agents-physics",
    cover: "a-3",
    title: "Benchmarking Self-Evolving AI Agents for Automated Physics Discovery",
    x: 19, y: 23,
  },
  {
    projectId: "object-detector-occlusion",
    cover: "a-1",
    title: "Evaluating the Robustness of a Pretrained Object Detector under Controlled Object Occlusion",
    x: 13.4, y: 12,
  },
  {
    projectId: "space-of-trees",
    cover: "m-1",
    title: "The Shape of the Space of Trees",
    x: 8.3, y: 5,
  },
  {
    projectId: "tp53-sequences-transcripts",
    cover: "b-2",
    title: "Correlating TP53 Sequences to Transcripts in Cancers",
    x: 4, y: 2,
  },
  {
    projectId: "youth-wellbeing-digital-resilience",
    cover: "i-1",
    title: "Measuring Youth Well-Being & Digital Resilience: A Quantitative Psychometric & Life Satisfaction Analysis in Kuala Lumpur",
    x: 0, y: 4,
  },
]

function PaperStack() {
  const stack = useRef<HTMLDivElement>(null)
  const revealed = useInView(stack, { once: true, amount: 0.2 })
  const visible = useInView(stack)
  const [active, setActive] = useState(0)
  const selected = papers[active]

  function step(direction: number) {
    setActive(index => (index + direction + papers.length) % papers.length)
  }

  return (
    <div ref={stack} className={styles.stack} data-revealed={revealed} data-visible={visible}>
      <div className={styles.details}>
        <div className={styles.controls}>
          <a className={styles.read} href={boardUrl(selected.projectId)}>
            View project <ArrowUpRight size={14} aria-hidden />
          </a>
          <button type="button" aria-label="Previous paper" onClick={() => step(-1)}>
            <ArrowLeft size={16} />
          </button>
          <span>{String(active + 1).padStart(2, "0")} / {papers.length}</span>
          <button type="button" aria-label="Next paper" onClick={() => step(1)}>
            <ArrowRight size={16} />
          </button>
        </div>
        <h3 className={styles.selection} aria-live="polite" aria-atomic="true">
          <span key={selected.projectId}>{selected.title}</span>
        </h3>
      </div>
      <div className={styles.deck}>
        {papers.map(({ title, cover, projectId, x, y }, index) => (
          <div
            key={projectId}
            className={styles.paper}
            data-active={active === index}
            onPointerEnter={event => {
              if (event.pointerType !== "touch") setActive(index)
            }}
            onFocus={() => setActive(index)}
            style={{
              zIndex: papers.length - Math.abs(index - active),
              "--x": `${x}%`,
              "--y": y / 100,
              "--delay": `${(papers.length - index - 1) * 35}ms`,
              "--phase": `${index * -0.52}s`,
            } as CSSProperties}
          >
            <a className={styles.cover} href={boardUrl(projectId)} aria-label={`View project: ${title}`}>
              <img
                src={`/papers/2026/${cover}.webp`}
                alt=""
                width={640}
                height={829}
                loading="lazy"
                decoding="async"
              />
            </a>
            <span className={styles.mobileTitle}>{title}</span>
            <a className={styles.read} href={boardUrl(projectId)}>
              View project <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export function FeaturedPapers() {
  return (
    <section id="projects" aria-labelledby="featured-papers-heading" className="section-y scroll-mt-24">
      <div className="content-container">
        <div className={styles.heading}>
          <h2 id="featured-papers-heading" className="display-lg">Cohort 01 output</h2>
          <a className={action.glassButton} href={libraryHash}>
            Browse the Project Archive
            <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <PaperStack />
      </div>
    </section>
  )
}
