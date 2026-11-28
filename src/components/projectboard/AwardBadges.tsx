import { Crown, Star, Trophy } from "lucide-react"
import { awardCategories, type BoardAward } from "./data"
import { distinctAwards } from "./award-priority"
import styles from "./award-badges.module.css"

const icons = { grand: Crown, main: Trophy, special: Star }

export function AwardBadges({ awards }: { awards: BoardAward[] }) {
  if (!awards.length) return null
  const unique = distinctAwards(awards)
  return (
    <span className={styles.badges}>
      {awardCategories.map(({ id, label }) => {
        const matches = unique.filter(award => award.category === id)
        if (!matches.length) return null
        const awardNames = matches.map(award => award.name).join(", ")
        const description = awardNames === label ? label : `${label}: ${awardNames}`
        const Icon = icons[id]
        return (
          <span key={id} className={styles.badge} data-award={id} role="img" aria-label={description} title={description}>
            <Icon size={25} strokeWidth={2} aria-hidden="true" />
          </span>
        )
      })}
    </span>
  )
}
