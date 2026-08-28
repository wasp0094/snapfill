import { useEffect, useState } from 'react'
import { deleteFromGallery, listGallery } from '../lib/storage'
import type { GalleryEntry } from '../types'
import { AdSlot } from './AdSlot'

export function Gallery({ onBack }: { onBack: () => void }) {
  const [items, setItems] = useState<GalleryEntry[] | null>(null)
  const [zoom, setZoom] = useState<GalleryEntry | null>(null)

  useEffect(() => {
    listGallery().then(setItems)
  }, [])

  const remove = async (entry: GalleryEntry) => {
    await deleteFromGallery(entry.id)
    setItems((prev) => prev?.filter((i) => i.id !== entry.id) ?? null)
    setZoom(null)
  }

  return (
    <section className="gallery">
      <AdSlot slot="gallery-top" width={728} height={90} />

      {items === null && <p className="muted">Loading…</p>}

      {items?.length === 0 && (
        <div className="empty">
          <p className="empty-art" aria-hidden="true">🎨</p>
          <h2>Nothing here yet</h2>
          <p className="muted">Finish today’s illustration and it lands in your gallery.</p>
          <button type="button" className="primary" onClick={onBack}>
            Start colouring
          </button>
        </div>
      )}

      {!!items?.length && (
        <div className="grid">
          {items.map((entry) => (
            <figure key={entry.id} className="card">
              <button type="button" className="card-image" onClick={() => setZoom(entry)}>
                <img src={entry.image} alt={entry.title} loading="lazy" />
              </button>
              <figcaption>
                <strong>{entry.title}</strong>
                <span className="muted">{new Date(entry.finishedAt).toLocaleDateString()}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      <AdSlot slot="gallery-footer" width={728} height={90} />

      {zoom && (
        <div className="lightbox" onClick={() => setZoom(null)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <img src={zoom.image} alt={zoom.title} />
            <div className="lightbox-actions">
              <strong>{zoom.title}</strong>
              <div className="spacer" />
              <a className="button" href={zoom.image} download={`${zoom.illustrationId}-${zoom.day}.png`}>
                Download
              </a>
              <button type="button" className="button danger" onClick={() => remove(zoom)}>
                Delete
              </button>
              <button type="button" className="button" onClick={() => setZoom(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
