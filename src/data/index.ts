import type { Illustration } from '../types'
import balloon from './illustrations/balloon'
import bloom from './illustrations/bloom'
import catMoon from './illustrations/cat-moon'
import cottage from './illustrations/cottage'
import nightOwl from './illustrations/night-owl'
import rocket from './illustrations/rocket'
import sea from './illustrations/under-the-sea'
import sundae from './illustrations/sundae'

const authored: Illustration[] = [cottage, catMoon, balloon, sea, bloom, rocket, sundae, nightOwl]

/**
 * Anything dropped into ./illustrations/generated/*.json joins the rotation
 * automatically — that's where `npm run generate` writes.
 */
const generated: Illustration[] = Object.entries(
  import.meta.glob<{ default: Illustration }>('./illustrations/generated/*.json', { eager: true }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) => mod.default)

/** Order is the rotation order. Append new illustrations to the end. */
export const ILLUSTRATIONS: Illustration[] = [...authored, ...generated]

export const byId = (id: string) => ILLUSTRATIONS.find((i) => i.id === id)
