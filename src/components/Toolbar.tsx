type Props = {
  brushSize: number
  onBrushSize: (n: number) => void
  onClear: () => void
}

export function Toolbar(p: Props) {
  return (
    <div className="toolbar">
      <label className="size-control">
        <span className="sr-only">Brush size</span>
        <input
          type="range"
          min={12}
          max={140}
          step={2}
          value={p.brushSize}
          onChange={(e) => p.onBrushSize(Number(e.target.value))}
        />
        <span className="size-dot" style={{ width: p.brushSize / 3, height: p.brushSize / 3 }} />
      </label>

      <button type="button" className="tool" onClick={p.onClear}>
        <span aria-hidden="true">🗑️</span>
        <em>Reset</em>
      </button>
    </div>
  )
}
