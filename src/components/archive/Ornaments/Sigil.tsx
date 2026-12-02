import './Ornaments.css'

interface Point {
  readonly x: string
  readonly y: string
}

const RAYS: ReadonlyArray<{ readonly from: Point; readonly to: Point }> = [18, 42, 66, 114, 138, 162].map(
  (deg) => {
    const a = (deg * Math.PI) / 180
    const p = (r: number): Point => ({
      x: (32 + Math.cos(a) * r).toFixed(2),
      y: (38 - Math.sin(a) * r).toFixed(2),
    })
    return { from: p(18), to: p(24) }
  },
)

export interface SigilProps {
  className?: string
  inverted?: boolean
}

/** The church's sun-and-cross mark. Inverted (default) it is the Antimeridian sigil: a setting sun with an inverted cross. */
export function Sigil({ className, inverted = true }: SigilProps) {
  return (
    <svg
      viewBox="0 0 64 44"
      className={['am-sigil', className].filter(Boolean).join(' ')}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      data-inverted={inverted ? 'true' : 'false'}
    >
      <g transform={inverted ? 'translate(0 44) scale(1 -1)' : undefined}>
        <path d="M2 38H62" />
        <path d="M18 38A14 14 0 0 1 46 38Z" fill="currentColor" />
        <path d="M32 18V11" />
        {RAYS.map((r) => (
          <path key={r.from.x} d={`M${r.from.x} ${r.from.y}L${r.to.x} ${r.to.y}`} />
        ))}
        <path d="M32 26V37.5M28 29.5H36" stroke="var(--am-background)" strokeWidth="2" />
      </g>
    </svg>
  )
}
