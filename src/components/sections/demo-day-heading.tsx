import { demoDayYears } from "@/data/demo-day"
import { demoDayHref, type DemoDaySection } from "@/lib/demo-day"
import styles from "./demo-day-heading.module.css"

export function DemoDayHeading({ section, year, description }: {
  section: DemoDaySection
  year: number
  description?: string
}) {
  return (
    <header className={styles.heading}>
      <nav className={styles.years} aria-label="Demo Day year">
        {demoDayYears.map(edition => (
          <a key={edition} href={demoDayHref(section, edition)}
            aria-current={edition === year ? "page" : undefined}>
            <span>{edition}</span>
          </a>
        ))}
      </nav>
      <h1 id={`${section}-heading`}>Demo Day {section}</h1>
      {description && <p>{description}</p>}
    </header>
  )
}
