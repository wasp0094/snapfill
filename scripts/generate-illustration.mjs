#!/usr/bin/env node
/**
 * Generate a new colouring page with Gemini.
 *
 *   GEMINI_API_KEY=... npm run generate -- "a fox asleep under a mushroom"
 *
 * Writes src/data/illustrations/generated/<id>.json, which src/data/index.ts
 * picks up automatically. Nothing else needs editing.
 *
 * Note: we ask for *vector regions*, not an image. The whole no-spill mechanic
 * depends on the page being a set of closed paths, so a raster generation would
 * be useless here.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash'
const KEY = process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'src/data/illustrations/generated')

const subject = process.argv.slice(2).join(' ').trim()
if (!subject) {
  console.error('usage: npm run generate -- "<subject>"')
  process.exit(1)
}
if (!KEY) {
  console.error('Set GEMINI_API_KEY (or GOOGLE_API_KEY) first.')
  process.exit(1)
}

const SCHEMA = {
  type: 'object',
  required: ['id', 'title', 'regions'],
  properties: {
    id: { type: 'string' },
    title: { type: 'string' },
    regions: {
      type: 'array',
      items: {
        type: 'object',
        required: ['id', 'd'],
        properties: {
          id: { type: 'string' },
          d: { type: 'string' },
          hint: { type: 'string' },
        },
      },
    },
    details: {
      type: 'array',
      items: {
        type: 'object',
        required: ['d'],
        properties: { d: { type: 'string' }, width: { type: 'number' } },
      },
    },
  },
}

const PROMPT = `Draw a colouring-book page of: ${subject}

Return SVG path data for a 1000x1000 viewBox, as JSON matching the schema.

Rules:
- "regions" are the colourable areas. Every region path MUST be closed (end with Z)
  and MUST be a single continuous subpath. 12-24 regions.
- Order regions back to front: the background first, foreground details last.
  Later regions are drawn on top of earlier ones, so overlapping is fine.
- Start with a full-canvas background region: "M 0 0 H 1000 V 1000 H 0 Z".
- Use only M, L, H, V, C, Q, A and Z commands with absolute coordinates.
- Keep everything inside 0..1000 on both axes, with a small margin.
- Shapes should be big, simple and rounded — this is for colouring, not detail work.
- "details" are line-art only (eyes, whiskers, texture); they are stroked, never filled,
  and may be open paths.
- "hint" is a suggested fill colour as a hex string, e.g. "#8ecae6".
- "id" is lowercase kebab-case and unique per region.`

const res = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
  {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: PROMPT }] }],
      generationConfig: { responseMimeType: 'application/json', responseSchema: SCHEMA, temperature: 1 },
    }),
  },
)

if (!res.ok) {
  console.error(`Gemini returned ${res.status}: ${await res.text()}`)
  process.exit(1)
}

const body = await res.json()
const text = body.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') ?? ''
let draft
try {
  draft = JSON.parse(text)
} catch {
  console.error('Model did not return JSON:\n', text.slice(0, 800))
  process.exit(1)
}

/** Reject anything that would break the clipping model rather than shipping it. */
const ALLOWED = /^[MLHVCQASZmlhvcqasz0-9eE ,.+-]+$/
const problems = []
const seen = new Set()

const regions = (draft.regions ?? []).filter((r, i) => {
  const where = `region[${i}] ${r?.id ?? '?'}`
  if (!r?.d || !r?.id) return problems.push(`${where}: missing id or d`) && false
  if (seen.has(r.id)) return problems.push(`${where}: duplicate id`) && false
  if (!ALLOWED.test(r.d)) return problems.push(`${where}: unexpected characters in path`) && false
  if (!/^\s*[Mm]/.test(r.d)) return problems.push(`${where}: path must start with M`) && false
  if (!/[Zz]\s*$/.test(r.d)) return problems.push(`${where}: region is not closed`) && false
  if ((r.d.match(/[Mm]/g) ?? []).length > 1) return problems.push(`${where}: more than one subpath`) && false
  const nums = (r.d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number)
  if (nums.some((n) => n < -50 || n > 1050)) return problems.push(`${where}: coordinates out of range`) && false
  seen.add(r.id)
  return true
})

const details = (draft.details ?? []).filter((d) => d?.d && ALLOWED.test(d.d))

if (problems.length) console.warn(`Dropped ${problems.length} bad path(s):\n  ${problems.join('\n  ')}`)
if (regions.length < 6) {
  console.error(`Only ${regions.length} usable regions — not worth keeping. Try again.`)
  process.exit(1)
}

const id = (draft.id || subject.toLowerCase().replace(/[^a-z0-9]+/g, '-')).replace(/^-|-$/g, '')
const illustration = {
  id,
  title: draft.title || subject,
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions,
  details,
}

mkdirSync(outDir, { recursive: true })
const file = resolve(outDir, `${id}.json`)
writeFileSync(file, JSON.stringify(illustration, null, 2) + '\n')
console.log(`Wrote ${file} — ${regions.length} regions, ${details.length} detail paths.`)
console.log('It joins the daily rotation on the next dev-server reload.')
