import { blob, circle, ellipse, poly, rect, star } from '../../lib/shapes'
import type { Illustration } from '../../types'

const catMoon: Illustration = {
  id: 'cat-moon',
  title: 'Cat and the Moon',
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions: [
    { id: 'wall', d: rect(0, 0, 1000, 1000), hint: '#efe6d8' },
    { id: 'pane-tl', d: rect(126, 104, 374, 310), hint: '#2b4a7d' },
    { id: 'pane-tr', d: rect(500, 104, 374, 310), hint: '#2b4a7d' },
    { id: 'pane-bl', d: rect(126, 414, 374, 310), hint: '#3a5c92' },
    { id: 'pane-br', d: rect(500, 414, 374, 310), hint: '#3a5c92' },
    { id: 'moon', d: circle(706, 262, 104), hint: '#ffe9a8' },
    { id: 'crater-a', d: circle(676, 232, 24), hint: '#f2d99a' },
    { id: 'crater-b', d: circle(738, 300, 18), hint: '#f2d99a' },
    { id: 'crater-c', d: circle(700, 320, 12), hint: '#f2d99a' },
    { id: 'star-a', d: star(240, 200, 30), hint: '#ffd166' },
    { id: 'star-b', d: star(400, 150, 22), hint: '#ffd166' },
    { id: 'star-c', d: star(520, 240, 18), hint: '#ffd166' },
    { id: 'star-d', d: star(200, 380, 20), hint: '#ffd166' },
    { id: 'star-e', d: star(830, 430, 24), hint: '#ffd166' },
    { id: 'hills', d: 'M 126 724 L 126 606 Q 300 512 470 594 Q 640 668 874 570 L 874 724 Z', hint: '#33702f' },
    { id: 'sill', d: rect(76, 720, 848, 66, 12), hint: '#8c5a3c' },
    { id: 'sill-front', d: rect(96, 786, 808, 40, 10), hint: '#7a4c31' },
    {
      id: 'tail',
      d:
        'M 356 786 C 260 786 214 720 244 668 C 262 636 306 636 318 668 C 328 694 306 710 292 698 ' +
        'C 282 690 288 676 298 680 C 288 660 260 664 254 692 C 246 730 288 760 356 756 Z',
      hint: '#6b6f76',
    },
    {
      id: 'body',
      d: blob([
        [500, 470],
        [590, 520],
        [618, 630],
        [606, 786],
        [400, 786],
        [388, 630],
        [416, 520],
      ]),
      hint: '#9aa0a6',
    },
    { id: 'chest', d: 'M 500 596 C 550 596 566 690 560 786 L 440 786 C 434 690 450 596 500 596 Z', hint: '#ffffff' },
    { id: 'ear-l', d: poly([[414, 452], [402, 350], [486, 402]]), hint: '#9aa0a6' },
    { id: 'ear-r', d: poly([[586, 452], [598, 350], [514, 402]]), hint: '#9aa0a6' },
    { id: 'ear-l-in', d: poly([[426, 440], [420, 384], [466, 410]]), hint: '#f7a8b8' },
    { id: 'ear-r-in', d: poly([[574, 440], [580, 384], [534, 410]]), hint: '#f7a8b8' },
    { id: 'head', d: ellipse(500, 470, 112, 96), hint: '#9aa0a6' },
    { id: 'eye-l', d: ellipse(462, 456, 24, 28), hint: '#ffc94d' },
    { id: 'eye-r', d: ellipse(538, 456, 24, 28), hint: '#ffc94d' },
    { id: 'muzzle', d: ellipse(500, 512, 46, 30), hint: '#ffffff' },
    { id: 'nose', d: poly([[486, 496], [514, 496], [500, 512]]), hint: '#f7a8b8' },
    { id: 'paw-l', d: ellipse(444, 782, 40, 22), hint: '#ffffff' },
    { id: 'paw-r', d: ellipse(556, 782, 40, 22), hint: '#ffffff' },
    { id: 'pot', d: poly([[790, 700], [870, 700], [856, 786], [804, 786]]), hint: '#d9a066' },
    { id: 'leaf-a', d: 'M 830 700 C 782 674 774 616 812 596 C 842 622 846 668 830 700 Z', hint: '#5b9d54' },
    { id: 'leaf-b', d: 'M 832 700 C 884 682 900 626 868 600 C 834 622 822 668 832 700 Z', hint: '#2a9d8f' },
  ],
  details: [
    { d: 'M 462 456 m -8 -10 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M 538 456 m -8 -10 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0', width: 0.5 },
    { d: 'M 500 512 v 22 M 500 534 q -20 18 -34 0 M 500 534 q 20 18 34 0', width: 0.7 },
    { d: 'M 452 514 L 350 496 M 452 528 L 356 536 M 548 514 L 650 496 M 548 528 L 644 536', width: 0.6 },
    { d: 'M 444 770 v 24 M 556 770 v 24 M 430 776 v 18 M 570 776 v 18', width: 0.5 },
  ],
}

export default catMoon
