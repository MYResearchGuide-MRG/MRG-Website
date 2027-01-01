import { useRef, useState } from "react"
import {
  motion, useInView, useReducedMotion,
  type MotionValue, type MotionStyle,
} from "motion/react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { MarqueeRow } from "@/components/ui/marquee-row"
import { useMarqueeSlot } from "@/components/ui/use-marquee-slot"
import { boardUrl, libraryHash } from "../projectboard/paths"
import styles from "./featured-papers.module.css"

// Titles follow the published PDFs, which can differ from the project briefs.
const papers = [
  {
    projectId: "microalgae-harvesting",
    cover: "c-1",
    title: "Harvesting of Microalgae via Flocculation and Sedimentation Method",
  },
  {
    projectId: "active-suspension-nonlinearities-b-4e8011bb",
    cover: "i-2b",
    title: "A Comparative Study of a Data-Driven Systematic Approach and an Ad-Hoc Approach to PID Tuning",
  },
  {
    projectId: "llm-inference-nondeterminism",
    cover: "a-5",
    title: "How Jailbreak Rewrites Move the Internal State of Chat Models, and What It Means for Activation Safety Monitors",
  },
  {
    projectId: "active-suspension-nonlinearities-a-5fe79ced",
    cover: "i-2a",
    title: "Identifying the Nonlinearities in an Active Suspension System",
  },
  {
    projectId: "llm-personality-emotion",
    cover: "a-2",
    title: "Large Language Models for Emotion Understanding",
  },
  {
    projectId: "financial-document-tampering",
    cover: "a-4",
    title: "Can Off-the-Shelf Tampering Detectors Find AI Edits in Bank Statements?",
  },
  {
    projectId: "cosmic-ray-muon-imaging",
    cover: "p-1",
    title: "Simulation Study of Exposure Time and Systematics for Cosmic-Ray Muography of Hidden Chambers",
  },
  {
    projectId: "cancer-immunotherapy",
    cover: "b-1",
    title: "Distinct Mechanisms with Convergent Effects in Acquired Resistance to PD-1 Blockade in Melanoma",
  },
  {
    projectId: "self-evolving-agents-physics",
    cover: "a-3",
    title: "Benchmarking Self-Evolving AI Agents for Automated Physics Discovery",
  },
  {
    projectId: "object-detector-occlusion",
    cover: "a-1",
    title: "Evaluating the Robustness of a Pretrained Object Detector under Controlled Object Occlusion",
  },
  {
    projectId: "space-of-trees",
    cover: "m-1",
    title: "The Shape of the Space of Trees",
  },
  {
    projectId: "tp53-sequences-transcripts",
    cover: "b-2",
    title: "Correlating TP53 Sequences to Transcripts in Cancers",
  },
  {
    projectId: "youth-wellbeing-digital-resilience",
    cover: "i-1",
    title: "Measuring Youth Well-Being & Digital Resilience: A Quantitative Psychometric & Life Satisfaction Analysis in Kuala Lumpur",
  },
]

const rows = [papers.slice(0, 7), papers.slice(7)]

function Paper({ paper, index, count, offset }: {
  paper: typeof papers[number]
  index: number
  count: number
  offset: MotionValue<number>
}) {
  const { position, centerOnFocus } = useMarqueeSlot(offset, index, count)
  return (
    <motion.a
      className={styles.slot}
      style={{ "--position": position } as MotionStyle}
      href={boardUrl(paper.projectId)}
      aria-label={`View project: ${paper.title}`}
      draggable={false}
      onFocus={centerOnFocus}
    >
      <span className={styles.paper}>
        <img src={`/papers/2026/${paper.cover}.webp`} width={640} height={829}
          alt="" loading="lazy" decoding="async" draggable={false} />
        <span className={styles.caption}>
          <span>{paper.title}</span>
          <span className={styles.read}>View project <ArrowUpRight size={14} aria-hidden /></span>
        </span>
      </span>
    </motion.a>
  )
}

export function FeaturedPapers() {
  const gallery = useRef<HTMLDivElement>(null)
  const visible = useInView(gallery)
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const running = visible && !reduced && !hovered && !focused

  return (
    <section id="projects" aria-labelledby="featured-papers-heading" className="section-y scroll-mt-24">
      <div className="content-container">
        <h2 id="featured-papers-heading" className="display-lg text-balance">Research Projects from Cohort 01</h2>
        <p className="mt-3 text-pretty leading-[1.65] text-muted-foreground">
          Explore the research projects our first cohort completed.
        </p>
        <div
          ref={gallery}
          className={styles.gallery}
          onPointerEnter={event => setHovered(event.pointerType === "mouse")}
          onPointerLeave={() => setHovered(false)}
          onFocus={event => setFocused(event.target.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
        >
          {rows.map((items, index) => (
            <MarqueeRow key={index} className={styles.row} reverse={index === 1} running={running}>
              {offset => items.map((paper, i) => (
                <Paper key={paper.projectId} paper={paper} index={i} count={items.length} offset={offset} />
              ))}
            </MarqueeRow>
          ))}
        </div>
        <div className="mt-6 flex justify-center sm:mt-8">
          <a className="link-dim inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white" href={libraryHash}>
            View all projects
            <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  )
}
