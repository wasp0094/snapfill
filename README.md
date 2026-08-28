# Daily Color

A new illustration every day. Colour it in — and the paint never crosses a line, no
matter how far outside them your brush goes.

One codebase for web and mobile: a responsive, installable PWA. Everything is local —
no accounts, no server, no network calls at runtime.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## The no-spill mechanic

Illustrations aren't images. Each one is a stack of closed vector **regions** — the
cells a colouring page is made of — plus some line-art detail on top.

When a gesture starts, the region under your finger is looked up and **locked for the
whole stroke**. Every drop of paint from that stroke is clipped to that region, so you
can scribble right across the page and only that one area fills in.

Two rules make it read correctly on screen (`src/lib/engine.ts`):

- **Every region is an opaque cell.** A region renders blank paper first, then its
  paint. So an uncoloured shape on top of a coloured one looks blank instead of letting
  the colour below show through — which would look exactly like paint that had leaked.
- **Line art is occluded.** Regions are drawn back to front, and each one wipes the
  lines already beneath it before stroking its own outline. Shapes in front hide shapes
  behind them, so you can author illustrations by piling overlapping shapes on top of
  each other without the result looking like an x-ray.

Painting is stored as vector strokes per region, not pixels, so it survives resize and
rotation and the export can be rendered at any resolution.

The only tools are the brush, a size slider and Reset — no bucket fill, no eraser, no
undo. Reset clears the page and starts it over.

## Daily rotation

`illustrationForDay()` picks from `ILLUSTRATIONS` by day number, so everyone opening the
app on the same date gets the same page with no server involved. Swap it for an API call
when there is a backend. The `‹` `›` arrows walk back through the last 13 days.

Work in progress autosaves to IndexedDB per day, and flushes on `pagehide` — close the
tab mid-stroke and it's still there.

## Gallery

Finishing renders a flattened 1600px PNG into IndexedDB, under `gallery`. It's your own
gallery for now; the entries already carry `illustrationId` and `day`, which is what a
shared gallery would key on.

## Ad placeholders

`<AdSlot slot="..." />` marks out inventory without shipping a single ad. Slots render
nothing and take up no space. To see where they are:

```js
localStorage.setItem('dc:ads', '1')  // then reload
```

Current slots: `app-header-banner`, `canvas-left-rail`, `canvas-right-rail`,
`studio-footer-banner`, `gallery-top`, `gallery-footer`, `finish-interstitial`.
Each declares the size it would reserve, so switching them on later doesn't reflow
anything unexpectedly.

## Adding illustrations

By hand — this is what the eight built-in pages do. Compose from the helpers in
`src/lib/shapes.ts` (`circle`, `rect`, `poly`, `blob`, `petal`, `star`, …), listing
regions **back to front**:

```ts
regions: [
  { id: 'sky', d: rect(0, 0, 1000, 1000) },
  { id: 'sun', d: circle(180, 170, 90) },  // drawn on top of sky
]
```

Then add it to `ILLUSTRATIONS` in `src/data/index.ts`. Open **`/preview.html`** in dev
for a contact sheet of every page — the fastest way to check a new one.

Or with Gemini:

```bash
GEMINI_API_KEY=... npm run generate -- "a fox asleep under a mushroom"
```

It asks for vector regions rather than an image (a raster generation has no bounded
areas, so the whole mechanic would have nothing to clip to), validates every path, drops
the bad ones, and writes `src/data/illustrations/generated/<id>.json`. Anything in that
folder joins the rotation automatically.

Regions may carry a `hint` colour — a suggested palette stored with the illustration.
Nothing reads it since the Peek feature was removed; it's kept for a future one.

## Layout of the code

| Path | What's there |
| --- | --- |
| `src/lib/engine.ts` | Clipping, layering, rendering, PNG export |
| `src/lib/shapes.ts` | Path-data helpers for authoring |
| `src/lib/storage.ts` | IndexedDB: gallery + in-progress paintings |
| `src/lib/daily.ts` | Day → illustration rotation |
| `src/data/illustrations/` | The illustrations themselves |
| `src/components/` | Canvas, palette, toolbar, gallery, ad slots |
