import { ArrowUpRight, Globe } from "lucide-react"
import { LinkedinIcon } from "@/components/layout/social-icons"
import { JudgeAvatar } from "@/components/projectboard/JudgeAvatar"
import type { Judge } from "@/data/judges"
import { getDemoDayEdition } from "@/data/demo-day"
import { useDemoDayYear } from "@/lib/demo-day"
import { DemoDayHeading } from "./demo-day-heading"
import styles from "./judges.module.css"

function JudgeCard({ judge, special }: { judge: Judge; special?: boolean }) {
  const ProfileIcon = judge.profile.label === "LinkedIn" ? LinkedinIcon : Globe
  return (
    <article className={styles.card}>
      {special && <p className={styles.partner}>{judge.organisation}</p>}
      <div className={styles.identity}>
        {judge.portrait ? <img
          className={styles.portrait}
          src={judge.portrait}
          alt=""
          width={400}
          height={400}
          loading="lazy"
          decoding="async"
        /> : (
          <span className={styles.portrait}>
            <JudgeAvatar seed={1} star={special} size={96} />
          </span>
        )}
        <div className={styles.details}>
          <h3>{judge.name}</h3>
          <p>{judge.role}</p>
          {!special && (
            <p className={styles.organisation}>{judge.organisation}</p>
          )}
        </div>
      </div>
      <p className={styles.bio}>{judge.bio}</p>
      <a
        className={`${styles.profile} link-dim`}
        href={judge.profile.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${judge.name} · ${judge.profile.label} (opens in a new tab)`}
      >
        <ProfileIcon className={styles.profileIcon} aria-hidden />
        <span>{judge.profile.label}</span>
        <ArrowUpRight size={15} aria-hidden />
      </a>
    </article>
  )
}

export function Judges() {
  const year = useDemoDayYear()
  const edition = getDemoDayEdition(year)
  return (
    <section className={styles.page} aria-labelledby="judges-heading">
      <div className={styles.container}>
        <DemoDayHeading section="judges" year={year}
          description={edition
            ? `Meet the panel for MYSSP ${year}.`
            : `Judges for MYSSP ${year} have not been published.`} />
        {edition && (
          <>
            <section
              className={styles.group}
              aria-labelledby="main-award-judges"
            >
              <h2 id="main-award-judges">Main award judges</h2>
              <div className={styles.grid}>
                {edition.mainAwardJudges.map((judge) => (
                  <JudgeCard key={judge.name} judge={judge} />
                ))}
              </div>
            </section>
            <section
              className={styles.group}
              aria-labelledby="special-award-judges"
            >
              <h2 id="special-award-judges">Special award judges</h2>
              <div className={styles.specialGrid}>
                {edition.specialAwardJudges.map((judge) => (
                  <JudgeCard key={judge.name} judge={judge} special />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </section>
  )
}
