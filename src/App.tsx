import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AdSlot } from './components/AdSlot'
import { ColoringCanvas } from './components/ColoringCanvas'
import { FinishOverlay } from './components/FinishOverlay'
import { Gallery } from './components/Gallery'
import { Palette } from './components/Palette'
import { Toolbar } from './components/Toolbar'
import { ILLUSTRATIONS } from './data'
import { dayOffset, illustrationForDay, isToday, prettyDay, today } from './lib/daily'
import type { PaintEngine } from './lib/engine'
import { DEFAULT_COLOR } from './lib/palette'
import { addToGallery, clearProgress, loadProgress, saveProgress } from './lib/storage'
import type { GalleryEntry, Painting } from './types'

/** How far back the archive goes. */
const ARCHIVE_DAYS = 13

export default function App() {
  const [view, setView] = useState<'color' | 'gallery'>('color')
  const [day, setDay] = useState(today())
  const [color, setColor] = useState(DEFAULT_COLOR)
  const [brushSize, setBrushSize] = useState(56)
  const [finished, setFinished] = useState<GalleryEntry | null>(null)
  const [, bump] = useState(0)

  const illustration = useMemo(() => illustrationForDay(ILLUSTRATIONS, day), [day])
  const progressKey = `${day}:${illustration.id}`

  const engineRef = useRef<PaintEngine | null>(null)
  const saveTimer = useRef<number | null>(null)
  const [loaded, setLoaded] = useState<{ key: string; painting: Painting | null } | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoaded(null)
    loadProgress(progressKey).then((rec) => {
      if (!cancelled) setLoaded({ key: progressKey, painting: rec?.painting ?? null })
    })
    return () => {
      cancelled = true
    }
  }, [progressKey])

  const onChange = useCallback(() => {
    bump((n) => n + 1)
    if (saveTimer.current) window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      const engine = engineRef.current
      if (engine) saveProgress({ illustrationId: progressKey, painting: engine.painting, updatedAt: Date.now() })
    }, 500)
  }, [progressKey])

  useEffect(() => {
    const flush = () => {
      const e = engineRef.current
      if (!e) return
      if (saveTimer.current) window.clearTimeout(saveTimer.current)
      saveProgress({ illustrationId: progressKey, painting: e.painting, updatedAt: Date.now() })
    }
    const onHide = () => document.hidden && flush()
    window.addEventListener('pagehide', flush)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('pagehide', flush)
      document.removeEventListener('visibilitychange', onHide)
    }
  }, [progressKey])

  const engine = engineRef.current
  const progress = engine?.progress ?? { done: 0, total: illustration.regions.length }
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0

  const finish = async () => {
    const e = engineRef.current
    if (!e) return
    const entry: GalleryEntry = {
      id: `${progressKey}:${Date.now()}`,
      illustrationId: illustration.id,
      title: illustration.title,
      day,
      finishedAt: Date.now(),
      image: e.toDataURL(1600),
    }
    await addToGallery(entry)
    await clearProgress(progressKey)
    setFinished(entry)
  }

  const canGoBack = day > dayOffset(today(), -ARCHIVE_DAYS)
  const canGoForward = !isToday(day)

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true" />
          <div>
            <h1>Daily Color</h1>
            <p className="muted">A new illustration every day</p>
          </div>
        </div>
        <nav className="tabs">
          <button type="button" className={view === 'color' ? 'is-active' : ''} onClick={() => setView('color')}>
            Today
          </button>
          <button type="button" className={view === 'gallery' ? 'is-active' : ''} onClick={() => setView('gallery')}>
            Gallery
          </button>
        </nav>
      </header>

      <AdSlot slot="app-header-banner" width={728} height={90} />

      {view === 'gallery' ? (
        <Gallery onBack={() => setView('color')} />
      ) : (
        <main className="studio">
          <div className="day-bar">
            <button type="button" className="chev" onClick={() => setDay(dayOffset(day, -1))} disabled={!canGoBack} aria-label="Previous day">
              ‹
            </button>
            <div className="day-label">
              <strong>{illustration.title}</strong>
              <span className="muted">
                {prettyDay(day)}
                {isToday(day) ? ' · today' : ''}
              </span>
            </div>
            <button type="button" className="chev" onClick={() => setDay(dayOffset(day, 1))} disabled={!canGoForward} aria-label="Next day">
              ›
            </button>
          </div>

          <div className="stage">
            <AdSlot slot="canvas-left-rail" width={160} height={600} />
            <div
              className="canvas-wrap"
              style={{ '--ar': illustration.viewBox[2] / illustration.viewBox[3] } as React.CSSProperties}
            >
              {loaded?.key === progressKey ? (
                <ColoringCanvas
                  key={progressKey}
                  illustration={illustration}
                  color={color}
                  brushSize={brushSize}
                  initialPainting={loaded.painting}
                  onEngineReady={(e) => {
                    engineRef.current = e
                    bump((n) => n + 1)
                  }}
                  onChange={onChange}
                />
              ) : (
                <div className="canvas-skeleton" />
              )}
            </div>
            <AdSlot slot="canvas-right-rail" width={160} height={600} />
          </div>

          <div className="controls">
            <div className="progress">
              <div className="progress-bar">
                <span style={{ width: `${pct}%` }} />
              </div>
              <span className="muted">
                {progress.done}/{progress.total} areas
              </span>
              <button type="button" className="primary" onClick={finish} disabled={progress.done === 0}>
                Finish
              </button>
            </div>
            <Palette color={color} onPick={setColor} />
            <Toolbar
              brushSize={brushSize}
              onBrushSize={setBrushSize}
              onClear={() => engineRef.current?.clear()}
            />
          </div>

          <AdSlot slot="studio-footer-banner" width={320} height={100} />
        </main>
      )}

      {finished && (
        <FinishOverlay
          entry={finished}
          onKeepColoring={() => setFinished(null)}
          onViewGallery={() => {
            setFinished(null)
            setView('gallery')
          }}
        />
      )}
    </div>
  )
}
