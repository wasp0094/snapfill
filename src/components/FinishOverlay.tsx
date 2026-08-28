import { useState } from 'react'
import type { GalleryEntry } from '../types'
import { AdSlot } from './AdSlot'

type Props = {
  entry: GalleryEntry
  onKeepColoring: () => void
  onViewGallery: () => void
}

async function shareImage(entry: GalleryEntry) {
  const blob = await (await fetch(entry.image)).blob()
  const file = new File([blob], `${entry.illustrationId}-${entry.day}.png`, { type: 'image/png' })
  if (navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file], title: entry.title })
    return true
  }
  return false
}

export function FinishOverlay({ entry, onKeepColoring, onViewGallery }: Props) {
  const [sharing, setSharing] = useState(false)

  return (
    <div className="overlay">
      <div className="overlay-card">
        <h2>Saved to your gallery</h2>
        <p className="muted">{entry.title}</p>
        <img className="finish-image" src={entry.image} alt={entry.title} />

        <AdSlot slot="finish-interstitial" width={300} height={250} />

        <div className="overlay-actions">
          <button type="button" className="primary" onClick={onViewGallery}>
            View gallery
          </button>
          <a className="button" href={entry.image} download={`${entry.illustrationId}-${entry.day}.png`}>
            Download
          </a>
          {'share' in navigator && (
            <button
              type="button"
              className="button"
              disabled={sharing}
              onClick={async () => {
                setSharing(true)
                try {
                  await shareImage(entry)
                } catch {
                  /* user dismissed the share sheet */
                } finally {
                  setSharing(false)
                }
              }}
            >
              Share
            </button>
          )}
          <button type="button" className="button" onClick={onKeepColoring}>
            Keep colouring
          </button>
        </div>
      </div>
    </div>
  )
}
