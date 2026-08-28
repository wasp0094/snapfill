import { PALETTE } from '../lib/palette'

type Props = {
  color: string
  onPick: (hex: string) => void
}

export function Palette({ color, onPick }: Props) {
  return (
    <div className="palette">
      {PALETTE.map((row) => (
        <div className="palette-row" key={row.group}>
          {row.colors.map((c) => (
            <button
              key={c.hex}
              type="button"
              className={'swatch' + (c.hex === color ? ' is-active' : '')}
              style={{ background: c.hex }}
              onClick={() => onPick(c.hex)}
              aria-label={c.name}
              aria-pressed={c.hex === color}
              title={c.name}
            />
          ))}
        </div>
      ))}
      <label className="swatch swatch-custom" title="Custom colour">
        <input type="color" value={color} onChange={(e) => onPick(e.target.value)} />
        <span aria-hidden="true">+</span>
      </label>
    </div>
  )
}
