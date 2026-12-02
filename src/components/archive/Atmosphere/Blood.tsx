import { DRIED, cx, pick, seededRandom, type AtmosphereProps } from './seed'
import './Atmosphere.css'

export interface BloodDripsProps extends AtmosphereProps {
  count?: number
  seed?: number
  /** Width of the drawing in viewBox units (aspect only; CSS sizes it). */
  width?: number
}

interface Drip {
  readonly x: number
  readonly len: number
  readonly w: number
  readonly fill: string
}

function makeDrips(count: number, seed: number, width: number): Drip[] {
  const rnd = seededRandom(seed)
  const n = Math.max(1, Math.min(40, Math.floor(count)))
  const slot = width / n
  return Array.from({ length: n }, (_, i) => ({
    x: +(slot * i + slot * (0.2 + rnd() * 0.6)).toFixed(2),
    len: +(10 + rnd() * 46).toFixed(2),
    w: +(1.6 + rnd() * 2.6).toFixed(2),
    fill: pick(DRIED, rnd),
  }))
}

const DRIP_HEIGHT = 64

function DripsSvg({
  className,
  opacity,
  count,
  seed,
  width,
  flip,
  baseClass,
}: BloodDripsProps & { flip: boolean; baseClass: string }) {
  const drips = makeDrips(count ?? 9, seed ?? 1, width ?? 400)
  const vw = width ?? 400
  return (
    <svg
      className={cx('am-atmo', baseClass, className)}
      viewBox={`0 0 ${vw} ${DRIP_HEIGHT}`}
      preserveAspectRatio="none"
      style={{ opacity: opacity ?? 0.5 }}
      aria-hidden="true"
      focusable="false"
    >
      <g transform={flip ? `translate(0 ${DRIP_HEIGHT}) scale(1 -1)` : undefined}>
        <rect x="0" y="0" width={vw} height="3" fill={DRIED[0]} />
        {drips.map((d) => (
          <g key={d.x} fill={d.fill}>
            <rect x={d.x - d.w / 2} y="0" width={d.w} height={d.len} />
            <circle cx={d.x} cy={d.len} r={d.w * 0.9} />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Dried drips running down from a top edge. Decorative and static. */
export function BloodDripsTop(props: BloodDripsProps) {
  return <DripsSvg {...props} flip={false} baseClass="am-atmo-drips-top" />
}

/** Drips for the bottom of the shattered window: pooled along the lower edge, with short runs upward. */
export function BloodDripsBottom(props: BloodDripsProps) {
  return <DripsSvg {...props} flip baseClass="am-atmo-drips-bottom" />
}

export interface BloodSplatterProps extends AtmosphereProps {
  seed?: number
  count?: number
}

/** A few dark splatters for paper documents. */
export function BloodSplatter({ className, opacity, seed = 1, count = 4 }: BloodSplatterProps) {
  const rnd = seededRandom(seed)
  const n = Math.max(1, Math.min(10, Math.floor(count)))
  const blots = Array.from({ length: n }, () => {
    const cx0 = +(10 + rnd() * 80).toFixed(2)
    const cy0 = +(10 + rnd() * 80).toFixed(2)
    const r = +(2 + rnd() * 5).toFixed(2)
    const fill = pick(DRIED, rnd)
    const specks = Array.from({ length: 5 }, () => ({
      x: +(cx0 + (rnd() - 0.5) * r * 5).toFixed(2),
      y: +(cy0 + (rnd() - 0.5) * r * 5).toFixed(2),
      r: +(0.3 + rnd() * 0.9).toFixed(2),
    }))
    return { cx0, cy0, r, fill, ry: +(r * (0.6 + rnd() * 0.5)).toFixed(2), specks }
  })
  return (
    <svg
      className={cx('am-atmo', 'am-atmo-splatter', className)}
      viewBox="0 0 100 100"
      style={{ opacity: opacity ?? 0.4 }}
      aria-hidden="true"
      focusable="false"
    >
      {blots.map((b) => (
        <g key={`${b.cx0}-${b.cy0}`} fill={b.fill}>
          <ellipse cx={b.cx0} cy={b.cy0} rx={b.r} ry={b.ry} />
          {b.specks.map((s) => (
            <circle key={`${s.x}-${s.y}`} cx={s.x} cy={s.y} r={s.r} />
          ))}
        </g>
      ))}
    </svg>
  )
}

export interface BloodEdgeProps extends AtmosphereProps {
  seed?: number
  count?: number
}

/** Drips along a document edge: a thin stain with short runs. */
export function BloodEdge({ className, opacity, seed = 1, count = 6 }: BloodEdgeProps) {
  const rnd = seededRandom(seed)
  const n = Math.max(1, Math.min(20, Math.floor(count)))
  const slot = 200 / n
  const runs = Array.from({ length: n }, (_, i) => ({
    x: +(slot * i + slot * (0.2 + rnd() * 0.6)).toFixed(2),
    len: +(5 + rnd() * 18).toFixed(2),
    w: +(1 + rnd() * 1.8).toFixed(2),
    fill: pick(DRIED, rnd),
  }))
  return (
    <svg
      className={cx('am-atmo', 'am-atmo-edge', className)}
      viewBox="0 0 200 28"
      preserveAspectRatio="none"
      style={{ opacity: opacity ?? 0.45 }}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 0H200V3Q150 6 100 3T0 4Z" fill={DRIED[1]} />
      {runs.map((r) => (
        <g key={r.x} fill={r.fill}>
          <rect x={r.x - r.w / 2} y="2" width={r.w} height={r.len} />
          <circle cx={r.x} cy={r.len + 2} r={r.w * 0.85} />
        </g>
      ))}
    </svg>
  )
}
