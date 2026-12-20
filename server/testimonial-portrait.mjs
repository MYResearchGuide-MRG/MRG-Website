import sharp from "sharp"

const participants = {
  junyi: { project: "cosmic-ray-muon-imaging", name: "Junyi Chai" },
  stephanie: { project: "microalgae-harvesting", name: "Stephanie Teh En Yue" },
  "li-thon": { project: "llm-personality-emotion", name: "Hong Li Thon" },
  nazhan: { project: "financial-document-tampering", name: "Muhammad Nazhan bin Zailani" },
  hasif: { project: "llm-inference-nondeterminism", name: "Hasif Hammani Bin Mohd Alizam" },
  zahra: { project: "active-suspension-nonlinearities-a-5fe79ced", name: "Zahra Adam" },
  abby: { project: "financial-document-tampering", name: "Abby Tan Yi Pei" },
  rayyan: { project: "space-of-trees", name: "Rayyan Hanif bin Rizal" },
  suyi: { project: "youth-wellbeing-digital-resilience", name: "You Suyi" },
}
const cache = new Map()
const normalizeName = name => typeof name === "string" ? name.trim().replace(/\s+/g, " ").toLowerCase() : ""

export async function testimonialPortraitHandler(req, res, env = process.env) {
  res.setHeader("Cache-Control", "no-store")
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET")
    res.writeHead(405).end()
    return
  }
  const id = new URL(req.url, "http://localhost").searchParams.get("id") || ""
  const participant = Object.hasOwn(participants, id) ? participants[id] : null
  if (!participant) { res.writeHead(404).end(); return }

  try {
    const url = new URL("/rest/v1/myssp_submissions", env.VITE_SUPABASE_URL)
    const cacheKey = url.origin + "/" + id
    let cached = cache.get(cacheKey)
    // Anonymous reads enforce publication even when the visitor is a committee member.
    const read = async (select, version) => {
      url.search = new URLSearchParams({
        project_id: "eq." + participant.project, select,
        ...(version ? { cache_version: "eq." + version } : {}),
      }).toString()
      const response = await fetch(url, {
        headers: { apikey: env.VITE_SUPABASE_PUBLISHABLE_KEY },
        signal: AbortSignal.timeout(8000),
      })
      if (!response.ok) throw new Error("Public portrait unavailable")
      const rows = await response.json()
      return Array.isArray(rows) ? rows[0] : undefined
    }

    let row = await read(cached ? "cache_version" : "cache_version,members:content->teamMembers")
    if (!row) { cache.delete(cacheKey); res.writeHead(404).end(); return }
    if (!/^[0-9a-f-]{36}$/i.test(row.cache_version || "")) throw new Error("Missing revision")
    if (cached?.version !== row.cache_version) {
      if (cached) row = await read("cache_version,members:content->teamMembers", row.cache_version)
      const members = row?.members?.filter(member => normalizeName(member.name) === normalizeName(participant.name))
      const photo = members?.length === 1 ? members[0].photo : ""
      if (typeof photo !== "string" || photo.length > 350_000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(photo)) {
        cache.delete(cacheKey)
        res.writeHead(404).end()
        return
      }
      const image = await sharp(Buffer.from(photo.slice("data:image/jpeg;base64,".length), "base64"), { limitInputPixels: 20_000_000 })
        .rotate().resize(96, 96, { fit: "cover" }).webp({ quality: 80, effort: 3 }).toBuffer()
      cached = { version: row.cache_version, image }
      if (cache.size >= Object.keys(participants).length) cache.delete(cache.keys().next().value)
      cache.set(cacheKey, cached)
    }

    const etag = `"portrait-1-${id}-${cached.version}"`
    res.setHeader("Cache-Control", "private, no-cache")
    res.setHeader("ETag", etag)
    if (req.headers["if-none-match"] === etag) { res.writeHead(304).end(); return }
    res.writeHead(200, {
      "Content-Type": "image/webp", "Content-Length": cached.image.length,
      "X-Content-Type-Options": "nosniff",
    })
    res.end(cached.image)
  } catch {
    res.writeHead(503).end()
  }
}
