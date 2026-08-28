import { circle, ellipse, petal, poly, rect } from '../../lib/shapes'
import type { Illustration, Region } from '../../types'

const CX = 500
const CY = 330

const petals: Region[] = Array.from({ length: 8 }, (_, i) => {
  const a = ((i * 45 - 90) * Math.PI) / 180
  const bx = CX + 62 * Math.cos(a)
  const by = CY + 62 * Math.sin(a)
  const tx = CX + 192 * Math.cos(a)
  const ty = CY + 192 * Math.sin(a)
  return { id: `petal-${i}`, d: petal(bx, by, tx, ty, 48), hint: i % 2 ? '#f7a8b8' : '#e8503a' }
})

const bloom: Illustration = {
  id: 'bloom',
  title: 'Windowsill Bloom',
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions: [
    { id: 'backdrop', d: rect(0, 0, 1000, 1000), hint: '#eaf3fb' },
    { id: 'window', d: rect(90, 60, 820, 660, 16), hint: '#cfeaff' },
    { id: 'outside-hill', d: 'M 90 720 L 90 596 Q 300 500 520 586 Q 720 664 910 566 L 910 720 Z', hint: '#a8d5a2' },
    { id: 'sun', d: circle(796, 190, 62), hint: '#ffd166' },
    { id: 'table', d: rect(0, 790, 1000, 210), hint: '#d9a066' },
    { id: 'sill', d: rect(60, 720, 880, 70, 10), hint: '#8c5a3c' },
    { id: 'stem', d: 'M 486 720 C 476 600 480 500 490 452 L 514 452 C 522 500 522 600 514 720 Z', hint: '#5b9d54' },
    { id: 'leaf-l', d: 'M 486 604 C 400 610 356 556 366 496 C 434 494 484 540 486 604 Z', hint: '#33702f' },
    { id: 'leaf-r', d: 'M 514 660 C 600 666 646 616 636 556 C 568 552 516 596 514 660 Z', hint: '#5b9d54' },
    ...petals,
    { id: 'flower-center', d: circle(CX, CY, 66), hint: '#ffc94d' },
    { id: 'bud-stem', d: 'M 600 720 C 606 660 632 620 660 596 L 676 612 C 650 640 630 674 624 720 Z', hint: '#5b9d54' },
    { id: 'bud', d: ellipse(682, 570, 40, 52), hint: '#c2437a' },
    { id: 'pot', d: poly([[398, 790], [602, 790], [572, 962], [428, 962]]), hint: '#e8503a' },
    { id: 'pot-rim', d: rect(378, 744, 244, 48, 8), hint: '#c2643a' },
    { id: 'butterfly-l', d: 'M 268 400 C 214 344 208 266 258 240 C 296 282 300 350 268 400 Z', hint: '#b8a9e0' },
    { id: 'butterfly-r', d: 'M 274 400 C 328 344 334 266 284 240 C 246 282 242 350 274 400 Z', hint: '#8ecae6' },
  ],
  details: [
    { d: 'M 500 60 V 720 M 90 390 H 910', width: 0.8 },
    { d: circle(CX, CY, 34), width: 0.6 },
    { d: 'M 428 872 H 572', width: 0.6 },
    { d: 'M 271 400 v -164 M 271 236 l -24 -34 M 271 236 l 24 -34', width: 0.6 },
    { d: 'M 682 546 v 48', width: 0.5 },
    { d: 'M 140 840 q 40 -30 80 0 M 800 880 q 40 -30 80 0', width: 0.5 },
  ],
}

export default bloom
