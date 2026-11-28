import { mainAwardJudges, specialAwardJudges, type Judge } from "./judges"
import { awards2026, type EditionAwards } from "./awards-2026"

export type DemoDayEdition = {
  year: number
  mainAwardJudges: Judge[]
  specialAwardJudges: Judge[]
  awards?: EditionAwards
}

// Add each published cohort here. Its year tab and links appear automatically.
// Keep historical panels in their own edition instead of replacing them.
export const demoDayEditions: DemoDayEdition[] = [
  {
    year: 2026,
    mainAwardJudges,
    specialAwardJudges,
    awards: awards2026,
  },
]

export const demoDayYears = demoDayEditions
  .map(({ year }) => year)
  .sort((a, b) => b - a)
export const latestDemoDayYear = demoDayYears[0]

export function getDemoDayEdition(year: number) {
  return demoDayEditions.find((edition) => edition.year === year)
}
