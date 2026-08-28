import type { Illustration } from '../types'

/** Local calendar day as YYYY-MM-DD. */
export function today(d = new Date()) {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export function dayOffset(day: string, delta: number) {
  const [y, m, d] = day.split('-').map(Number)
  const dt = new Date(y, m - 1, d + delta)
  return today(dt)
}

function dayNumber(day: string) {
  const [y, m, d] = day.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)
}

/**
 * Deterministic rotation: everyone opening the app on the same date gets the same
 * illustration, with no server involved. Swap for an API call when there's a backend.
 */
export function illustrationForDay(list: Illustration[], day: string) {
  const n = dayNumber(day)
  return list[((n % list.length) + list.length) % list.length]
}

export function prettyDay(day: string) {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })
}

export function isToday(day: string) {
  return day === today()
}
