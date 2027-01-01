import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Clock3, Layers, Link2, Microscope, Users } from "lucide-react"
import { DialogTitle } from "@/components/ui/dialog"
import { mentorPortrait } from "@/lib/mentor-portrait"
import { firstCohortMentors } from "@/data/first-cohort-mentors"
import type { CatalogueProject } from "./project-catalogue-model"
import styles from "./project-brief.module.css"

// Preserve existing paragraph breaks and the mentor's original sentences.
function paragraphs(text: string) {
  return text.split(/\n+/).flatMap(block => {
    if (block.length < 360 || !Intl.Segmenter) return [block]
    const result: string[] = []
    const sentences = new Intl.Segmenter("en", { granularity: "sentence" })
    let start = 0
    for (const { index, segment } of sentences.segment(block)) {
      const length = index - start
      if (length < 140 || block.length - index < 90) continue
      if (/\b(Dr|Prof|Mr|Mrs|Ms|e\.g|i\.e)\.\s*$/i.test(block.slice(start, index))) continue
      if (length + segment.length > 390 || /^(In this project|Students |You will )/.test(segment)) {
        result.push(block.slice(start, index))
        start = index
      }
    }
    return [...result, block.slice(start)]
  })
}

function Prose({ text }: { text: string }) {
  return paragraphs(text).map((paragraph, index) => <p key={index}>{paragraph}</p>)
}

function CopyProjectLink({ project }: { project: CatalogueProject }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle")
  const url = new URL(window.location.pathname, window.location.origin)
  url.hash = `/projects/${project.year}?project=${encodeURIComponent(project.id)}`

  useEffect(() => {
    if (status !== "copied") return
    const timeout = window.setTimeout(() => setStatus("idle"), 2200)
    return () => window.clearTimeout(timeout)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(url.href)
      setStatus("copied")
    } catch {
      setStatus("manual")
    }
  }

  return (
    <div className={styles.share}>
      <button type="button" onClick={copy}>
        {status === "copied" ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
        <span aria-live="polite">{status === "copied" ? "Link copied" : "Copy link"}</span>
      </button>
      {status === "manual" && (
        <input aria-label="Copy this project link" readOnly value={url.href} onFocus={e => e.target.select()} />
      )}
    </div>
  )
}

function Mentor({ project }: { project: CatalogueProject }) {
  const profile = project.year === 2026
    ? firstCohortMentors.find(({ project: original, name }) =>
        original.mentor === project.mentor || name === project.mentor)
    : undefined
  const institution = profile?.institution
  const url = project.mentorUrl || profile?.project.mentorUrl
  return (
    <div className={styles.mentor}>
      {project.photo && (
        <div className={styles.portrait}>
          <img src={mentorPortrait(project.photo)} alt="" width={64} height={64} decoding="async" />
          {institution?.badge && (
            <img className={styles.badge} src={`/affiliations/badges/${institution.badge}.png`}
              width={24} height={24} alt={institution.name} title={institution.name} />
          )}
        </div>
      )}
      <div>
        <span className="sr-only">Mentor </span>
        {url && /^https?:\/\//i.test(url) ? (
          <a className="link-dim" href={url} target="_blank" rel="noopener noreferrer">
            {project.mentor} <ArrowUpRight size={15} aria-hidden />
          </a>
        ) : project.mentor}
        <p>{project.affiliation}</p>
      </div>
    </div>
  )
}

function BriefList({ heading, items }: { heading: string; items: string[] }) {
  if (!items.length) return null
  return (
    <section>
      <h3>{heading}</h3>
      <ul>
        {items.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </section>
  )
}

/** True when the skill tags already carry everything the prose answer says. */
function tagsCoverProse(project: CatalogueProject) {
  const prose = project.skillsDescription.toLowerCase()
  return prose.length < 80 && project.skills.length > 0 && project.skills.every((s) => prose.includes(s.toLowerCase()))
}

export function ProjectBrief({ project }: { project: CatalogueProject }) {
  const facts = [
    [Clock3, "Time commitment", project.timeInvestment],
    [Users, "Participants", project.participants],
    [Layers, "Research field", project.track],
    [Microscope, "Research area", project.type],
  ] as const
  return (
    <article className={styles.brief}>
      <header className={styles.header}>
        {project.status === "pending" && (
          <p className="mb-3 text-sm text-muted-foreground">Awaiting mentor confirmation</p>
        )}
        <DialogTitle className={styles.title}>{project.title}</DialogTitle>
        <Mentor project={project} />
      </header>
      <div className={styles.layout}>
        <aside className={styles.facts}>
          <h3>Project at a glance</h3>
          <dl>
            {facts.map(([Icon, label, value]) => value && (
              <div key={label}>
                <dt><Icon size={15} aria-hidden />{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <CopyProjectLink project={project} />
        </aside>
        <div className={styles.details}>
          <section>
            <h3>About the project</h3>
            <Prose text={project.description} />
          </section>
          {(project.skills.length > 0 || project.skillsDescription) && (
            <section>
              <h3>Skills</h3>
              {project.skills.length > 0 && (
                <ul className={styles.skills}>
                  {project.skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>
              )}
              {project.skillsDescription && !tagsCoverProse(project) && <Prose text={project.skillsDescription} />}
            </section>
          )}
          {project.preferences && (
            <section>
              <h3>Who this suits</h3>
              <Prose text={project.preferences} />
            </section>
          )}
          <BriefList heading="Prep work" items={project.prepWork} />
          <BriefList heading="Example project tasks" items={project.tasks} />
          <BriefList heading="Expected deliverables" items={project.deliverables} />
          {project.mentorBio && (
            <section>
              <h3>About the mentor</h3>
              <Prose text={project.mentorBio} />
            </section>
          )}
        </div>
      </div>
    </article>
  )
}
