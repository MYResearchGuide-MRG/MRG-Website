import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { stripTypeScriptTypes } from "node:module"
import { test } from "node:test"

async function importTS(file) {
  const source = readFileSync(new URL(file, import.meta.url), "utf8")
  return import(`data:text/javascript;base64,${Buffer.from(stripTypeScriptTypes(source)).toString("base64")}`)
}
const { compareAwardPriority, distinctAwards } = await importTS("./award-priority.ts")
const { awards2026 } = await importTS("../../data/awards-2026.ts")
const project = (code, categories = [], year = 2026) => ({
  code, year, id: `${year}-${code}`,
  awards: categories.map((category, i) => ({ category, name: `${category}-${i}` })),
})

test("award tiers take priority over the number of lower-tier awards", () => {
  const projects = [project("A-1"), project("A-2", ["special", "special", "special"]),
    project("B-1", ["main"]), project("C-1", ["grand"])]
  assert.deepEqual(projects.sort(compareAwardPriority).map(p => p.code), ["C-1", "B-1", "A-2", "A-1"])
})

test("within a tier more awards rank first, then stronger supporting awards", () => {
  const projects = [project("A-1", ["main"]), project("A-2", ["main", "special"]),
    project("A-3", ["main", "main"]), project("A-4", ["main", "special", "special"])]
  assert.deepEqual(projects.sort(compareAwardPriority).map(p => p.code), ["A-4", "A-3", "A-2", "A-1"])
})

test("duplicate award records neither inflate priority nor badge counts", () => {
  const one = project("A-1", ["main"])
  one.awards.push({ ...one.awards[0] })
  assert.equal(distinctAwards(one.awards).length, 1)
  assert.ok(compareAwardPriority(project("B-1", ["main", "special"]), one) < 0)
  assert.equal(one.awards.length, 2)
})

test("ties use the newest year, natural project code and stable ID", () => {
  const projects = [project("A-10"), project("A-2"), project("A-1", [], 2025)]
  assert.deepEqual(projects.sort(compareAwardPriority).map(p => `${p.year}/${p.code}`),
    ["2026/A-2", "2026/A-10", "2025/A-1"])
  assert.equal(compareAwardPriority(project("A-1"), project("A-1")), 0)
})

test("published 2026 results put C-1 first and never award I-2A for I-2B", () => {
  const records = [{ ...awards2026.champion, category: "grand" },
    ...awards2026.main.map(award => ({ ...award, category: "main" })),
    ...awards2026.special.map(award => ({ ...award, category: "special" }))]
  const projects = new Map()
  for (const { category, title, team } of records) {
    const p = projects.get(team.projectId) ?? { id: team.projectId, code: team.code, year: 2026, awards: [] }
    p.awards.push({ category, name: title })
    projects.set(p.id, p)
  }
  const ordered = [...projects.values(), project("I-2A"), project("A-1")].sort(compareAwardPriority)
  assert.deepEqual(ordered.map(p => p.code), ["C-1", "B-2", "M-1", "A-2", "I-2B", "A-1", "I-2A"])
  assert.equal(ordered[0].awards.length, 2)
})
