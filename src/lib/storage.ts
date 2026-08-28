import type { GalleryEntry, Painting, Stroke } from '../types'

const DB_NAME = 'daily-color'
const DB_VERSION = 1
const GALLERY = 'gallery'
const PROGRESS = 'progress'

let dbp: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  if (dbp) return dbp
  dbp = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(GALLERY)) db.createObjectStore(GALLERY, { keyPath: 'id' })
      if (!db.objectStoreNames.contains(PROGRESS)) db.createObjectStore(PROGRESS, { keyPath: 'illustrationId' })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbp
}

function tx<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const t = db.transaction(store, mode)
        const req = fn(t.objectStore(store))
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
      }),
  )
}

export type ProgressRecord = { illustrationId: string; painting: Painting; updatedAt: number }

/**
 * Paintings written by an earlier build can hold bucket-fill and eraser ops, which no
 * longer exist. Drop anything that isn't a brush stroke instead of trying to replay it.
 */
function onlyStrokes(painting: Painting | undefined): Painting {
  const out: Painting = {}
  for (const [regionId, ops] of Object.entries(painting ?? {})) {
    const strokes = (ops ?? []).filter(
      (op) => Array.isArray((op as Stroke).points) && !('kind' in op && (op as { kind: string }).kind !== 'brush'),
    )
    if (strokes.length) out[regionId] = strokes
  }
  return out
}

export const saveProgress = (rec: ProgressRecord) => tx(PROGRESS, 'readwrite', (s) => s.put(rec))
export async function loadProgress(id: string): Promise<ProgressRecord | undefined> {
  const rec = await tx<ProgressRecord | undefined>(PROGRESS, 'readonly', (s) => s.get(id))
  return rec && { ...rec, painting: onlyStrokes(rec.painting) }
}
export const clearProgress = (id: string) => tx(PROGRESS, 'readwrite', (s) => s.delete(id))

export const addToGallery = (entry: GalleryEntry) => tx(GALLERY, 'readwrite', (s) => s.put(entry))
export const deleteFromGallery = (id: string) => tx(GALLERY, 'readwrite', (s) => s.delete(id))
export async function listGallery(): Promise<GalleryEntry[]> {
  const all = await tx<GalleryEntry[]>(GALLERY, 'readonly', (s) => s.getAll())
  return all.sort((a, b) => b.finishedAt - a.finishedAt)
}
