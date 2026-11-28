import { getDemoDayEdition } from "@/data/demo-day"
import type { Board, BoardAward } from "./data"

export function archiveProjectAwards(board: Pick<Board, "year" | "id" | "awards">): BoardAward[] {
  const results = getDemoDayEdition(board.year)?.awards
  if (!results) return board.awards ?? []

  const awards: BoardAward[] = []
  if (results.champion.team.projectId === board.id) {
    awards.push({ category: "grand", name: results.champion.title })
  }
  for (const award of results.main) {
    if (award.team.projectId === board.id) awards.push({ category: "main", name: award.title })
  }
  for (const award of results.special) {
    if (award.team.projectId !== board.id) continue
    const name = award.title.includes(award.partner) ? award.title : `${award.partner} ${award.title}`
    awards.push({ category: "special", name })
  }
  return awards
}
