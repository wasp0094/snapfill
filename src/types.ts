/** A closed, colorable cell of the drawing. Paint applied here is clipped to `d`. */
export type Region = {
  id: string
  /** SVG path data, in illustration (viewBox) coordinates. */
  d: string
  /** Draw this region's outline as part of the line art. Default true. */
  outline?: boolean
  /** Suggested fill colour, carried with the illustration. Nothing reads it today. */
  hint?: string
}

/** Line art that isn't a region boundary: whiskers, window mullions, texture. */
export type Detail = {
  d: string
  /** Multiplier on the illustration's base line width. */
  width?: number
}

export type Illustration = {
  id: string
  title: string
  /** [minX, minY, width, height] */
  viewBox: [number, number, number, number]
  lineWidth: number
  paper?: string
  regions: Region[]
  details?: Detail[]
}

export type Stroke = {
  color: string
  /** Diameter, in illustration units. */
  size: number
  /** Flat [x0, y0, x1, y1, ...] in illustration coordinates. */
  points: number[]
}

/** regionId -> strokes applied to it, oldest first. */
export type Painting = Record<string, Stroke[]>

export type GalleryEntry = {
  id: string
  illustrationId: string
  title: string
  /** ISO date of the illustration's "day". */
  day: string
  finishedAt: number
  /** PNG data URL of the finished piece. */
  image: string
}
