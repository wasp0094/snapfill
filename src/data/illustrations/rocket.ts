import { circle, ellipse, poly, rect, star } from '../../lib/shapes'
import type { Illustration, Region } from '../../types'

const STARS: Array<[number, number, number]> = [
  [120, 140, 26],
  [250, 300, 18],
  [880, 620, 22],
  [150, 700, 20],
  [820, 120, 16],
  [640, 180, 14],
  [340, 820, 18],
  [900, 400, 14],
]

const stars: Region[] = STARS.map(([x, y, r], i) => ({ id: `star-${i}`, d: star(x, y, r), hint: '#ffd166' }))

const rocket: Illustration = {
  id: 'rocket',
  title: 'Rocket to Nowhere',
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions: [
    { id: 'space', d: rect(0, 0, 1000, 1000), hint: '#2b4a7d' },
    ...stars,
    { id: 'ring', d: 'M 790 300 m -178 26 a 178 44 -14 1 0 356 -52 a 178 44 -14 1 0 -356 52 Z', hint: '#ffc94d' },
    { id: 'planet', d: circle(790, 300, 118), hint: '#ff8a5c' },
    { id: 'planet-spot-a', d: circle(752, 262, 30), hint: '#e8503a' },
    { id: 'planet-spot-b', d: circle(822, 344, 22), hint: '#e8503a' },
    { id: 'moon', d: circle(160, 830, 96), hint: '#eeeae4' },
    { id: 'crater-a', d: circle(132, 800, 24), hint: '#d6d1c8' },
    { id: 'crater-b', d: circle(190, 862, 18), hint: '#d6d1c8' },
    { id: 'fin-l', d: poly([[404, 560], [300, 720], [404, 700]]), hint: '#e8503a' },
    { id: 'fin-r', d: poly([[596, 560], [700, 720], [596, 700]]), hint: '#e8503a' },
    { id: 'flame-outer', d: 'M 430 700 C 452 800 470 860 500 940 C 530 860 548 800 570 700 Z', hint: '#ffc94d' },
    { id: 'flame-inner', d: 'M 462 700 C 474 776 484 812 500 866 C 516 812 526 776 538 700 Z', hint: '#e8503a' },
    {
      id: 'body',
      d: 'M 500 130 C 578 226 610 380 610 540 L 610 700 L 390 700 L 390 540 C 390 380 422 226 500 130 Z',
      hint: '#eeeae4',
    },
    { id: 'band', d: rect(390, 620, 220, 56), hint: '#5b8dd9' },
    { id: 'nose', d: 'M 500 130 C 546 190 574 262 590 330 L 410 330 C 426 262 454 190 500 130 Z', hint: '#e8503a' },
    { id: 'window-outer', d: circle(500, 440, 92), hint: '#8ecae6' },
    { id: 'window-inner', d: circle(500, 440, 62), hint: '#a8e6cf' },
    { id: 'asteroid-a', d: ellipse(230, 470, 44, 32), hint: '#6b6f76' },
    { id: 'asteroid-b', d: ellipse(816, 790, 56, 38), hint: '#b9b3a9' },
  ],
  details: [
    { d: 'M 390 700 H 610', width: 0.8 },
    { d: 'M 412 588 H 588', width: 0.6 },
    { d: 'M 216 462 q 14 -12 28 -2 M 236 484 q 10 -8 18 -2', width: 0.5 },
    { d: 'M 800 780 q 16 -14 32 -2 M 826 802 q 10 -8 18 -2', width: 0.5 },
    { d: 'M 470 410 q 26 -22 54 -6', width: 0.5 },
    { d: 'M 60 390 v 20 M 50 400 h 20 M 946 890 v 20 M 936 900 h 20 M 500 80 v 20 M 490 90 h 20', width: 0.5 },
  ],
}

export default rocket
