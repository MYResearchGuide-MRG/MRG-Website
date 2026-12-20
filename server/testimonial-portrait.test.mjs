import assert from "node:assert/strict"
import { test } from "node:test"
import sharp from "sharp"
import { testimonialPortraitHandler } from "./testimonial-portrait.mjs"

function request(id, env, headers = {}, method = "GET") {
  const res = {
    headers: {},
    setHeader(key, value) { this.headers[key] = value },
    writeHead(status, headers) { this.status = status; Object.assign(this.headers, headers); return this },
    end(body) { this.body = body },
  }
  return testimonialPortraitHandler({ method, url: "/?id=" + id, headers }, res, env).then(() => res)
}

test("portraits match the named participant, stay small, and recheck publication on cached requests", async t => {
  const image = await sharp({ create: { width: 300, height: 300, channels: 3, background: "#999" } }).jpeg().toBuffer()
  const env = { VITE_SUPABASE_URL: "https://portraits.test", VITE_SUPABASE_PUBLISHABLE_KEY: "public" }
  let published = true
  let version = "910aa030-fdfa-456a-a9d5-42b3950e8217"
  let members = [{ name: "Someone else", photo: "invalid" }, { name: " JUNYI  CHAI ", photo: "data:image/jpeg;base64," + image.toString("base64") }]
  const queries = []
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.deepEqual(options.headers, { apikey: "public" })
    assert.equal(url.searchParams.get("project_id"), "eq.cosmic-ray-muon-imaging")
    queries.push(url.searchParams.get("select"))
    return Response.json(published ? [{ cache_version: version, ...(url.searchParams.get("select").includes("members") ? { members } : {}) }] : [])
  })
  const first = await request("junyi", env, { authorization: "Bearer committee-session" })
  assert.equal(first.status, 200)
  assert.ok(first.body.length < 12_000)
  const meta = await sharp(first.body).metadata()
  assert.deepEqual([meta.format, meta.width, meta.height], ["webp", 96, 96])
  const warm = await request("junyi", env)
  assert.deepEqual(warm.body, first.body)
  assert.equal(queries[1], "cache_version")
  assert.equal((await request("junyi", env, { "if-none-match": first.headers.ETag })).status, 304)
  published = false
  assert.equal((await request("junyi", env, { "if-none-match": first.headers.ETag })).status, 404)
  published = true
  members = [{ name: "Someone else", photo: members[1].photo }]
  assert.equal((await request("junyi", env)).status, 404)
  members = [{ name: "Junyi Chai", photo: "data:image/jpeg;base64," + image.toString("base64") }]
  assert.equal((await request("junyi", env)).status, 200)
  version = "910aa030-fdfa-456a-a9d5-42b3950e8218"
  members = [{ name: "Junyi Chai", photo: "https://private.example/photo.jpg" }]
  assert.equal((await request("junyi", env)).status, 404)
})

test("unknown participants, duplicate identities and invalid methods cannot expose a portrait", async t => {
  const env = { VITE_SUPABASE_URL: "https://invalid-portraits.test", VITE_SUPABASE_PUBLISHABLE_KEY: "public" }
  let fetched = 0
  t.mock.method(globalThis, "fetch", async () => {
    fetched++
    return Response.json([{ cache_version: "910aa030-fdfa-456a-a9d5-42b3950e8217", members: [{ name: "Zahra Adam", photo: "data:image/jpeg;base64,AAAA" }, { name: "Zahra Adam", photo: "data:image/jpeg;base64,AAAA" }] }])
  })
  assert.equal((await request("anyone", env)).status, 404)
  assert.equal((await request("__proto__", env)).status, 404)
  assert.equal((await request("junyi", env, {}, "POST")).status, 405)
  assert.equal(fetched, 0)
  assert.equal((await request("zahra", env)).status, 404)
})

test("upstream failures do not return stale cached portraits", async t => {
  t.mock.method(globalThis, "fetch", async () => new Response("unavailable", { status: 503 }))
  const res = await request("stephanie", { VITE_SUPABASE_URL: "https://offline.test", VITE_SUPABASE_PUBLISHABLE_KEY: "public" })
  assert.equal(res.status, 503)
  assert.equal(res.headers["Cache-Control"], "no-store")
  assert.equal(res.body, undefined)
})
