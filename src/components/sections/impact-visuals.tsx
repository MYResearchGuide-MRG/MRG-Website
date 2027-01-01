// Adapted from Elia Kuratli's Stats Band (MIT, see /stats-band-license.txt).
import { selectedCount } from "@/data/selected"
import { peakAgeBin, wrappedAge } from "@/data/wrapped-stats"
import { WORLD, worldLand } from "./stats-band-world"

// Plot each age bin at its actual height. Flatten the curve at local extrema.
const step = 184 / (wrappedAge.length - 1)
const points = wrappedAge.map(({ count }, i) => ({ x: 4 + i * step, y: 65 - 55 * count / peakAgeBin.count }))
const marker = points[wrappedAge.indexOf(peakAgeBin)]
const slopes = points.map(({ y }, i) => {
  const prev = y - (points[i - 1]?.y ?? y)
  const next = (points[i + 1]?.y ?? y) - y
  return prev * next > 0 ? 2 * prev * next / (prev + next) : 0
})
const line = points.map(({ x, y }, i) => {
  if (!i) return `M${x} ${y}`
  const prev = points[i - 1]
  return `C${prev.x + step / 3} ${prev.y + slopes[i - 1] / 3} ${x - step / 3} ${y - slopes[i] / 3} ${x} ${y}`
}).join(" ")

export function Applications() {
  return (
    <svg viewBox="0 0 192 72" fill="none">
      <defs>
        <linearGradient id="impact-fill" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".46" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={line + " V70 H4 Z"} fill="url(#impact-fill)" />
      <path d={`M${marker.x} ${marker.y}V66`} stroke="currentColor" strokeDasharray="2 3" opacity=".55" />
      <path d={line} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx={marker.x} cy={marker.y} r="10" fill="currentColor" opacity=".16" />
      <circle cx={marker.x} cy={marker.y} r="4" fill="white" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function Students() {
  // Alternate nine and eight dots to centre the staggered rows.
  return (
    <svg viewBox="0 0 192 72" fill="currentColor">
      {Array.from({ length: selectedCount }, (_, i) => {
        const slot = i % 17
        const row = Math.floor(i / 17) * 2 + (slot < 9 ? 0 : 1)
        const x = 8 + 22 * (slot < 9 ? slot : slot - 8.5)
        return <circle key={i} cx={x} cy={9 + row * 18} r="5.5" opacity={1 - row * .12} />
      })}
    </svg>
  )
}

export function Teams({ sizes }: { sizes: number[] }) {
  return (
    <svg viewBox={`0 0 ${sizes.length * 15} 72`} fill="currentColor">
      {sizes.map((size, i) => (
        <g key={i} transform={`translate(${i * 15 + 2.5} 0)`}>
          {Array.from({ length: size }, (_, j) => (
            <rect key={j} y={50 - j * 22} width="10" height="18" rx="2.5" opacity={.52 + j * .24} />
          ))}
        </g>
      ))}
    </svg>
  )
}

// Approximate locations of Cohort 01 mentor affiliations.
const locations = [
  [-122, 37], [-81.6, 41.5], [-1.56, 52.38], [.12, 52.2], [101.7, 3.1],
  [103.8, 1.35], [113.5, 23], [121.5, 31.2], [135.8, 35],
]

export function MentorMap() {
  const { columns, rows, west, east, north, south } = WORLD
  const land = worldLand.map((on, i) =>
    on ? `M${i % columns + .5} ${Math.floor(i / columns) + .5}h.001` : ""
  ).join("")
  return (
    <svg viewBox={`0 0 ${columns} ${rows}`} fill="currentColor">
      <path d={land} stroke="currentColor" strokeWidth=".78" strokeLinecap="round" opacity=".55" />
      {locations.map(([lon, lat]) => (
        <g key={lon} transform={`translate(${(lon - west) * columns / (east - west)} ${(north - lat) * rows / (north - south)})`}>
          <circle r="3.2" opacity=".12" />
          <circle r="1.75" opacity=".38" />
          <circle r=".92" fill="white" />
        </g>
      ))}
    </svg>
  )
}

