/**
 * Tiny helpers for authoring illustrations as SVG path data.
 * Everything returns a `d` string in illustration coordinates.
 */

const n = (v: number) => (Math.round(v * 100) / 100).toString()

export const circle = (cx: number, cy: number, r: number) => ellipse(cx, cy, r, r)

export function ellipse(cx: number, cy: number, rx: number, ry: number) {
  return (
    `M ${n(cx - rx)} ${n(cy)} ` +
    `a ${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0 ` +
    `a ${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0 Z`
  )
}

export function rect(x: number, y: number, w: number, h: number, r = 0) {
  if (r <= 0) return `M ${n(x)} ${n(y)} H ${n(x + w)} V ${n(y + h)} H ${n(x)} Z`
  const k = Math.min(r, w / 2, h / 2)
  return (
    `M ${n(x + k)} ${n(y)} H ${n(x + w - k)} A ${n(k)} ${n(k)} 0 0 1 ${n(x + w)} ${n(y + k)} ` +
    `V ${n(y + h - k)} A ${n(k)} ${n(k)} 0 0 1 ${n(x + w - k)} ${n(y + h)} ` +
    `H ${n(x + k)} A ${n(k)} ${n(k)} 0 0 1 ${n(x)} ${n(y + h - k)} ` +
    `V ${n(y + k)} A ${n(k)} ${n(k)} 0 0 1 ${n(x + k)} ${n(y)} Z`
  )
}

export function poly(points: Array<[number, number]>, close = true) {
  const [head, ...tail] = points
  return `M ${n(head[0])} ${n(head[1])} ` + tail.map((p) => `L ${n(p[0])} ${n(p[1])}`).join(' ') + (close ? ' Z' : '')
}

/** A petal / leaf: two symmetric quadratic curves from tip to base. */
export function petal(cx: number, cy: number, tipX: number, tipY: number, width: number) {
  const dx = tipX - cx
  const dy = tipY - cy
  const len = Math.hypot(dx, dy) || 1
  const px = (-dy / len) * width
  const py = (dx / len) * width
  const mx = cx + dx * 0.5
  const my = cy + dy * 0.5
  return (
    `M ${n(cx)} ${n(cy)} Q ${n(mx + px)} ${n(my + py)} ${n(tipX)} ${n(tipY)} ` +
    `Q ${n(mx - px)} ${n(my - py)} ${n(cx)} ${n(cy)} Z`
  )
}

/** A wedge of a circle, angles in degrees, 0 = east, clockwise. */
export function wedge(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]
  const [x0, y0] = p(a0)
  const [x1, y1] = p(a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${n(cx)} ${n(cy)} L ${n(x0)} ${n(y0)} A ${n(r)} ${n(r)} 0 ${large} 1 ${n(x1)} ${n(y1)} Z`
}

/** An arc as an open line (for line-art details). */
export function arc(cx: number, cy: number, r: number, a0: number, a1: number, sweep = 1) {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]
  const [x0, y0] = p(a0)
  const [x1, y1] = p(a1)
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0
  return `M ${n(x0)} ${n(y0)} A ${n(r)} ${n(r)} 0 ${large} ${sweep} ${n(x1)} ${n(y1)}`
}

/** A blob: a closed loop through points, smoothed with quadratic midpoints. */
export function blob(points: Array<[number, number]>) {
  const pts = points
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const start = mid(pts[pts.length - 1], pts[0])
  let d = `M ${n(start[0])} ${n(start[1])}`
  for (let i = 0; i < pts.length; i++) {
    const cur = pts[i]
    const next = pts[(i + 1) % pts.length]
    const m = mid(cur, next)
    d += ` Q ${n(cur[0])} ${n(cur[1])} ${n(m[0])} ${n(m[1])}`
  }
  return d + ' Z'
}

/** An n-pointed star. */
export function star(cx: number, cy: number, r: number, points = 5, inner = 0.45) {
  const pts: Array<[number, number]> = []
  for (let i = 0; i < points * 2; i++) {
    const a = ((-90 + (i * 180) / points) * Math.PI) / 180
    const rr = i % 2 ? r * inner : r
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)])
  }
  return poly(pts)
}

/** A closed teardrop / flame from a base to a tip. */
export function drop(cx: number, baseY: number, w: number, h: number) {
  return (
    `M ${cx - w / 2} ${baseY} C ${cx - w / 2} ${baseY - h * 0.55} ${cx - w * 0.18} ${baseY - h * 0.7} ${cx} ${baseY - h} ` +
    `C ${cx + w * 0.18} ${baseY - h * 0.7} ${cx + w / 2} ${baseY - h * 0.55} ${cx + w / 2} ${baseY} ` +
    `C ${cx + w / 2} ${baseY + h * 0.25} ${cx - w / 2} ${baseY + h * 0.25} ${cx - w / 2} ${baseY} Z`
  )
}
