/** Pure geometry for the inverted pentagram (SVG coordinates: y grows downward). */

export interface Vertex {
  readonly x: number
  readonly y: number
}

const round = (n: number): number => Math.round(n * 100) / 100

/**
 * Five vertices of a regular pentagon. Vertex 0 is the single point at the
 * bottom (directly below the centre); the rest follow clockwise on screen.
 */
export function pentagramVertices(cx: number, cy: number, r: number): readonly Vertex[] {
  return [0, 1, 2, 3, 4].map((k) => {
    const a = ((90 + k * 72) * Math.PI) / 180
    return { x: round(cx + r * Math.cos(a)), y: round(cy + r * Math.sin(a)) }
  })
}

/** Order in which the star is drawn: every second vertex, ending where it began. */
export const STROKE_ORDER: readonly (readonly [number, number])[] = [
  [0, 2],
  [2, 4],
  [4, 1],
  [1, 3],
  [3, 0],
]

/** The five strokes as SVG path data. */
export function pentagramStrokes(vertices: readonly Vertex[]): readonly string[] {
  return STROKE_ORDER.map(([a, b]) => `M${vertices[a].x} ${vertices[a].y}L${vertices[b].x} ${vertices[b].y}`)
}
