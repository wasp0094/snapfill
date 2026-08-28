import { useEffect, useRef } from 'react'
import { PaintEngine } from '../lib/engine'
import type { Illustration, Painting } from '../types'

type Props = {
  illustration: Illustration
  color: string
  /** Diameter in illustration units. */
  brushSize: number
  initialPainting: Painting | null
  onEngineReady: (e: PaintEngine) => void
  onChange: () => void
}

const MAX_DPR = 2.5

export function ColoringCanvas(props: Props) {
  const { illustration, initialPainting } = props
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const engineRef = useRef<PaintEngine | null>(null)
  const pointerRef = useRef<number | null>(null)

  // Latest-value refs so the pointer handlers never need rebinding mid-stroke.
  const latest = useRef(props)
  latest.current = props

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const engine = new PaintEngine(canvas, illustration, { onChange: () => latest.current.onChange() })
    engineRef.current = engine
    if (initialPainting) engine.painting = initialPainting

    const fit = () => {
      const [, , vw, vh] = illustration.viewBox
      const cssW = canvas.clientWidth || canvas.parentElement?.clientWidth || 320
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      engine.resize(Math.round(cssW * dpr), Math.round(((cssW * vh) / vw) * dpr))
    }
    fit()
    props.onEngineReady(engine)

    const ro = new ResizeObserver(fit)
    ro.observe(canvas)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [illustration.id])

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current
    if (!engine || pointerRef.current !== null) return
    e.preventDefault()
    const { color, brushSize } = latest.current
    const { x, y } = engine.toDevice(e.clientX, e.clientY)

    // Lock onto whichever area the gesture started in. Everything after this is
    // clipped to that area, so the stroke cannot leak past the lines.
    const locked = engine.beginStroke(x, y, color, brushSize)
    if (!locked) return
    pointerRef.current = e.pointerId
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current
    if (!engine || pointerRef.current !== e.pointerId) return
    e.preventDefault()
    const events = typeof e.nativeEvent.getCoalescedEvents === 'function' ? e.nativeEvent.getCoalescedEvents() : [e.nativeEvent]
    for (const ev of events.length ? events : [e.nativeEvent]) {
      const p = engine.toDevice(ev.clientX, ev.clientY)
      engine.extendStroke(p.x, p.y)
    }
  }

  const endStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const engine = engineRef.current
    if (!engine || pointerRef.current !== e.pointerId) return
    pointerRef.current = null
    engine.endStroke()
  }

  return (
    <canvas
      ref={canvasRef}
      className="coloring-canvas"
      style={{ aspectRatio: `${illustration.viewBox[2]} / ${illustration.viewBox[3]}` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endStroke}
      onPointerCancel={endStroke}
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
