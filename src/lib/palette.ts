export type Swatch = { name: string; hex: string }

/** Grouped so the picker reads as a paint tray rather than a colour list. */
export const PALETTE: Array<{ group: string; colors: Swatch[] }> = [
  {
    group: 'Warm',
    colors: [
      { name: 'Poppy', hex: '#e8503a' },
      { name: 'Coral', hex: '#ff8a5c' },
      { name: 'Apricot', hex: '#ffb26b' },
      { name: 'Marigold', hex: '#ffc94d' },
      { name: 'Butter', hex: '#ffe9a8' },
      { name: 'Rose', hex: '#f7a8b8' },
      { name: 'Berry', hex: '#c2437a' },
      { name: 'Plum', hex: '#7b3f7d' },
    ],
  },
  {
    group: 'Cool',
    colors: [
      { name: 'Sky', hex: '#8ecae6' },
      { name: 'Cornflower', hex: '#5b8dd9' },
      { name: 'Ink', hex: '#2b4a7d' },
      { name: 'Teal', hex: '#2a9d8f' },
      { name: 'Mint', hex: '#a8e6cf' },
      { name: 'Fern', hex: '#5b9d54' },
      { name: 'Moss', hex: '#33702f' },
      { name: 'Lilac', hex: '#b8a9e0' },
    ],
  },
  {
    group: 'Earth',
    colors: [
      { name: 'Sand', hex: '#f2e2c4' },
      { name: 'Clay', hex: '#d9a066' },
      { name: 'Cocoa', hex: '#8c5a3c' },
      { name: 'Bark', hex: '#5a3a28' },
      { name: 'Stone', hex: '#b9b3a9' },
      { name: 'Slate', hex: '#6b6f76' },
      { name: 'Charcoal', hex: '#33302c' },
      { name: 'Paper', hex: '#ffffff' },
    ],
  },
]

export const DEFAULT_COLOR = '#ff8a5c'
