type Props = {
  /** Stable identifier a real ad network would target, e.g. "home-banner". */
  slot: string
  /** Reserved size, so enabling ads later doesn't reflow the app unexpectedly. */
  width?: number
  height?: number
}

/**
 * Invisible ad placeholder.
 *
 * Renders nothing visible and takes up no space until ads are switched on
 * (`localStorage['dc:ads'] = '1'`, which adds `data-ads` to <html>). That keeps the
 * inventory mapped out now without putting a single ad in front of anyone yet.
 */
export function AdSlot({ slot, width = 320, height = 50 }: Props) {
  return (
    <div
      className="ad-slot"
      data-ad-slot={slot}
      aria-hidden="true"
      style={{ '--ad-w': `${width}px`, '--ad-h': `${height}px` } as React.CSSProperties}
    >
      <span>ad · {slot}</span>
    </div>
  )
}
