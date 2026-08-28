import type { Illustration, Painting, Region, Stroke } from '../types'

type Layout = { s: number; ox: number; oy: number; w: number; h: number }

type RegionRT = Region & { dev: Path2D }

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function ctx2d(c: HTMLCanvasElement) {
  const ctx = c.getContext('2d')
  if (!ctx) throw new Error('2d context unavailable')
  return ctx
}

const matrixOf = (l: Layout) => new DOMMatrix([l.s, 0, 0, l.s, l.ox, l.oy])

/** Build a device-space Path2D from illustration-space path data. */
function devicePath(d: string, l: Layout) {
  const p = new Path2D()
  p.addPath(new Path2D(d), matrixOf(l))
  return p
}

/**
 * Draw one region: blank paper first, then its strokes, all clipped to `path`.
 *
 * The paper fill matters as much as the clip. Every region is an opaque cell, so an
 * uncoloured area on top of a coloured one reads as blank rather than letting the
 * colour below show through — which would look exactly like paint crossing a line.
 */
function renderRegionLayer(ctx: CanvasRenderingContext2D, path: Path2D, strokes: Stroke[], l: Layout, paper: string) {
  ctx.save()
  ctx.clip(path)
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, l.w, l.h)
  for (const stroke of strokes) drawStroke(ctx, stroke, l)
  ctx.restore()
}

function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke, l: Layout) {
  const pts = stroke.points
  if (pts.length < 2) return
  ctx.strokeStyle = stroke.color
  ctx.fillStyle = stroke.color
  ctx.lineWidth = stroke.size * l.s
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const x = (i: number) => pts[i] * l.s + l.ox
  const y = (i: number) => pts[i + 1] * l.s + l.oy
  if (pts.length === 2) {
    ctx.beginPath()
    ctx.arc(x(0), y(0), (stroke.size * l.s) / 2, 0, Math.PI * 2)
    ctx.fill()
  } else {
    ctx.beginPath()
    ctx.moveTo(x(0), y(0))
    for (let i = 2; i < pts.length; i += 2) ctx.lineTo(x(i), y(i))
    ctx.stroke()
  }
}

/**
 * The line art, on its own transparent layer.
 *
 * Regions are drawn back to front and each one first wipes the lines already under it,
 * so a shape in front hides the shape behind it instead of the whole illustration
 * looking like an x-ray. Authoring stays easy: overlap shapes freely and the occlusion
 * sorts itself out.
 */
function buildLineArt(ill: Illustration, l: Layout, paths: Path2D[]) {
  const canvas = makeCanvas(l.w, l.h)
  const ctx = ctx2d(canvas)
  ctx.strokeStyle = '#1f1b16'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  ill.regions.forEach((r, i) => {
    ctx.globalCompositeOperation = 'destination-out'
    ctx.fill(paths[i])
    ctx.globalCompositeOperation = 'source-over'
    if (r.outline === false) return
    ctx.lineWidth = ill.lineWidth * l.s
    ctx.stroke(paths[i])
  })

  for (const det of ill.details ?? []) {
    ctx.lineWidth = ill.lineWidth * (det.width ?? 1) * l.s
    ctx.stroke(devicePath(det.d, l))
  }
  return canvas
}

/** Paper + every region's paint (in z-order) + the line art. Used for export. */
export function composite(ctx: CanvasRenderingContext2D, ill: Illustration, painting: Painting, l: Layout) {
  const paper = ill.paper ?? '#ffffff'
  const paths = ill.regions.map((r) => devicePath(r.d, l))
  ctx.clearRect(0, 0, l.w, l.h)
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, l.w, l.h)
  ill.regions.forEach((r, i) => renderRegionLayer(ctx, paths[i], painting[r.id] ?? [], l, paper))
  ctx.drawImage(buildLineArt(ill, l, paths), 0, 0)
}

export type EngineEvents = {
  onChange?: () => void
}

/**
 * Owns the painting for one illustration and renders it to a canvas.
 *
 * The whole point of the app: a stroke is bound to the region the gesture *started* in.
 * That region is clipped for the entire stroke, so the brush can wander anywhere on
 * screen and the paint still lands only inside the lines.
 */
export class PaintEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private l: Layout = { s: 1, ox: 0, oy: 0, w: 1, h: 1 }
  private regions: RegionRT[] = []

  private paint: HTMLCanvasElement
  private below: HTMLCanvasElement
  private above: HTMLCanvasElement
  private active: HTMLCanvasElement
  private lines: HTMLCanvasElement

  private stroke: { region: RegionRT; op: Stroke; lastX: number; lastY: number } | null = null

  painting: Painting = {}

  private get paper() {
    return this.ill.paper ?? '#ffffff'
  }

  constructor(canvas: HTMLCanvasElement, public ill: Illustration, private events: EngineEvents = {}) {
    this.canvas = canvas
    this.ctx = ctx2d(canvas)
    this.paint = makeCanvas(1, 1)
    this.below = makeCanvas(1, 1)
    this.above = makeCanvas(1, 1)
    this.active = makeCanvas(1, 1)
    this.lines = makeCanvas(1, 1)
  }

  /** Size in *device* pixels. The component keeps the aspect ratio equal to the viewBox. */
  resize(w: number, h: number) {
    const [vx, vy, vw, vh] = this.ill.viewBox
    const s = Math.min(w / vw, h / vh)
    this.l = { s, ox: (w - vw * s) / 2 - vx * s, oy: (h - vh * s) / 2 - vy * s, w, h }
    this.canvas.width = w
    this.canvas.height = h
    for (const c of [this.paint, this.below, this.above, this.active]) {
      c.width = w
      c.height = h
    }
    this.regions = this.ill.regions.map((r) => ({ ...r, dev: devicePath(r.d, this.l) }))
    this.lines = buildLineArt(this.ill, this.l, this.regions.map((r) => r.dev))
    this.renderAll()
  }

  load(painting: Painting) {
    this.painting = painting
    this.renderAll()
  }

  /** Region under a device-space point, topmost first. */
  hitTest(x: number, y: number): RegionRT | null {
    for (let i = this.regions.length - 1; i >= 0; i--) {
      if (this.ctx.isPointInPath(this.regions[i].dev, x, y)) return this.regions[i]
    }
    return null
  }

  toDevice(clientX: number, clientY: number) {
    const rect = this.canvas.getBoundingClientRect()
    return {
      x: (clientX - rect.left) * (this.canvas.width / rect.width),
      y: (clientY - rect.top) * (this.canvas.height / rect.height),
    }
  }

  toIllustration(x: number, y: number) {
    return { x: (x - this.l.ox) / this.l.s, y: (y - this.l.oy) / this.l.s }
  }

  get activeRegionId() {
    return this.stroke?.region.id ?? null
  }

  get progress() {
    const done = this.ill.regions.filter((r) => this.painting[r.id]?.length).length
    return { done, total: this.ill.regions.length }
  }

  clear() {
    this.painting = {}
    this.renderAll()
    this.events.onChange?.()
  }

  /**
   * Lock onto the region under the pointer and start a stroke there.
   * Returns the locked region id, or null if the gesture began outside every region.
   */
  beginStroke(x: number, y: number, color: string, size: number) {
    const region = this.hitTest(x, y)
    if (!region) return null
    const op: Stroke = { color, size, points: [] }
    // Pre-render the stacking context around the locked region so live strokes
    // stay correctly layered under regions that sit on top of it.
    const idx = this.regions.indexOf(region)
    this.renderRange(this.below, 0, idx)
    this.renderRange(this.above, idx + 1, this.regions.length)
    const actx = ctx2d(this.active)
    actx.clearRect(0, 0, this.l.w, this.l.h)
    renderRegionLayer(actx, region.dev, this.painting[region.id] ?? [], this.l, this.paper)
    actx.save()
    actx.clip(region.dev)
    this.stroke = { region, op, lastX: x, lastY: y }
    this.extendStroke(x, y)
    return region.id
  }

  extendStroke(x: number, y: number) {
    const st = this.stroke
    if (!st) return
    const p = this.toIllustration(x, y)
    st.op.points.push(p.x, p.y)
    const actx = ctx2d(this.active)
    actx.strokeStyle = st.op.color
    actx.fillStyle = st.op.color
    actx.lineWidth = st.op.size * this.l.s
    actx.lineCap = 'round'
    actx.lineJoin = 'round'
    if (st.op.points.length === 2) {
      actx.beginPath()
      actx.arc(x, y, (st.op.size * this.l.s) / 2, 0, Math.PI * 2)
      actx.fill()
    } else {
      actx.beginPath()
      actx.moveTo(st.lastX, st.lastY)
      actx.lineTo(x, y)
      actx.stroke()
    }
    st.lastX = x
    st.lastY = y
    this.draw()
  }

  endStroke() {
    const st = this.stroke
    if (!st) return
    ctx2d(this.active).restore()
    this.stroke = null
    if (st.op.points.length >= 2) {
      this.painting = { ...this.painting, [st.region.id]: [...(this.painting[st.region.id] ?? []), st.op] }
    }
    this.renderAll()
    this.events.onChange?.()
  }

  cancelStroke() {
    if (!this.stroke) return
    ctx2d(this.active).restore()
    this.stroke = null
    this.draw()
  }

  private renderRange(target: HTMLCanvasElement, from: number, to: number) {
    const tctx = ctx2d(target)
    tctx.clearRect(0, 0, this.l.w, this.l.h)
    for (let i = from; i < to; i++) {
      renderRegionLayer(tctx, this.regions[i].dev, this.painting[this.regions[i].id] ?? [], this.l, this.paper)
    }
  }

  private renderAll() {
    this.renderRange(this.paint, 0, this.regions.length)
    this.draw()
  }

  /** Paint the visible canvas. Cheap enough to call on every pointermove. */
  draw() {
    const { ctx, l } = this
    ctx.clearRect(0, 0, l.w, l.h)
    ctx.fillStyle = this.paper
    ctx.fillRect(0, 0, l.w, l.h)

    if (this.stroke) {
      ctx.drawImage(this.below, 0, 0)
      ctx.drawImage(this.active, 0, 0)
      ctx.drawImage(this.above, 0, 0)
    } else {
      ctx.drawImage(this.paint, 0, 0)
    }

    ctx.drawImage(this.lines, 0, 0)

    // Show which area is locked for the duration of the stroke.
    if (this.stroke) {
      ctx.save()
      ctx.strokeStyle = 'rgba(31,27,22,0.35)'
      ctx.lineWidth = this.ill.lineWidth * l.s * 2.2
      ctx.setLineDash([10 * l.s, 8 * l.s])
      ctx.stroke(this.stroke.region.dev)
      ctx.restore()
    }
  }

  /** Flatten to a PNG data URL at roughly `maxPx` on the long edge. */
  toDataURL(maxPx = 1400) {
    const [vx, vy, vw, vh] = this.ill.viewBox
    const k = maxPx / Math.max(vw, vh)
    const w = Math.round(vw * k)
    const h = Math.round(vh * k)
    const out = makeCanvas(w, h)
    composite(ctx2d(out), this.ill, this.painting, { s: k, ox: -vx * k, oy: -vy * k, w, h })
    return out.toDataURL('image/png')
  }
}
