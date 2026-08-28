import { blob, circle, ellipse, poly, rect } from '../../lib/shapes'
import type { Illustration } from '../../types'

const sundae: Illustration = {
  id: 'sundae',
  title: 'Sundae Afternoon',
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions: [
    { id: 'backdrop', d: rect(0, 0, 1000, 1000), hint: '#ffe9a8' },
    { id: 'wall-stripe-a', d: rect(0, 0, 1000, 120), hint: '#f7a8b8' },
    { id: 'wall-stripe-b', d: rect(0, 240, 1000, 120), hint: '#f7a8b8' },
    { id: 'table', d: rect(0, 800, 1000, 200), hint: '#d9a066' },
    { id: 'cloth', d: 'M 60 800 L 940 800 L 900 906 L 100 906 Z', hint: '#ffffff' },
    { id: 'wafer', d: poly([[604, 296], [668, 258], [706, 430], [646, 452]]), hint: '#d9a066' },
    { id: 'glass', d: 'M 336 470 L 664 470 L 626 758 C 620 800 560 816 500 816 C 440 816 380 800 374 758 Z', hint: '#e6f4fb' },
    { id: 'stem', d: 'M 470 816 L 530 816 L 540 900 L 460 900 Z', hint: '#e6f4fb' },
    { id: 'base', d: ellipse(500, 906, 130, 30), hint: '#e6f4fb' },
    { id: 'scoop-l', d: circle(414, 420, 96), hint: '#f7a8b8' },
    { id: 'scoop-r', d: circle(590, 424, 92), hint: '#8c5a3c' },
    { id: 'scoop-top', d: circle(500, 306, 104), hint: '#ffe9a8' },
    {
      id: 'sauce',
      d:
        'M 366 396 C 388 480 452 508 500 504 C 552 500 612 470 636 396 C 650 434 644 496 608 530 ' +
        'C 566 572 434 572 392 530 C 356 496 352 434 366 396 Z',
      hint: '#c2437a',
    },
    { id: 'straw', d: 'M 344 252 L 392 238 L 472 502 L 426 516 Z', hint: '#e8503a' },
    { id: 'cream', d: blob([[500, 168], [548, 190], [560, 234], [520, 258], [468, 254], [444, 214], [458, 182]]), hint: '#ffffff' },
    { id: 'cherry', d: circle(500, 134, 44), hint: '#e8503a' },
    { id: 'sprinkle-a', d: rect(424, 268, 40, 14, 7), hint: '#5b8dd9' },
    { id: 'sprinkle-b', d: rect(524, 240, 40, 14, 7), hint: '#2a9d8f' },
    { id: 'sprinkle-c', d: rect(478, 352, 40, 14, 7), hint: '#ffc94d' },
    { id: 'sprinkle-d', d: rect(372, 344, 40, 14, 7), hint: '#c2437a' },
    { id: 'sprinkle-e', d: rect(596, 352, 40, 14, 7), hint: '#5b9d54' },
    { id: 'spoon-handle', d: 'M 796 470 L 830 470 L 846 828 L 786 828 Z', hint: '#b9b3a9' },
    { id: 'spoon-bowl', d: ellipse(812, 424, 52, 74), hint: '#b9b3a9' },
  ],
  details: [
    { d: 'M 500 92 q 30 -60 86 -46', width: 0.7 },
    { d: 'M 336 470 H 664', width: 0.8 },
    { d: 'M 400 560 C 416 640 416 706 406 772 M 466 570 C 478 656 480 716 476 784', width: 0.4 },
    { d: 'M 616 296 L 680 350 M 626 346 L 690 396', width: 0.5 },
    { d: 'M 140 600 q 30 -30 60 0 q 30 30 60 0 M 800 220 q 30 -30 60 0 q 30 30 60 0', width: 0.5 },
  ],
}

export default sundae
