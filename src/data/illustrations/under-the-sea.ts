import { blob, circle, ellipse, poly, rect, star } from '../../lib/shapes'
import type { Illustration } from '../../types'

const sea: Illustration = {
  id: 'under-the-sea',
  title: 'Under the Sea',
  viewBox: [0, 0, 1000, 1000],
  lineWidth: 5,
  paper: '#fffdf8',
  regions: [
    { id: 'water', d: rect(0, 0, 1000, 1000), hint: '#8ecae6' },
    { id: 'sand', d: 'M 0 1000 L 0 848 Q 190 786 380 838 Q 580 892 780 830 Q 890 798 1000 834 L 1000 1000 Z', hint: '#f2e2c4' },
    { id: 'rock-a', d: blob([[120, 848], [186, 806], [252, 838], [244, 882], [140, 890]]), hint: '#b9b3a9' },
    { id: 'rock-b', d: blob([[820, 862], [872, 828], [928, 856], [922, 896], [834, 900]]), hint: '#6b6f76' },
    {
      id: 'weed-a',
      d: 'M 176 866 C 128 786 214 742 172 660 C 132 582 214 542 184 466 L 232 462 C 258 546 182 586 224 662 C 268 742 178 788 226 866 Z',
      hint: '#2a9d8f',
    },
    {
      id: 'weed-b',
      d: 'M 268 878 C 300 812 232 776 266 712 C 296 656 240 622 266 566 L 306 578 C 286 628 336 660 306 716 C 274 776 340 812 310 878 Z',
      hint: '#5b9d54',
    },
    {
      id: 'weed-c',
      d: 'M 760 872 C 802 800 726 758 766 686 C 800 624 740 592 766 540 L 808 552 C 786 600 838 632 806 690 C 770 756 848 798 806 872 Z',
      hint: '#33702f',
    },
    { id: 'coral', d: 'M 610 886 C 600 828 560 812 566 754 C 596 748 620 782 622 824 C 626 780 650 750 686 748 C 700 786 676 812 664 844 C 678 820 706 806 732 816 C 728 856 700 876 668 886 Z', hint: '#f7a8b8' },
    { id: 'fish-tail', d: poly([[386, 486], [284, 400], [292, 572]]), hint: '#ff8a5c' },
    { id: 'fish-fin-top', d: poly([[476, 430], [516, 300], [566, 432]]), hint: '#ff8a5c' },
    { id: 'fish-fin-bottom', d: poly([[480, 530], [512, 640], [558, 528]]), hint: '#ff8a5c' },
    { id: 'fish-body', d: ellipse(536, 478, 158, 96), hint: '#ffc94d' },
    { id: 'stripe-a', d: rect(432, 410, 52, 136, 26), hint: '#e8503a' },
    { id: 'stripe-b', d: rect(516, 396, 56, 164, 28), hint: '#e8503a' },
    { id: 'fish-eye', d: circle(626, 448, 24), hint: '#ffffff' },
    { id: 'fish-fin-side', d: 'M 520 500 C 566 500 592 528 588 566 C 548 566 522 540 520 500 Z', hint: '#ff8a5c' },
    { id: 'small-fish-tail', d: poly([[772, 268], [716, 226], [720, 314]]), hint: '#b8a9e0' },
    { id: 'small-fish', d: ellipse(818, 270, 62, 44), hint: '#5b8dd9' },
    { id: 'small-fish-eye', d: circle(848, 258, 11), hint: '#ffffff' },
    { id: 'tiny-fish-tail', d: poly([[268, 232], [226, 202], [230, 266]]), hint: '#a8e6cf' },
    { id: 'tiny-fish', d: ellipse(302, 234, 44, 32), hint: '#2a9d8f' },
    { id: 'starfish', d: star(430, 878, 66, 5, 0.42), hint: '#e8503a' },
    { id: 'shell', d: 'M 596 906 C 596 862 636 838 674 838 C 712 838 752 862 752 906 Z', hint: '#f7a8b8' },
    { id: 'bubble-a', d: circle(690, 380, 22), hint: '#e6f4fb' },
    { id: 'bubble-b', d: circle(736, 316, 15), hint: '#e6f4fb' },
    { id: 'bubble-c', d: circle(766, 262, 10), hint: '#e6f4fb' },
    { id: 'bubble-d', d: circle(140, 350, 18), hint: '#e6f4fb' },
    { id: 'bubble-e', d: circle(172, 296, 11), hint: '#e6f4fb' },
  ],
  details: [
    { d: circle(632, 448, 10), width: 0.6 },
    { d: circle(851, 258, 5), width: 0.6 },
    { d: circle(318, 228, 7), width: 0.6 },
    { d: 'M 664 470 q -22 20 -44 6', width: 0.6 },
    { d: 'M 674 838 C 668 878 664 892 662 906 M 674 838 C 688 876 700 892 706 906 M 674 838 C 646 872 630 890 620 906 M 674 838 C 702 866 722 890 730 906', width: 0.5 },
    { d: 'M 60 160 q 60 -40 120 0 q 60 40 120 0 M 700 120 q 60 -40 120 0 q 60 40 120 0', width: 0.5 },
    { d: circle(430, 878, 20), width: 0.6 },
  ],
}

export default sea
