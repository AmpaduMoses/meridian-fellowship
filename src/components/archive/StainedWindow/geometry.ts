import { PANELS, type Panel } from '../../../content/archive/panels'

/**
 * Pure geometry for the StainedWindow, ported from the Reference
 * (lovable-reference/src/components/antimeridian/StainedWindow.tsx).
 * Drawing space is 1200 × 860: six lancets under one pointed arch, floor below.
 */

export const VIEW_WIDTH = 1200
export const VIEW_HEIGHT = 860

/** Lancet width. */
export const PW = 155
/** Horizontal distance between lancet left edges. */
export const STEP = 173
export const LEFT = 90
export const SILL = 690
const RISE = 134.2
const SPRINGS: readonly number[] = [349, 284, 244, 244, 284, 349]

export const ARCH = 'M60 700V330Q110 90 600 30Q1090 90 1140 330V700Z'

const n = (v: number): string => v.toFixed(1)

export interface Geo {
  panel: Panel
  i: number
  x: number
  cx: number
  spring: number
  apex: number
  cy: number
  /** Colour of the next panel (wrapping), used for accents. */
  accent: string
  /** Lancet outline path. */
  d: string
}

/** Builds the geometry of the six lancets, one per Panel in window order. */
export function buildGeometry(panels: readonly Panel[] = PANELS): Geo[] {
  return panels.map((panel, i) => {
    const x = LEFT + i * STEP
    const spring = SPRINGS[i] ?? 349
    const cx = x + PW / 2
    const apex = spring - RISE
    const next = panels[(i + 1) % panels.length] ?? panel
    return {
      panel,
      i,
      x,
      cx,
      spring,
      apex,
      cy: (spring + SILL) / 2,
      accent: next.color,
      d: `M${x} ${SILL}V${spring}A${PW} ${PW} 0 0 1 ${cx} ${n(apex)}A${PW} ${PW} 0 0 1 ${x + PW} ${spring}V${SILL}Z`,
    }
  })
}

/** Jagged glass still stuck in the lead: [x across the panel, height as a fraction below the spring]. */
const REMNANTS: ReadonlyArray<ReadonlyArray<readonly [number, number]>> = [
  [[0, 0.08], [0, 0.24], [30, 0.19]],
  [[0, 0.52], [0, 0.7], [38, 0.64], [14, 0.58]],
  [[0, 0.84], [0, 1], [46, 1], [20, 0.9]],
  [[155, 0.02], [155, 0.2], [118, 0.1]],
  [[155, 0.38], [155, 0.5], [128, 0.47]],
  [[155, 0.76], [155, 1], [104, 1], [134, 0.86]],
  [[56, 1], [98, 1], [74, 0.92]],
  [[30, -0.12], [77, -0.42], [72, -0.1]],
  [[155, -0.04], [116, -0.24], [150, -0.3]],
]

/** SVG `points` strings of the jagged remnants for one lancet (mirrored on odd lancets). */
export function remnants(g: Geo): string[] {
  const h = SILL - g.spring
  return REMNANTS.map((poly) =>
    poly.map(([lx, f]) => `${n(g.x + (g.i % 2 ? PW - lx : lx))},${n(g.spring + f * h)}`).join(' '),
  )
}

export interface Quarry {
  points: string
  /** Shade index 0-5. */
  shade: number
}

/** Diamond quarries of the restored glass for one lancet. */
export function quarries(g: Geo): Quarry[] {
  const dx = PW / 3
  const dy = 64
  const out: Quarry[] = []
  let r = 0
  for (let y = g.apex; y <= SILL + dy / 2; y += dy / 2, r++) {
    for (let c = -1; c <= 3; c++) {
      const x = g.x + c * dx + dx / 2 + (r % 2 ? dx / 2 : 0)
      out.push({
        points: `${n(x)},${n(y - dy / 2)} ${n(x + dx / 2)},${n(y)} ${n(x)},${n(y + dy / 2)} ${n(x - dx / 2)},${n(y)}`,
        shade: (((r * 7 + c * 13 + g.i * 5 + r * c) % 6) + 6) % 6,
      })
    }
  }
  return out
}

/** The five oculi: [cx, cy, r]. */
export const OCULI: ReadonlyArray<readonly [number, number, number]> = [
  [254, 204, 18],
  [427, 132, 22],
  [600, 118, 34],
  [773, 132, 22],
  [946, 204, 18],
]

export interface Splinter {
  points: string
  color: string
  delay: number
}

/** Tiny glass splinters left on the stone, in mixed colours. */
export const SPLINTERS: readonly Splinter[] = Array.from({ length: 22 }, (_, i) => {
  const x = 120 + ((i * 211) % 960)
  const y = 742 + ((i * 53) % 104)
  const s = 4 + (i % 4) * 2
  return {
    points: `${x},${y - s} ${x + s * 1.4},${y + s * 0.3} ${x - s * 0.6},${y + s}`,
    color: PANELS[i % PANELS.length]?.color ?? 'currentColor',
    delay: (i * 0.37) % 4,
  }
})

export interface DustMote {
  x: number
  y: number
  r: number
  delay: number
  duration: number
}

/** Dust motes drifting in the light. */
export const DUST: readonly DustMote[] = Array.from({ length: 30 }, (_, i) => ({
  x: 90 + ((i * 197) % 1020),
  y: 150 + ((i * 131) % 600),
  r: 0.9 + (i % 4) * 0.45,
  delay: -((i * 1.7) % 14),
  duration: 10 + (i % 5) * 2.5,
}))

/** Six candles: [x, height]. */
export const CANDLES: ReadonlyArray<readonly [number, number]> = [
  [22, 34],
  [44, 72],
  [66, 48],
  [1134, 44],
  [1156, 68],
  [1178, 52],
]
