import type { AwardCategory, BoardAward } from "./data"

const weight: Record<AwardCategory, number> = { grand: 3, main: 2, special: 1 }

export function distinctAwards(awards: readonly BoardAward[]): BoardAward[] {
  return [...new Map(awards.map(award => [`${award.category}:${award.name}`, award])).values()]
}

type AwardProject = { id: string; code: string; year: number; awards: readonly BoardAward[] }

function priority(awards: readonly BoardAward[]) {
  const unique = distinctAwards(awards)
  const weights = unique.map(award => weight[award.category])
  return [Math.max(0, ...weights), unique.length, weights.reduce((sum, value) => sum + value, 0)]
}

// Strongest award first, then number of awards, then the strength of the remaining awards.
// Year and natural project code make otherwise equal results deterministic.
export function compareAwardPriority(a: AwardProject, b: AwardProject): number {
  const left = priority(a.awards)
  const right = priority(b.awards)
  for (let i = 0; i < left.length; i++) {
    if (left[i] !== right[i]) return right[i] - left[i]
  }
  return b.year - a.year || a.code.localeCompare(b.code, "en", { numeric: true }) || a.id.localeCompare(b.id)
}
