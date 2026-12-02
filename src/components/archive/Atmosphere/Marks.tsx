import { EyeOfProvidence } from '../Ornaments/EyeOfProvidence'
import { Sigil } from '../Ornaments/Sigil'
import { DRIED, cx, seededRandom, type AtmosphereProps } from './seed'
import './Atmosphere.css'

/** A smeared handprint for The Exposed wall. */
export function Handprint({ className, opacity, seed = 1 }: AtmosphereProps & { seed?: number }) {
  const rnd = seededRandom(seed)
  const smear = Array.from({ length: 4 }, (_, i) => ({
    d: `M${(18 + i * 6).toFixed(1)} ${(78 + rnd() * 4).toFixed(1)}q${(rnd() * 6 - 3).toFixed(1)} 14 ${(rnd() * 8 - 4).toFixed(1)} ${(
      22 + rnd() * 8
    ).toFixed(1)}`,
    w: +(2 + rnd() * 2).toFixed(1),
  }))
  return (
    <svg
      className={cx('am-atmo', 'am-atmo-handprint', className)}
      viewBox="0 0 60 120"
      style={{ opacity: opacity ?? 0.4 }}
      aria-hidden="true"
      focusable="false"
    >
      <g fill={DRIED[1]}>
        <path d="M14 70Q10 52 14 44Q18 40 22 46L24 58V26Q26 20 30 26L31 54L34 18Q37 12 40 18L39 54L44 26Q48 22 50 28L46 62L52 46Q56 44 56 50Q54 70 46 82Q40 92 26 90Q16 86 14 70Z" />
      </g>
      <g stroke={DRIED[0]} fill="none" strokeLinecap="round">
        {smear.map((s) => (
          <path key={s.d} d={s.d} strokeWidth={s.w} />
        ))}
      </g>
    </svg>
  )
}

/** A small smeared fingerprint: broken concentric arcs with a dragged smudge. */
export function Fingerprint({ className, opacity, seed = 1 }: AtmosphereProps & { seed?: number }) {
  const rnd = seededRandom(seed)
  const rings = Array.from({ length: 6 }, (_, i) => {
    const rx = 4 + i * 3.2
    const ry = 5 + i * 3.8
    const gap = +(rnd() * 8).toFixed(1)
    return { rx, ry, dash: `${(rx * 4 - gap).toFixed(1)} ${gap + 2}` }
  })
  return (
    <svg
      className={cx('am-atmo', 'am-atmo-fingerprint', className)}
      viewBox="0 0 40 50"
      style={{ opacity: opacity ?? 0.4 }}
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke={DRIED[1]} strokeWidth="1" strokeLinecap="round">
        {rings.map((r) => (
          <ellipse key={r.rx} cx="20" cy="24" rx={r.rx} ry={r.ry} strokeDasharray={r.dash} />
        ))}
      </g>
      <path d="M8 40Q20 46 34 38" stroke={DRIED[0]} strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Inverted pentagram, scratched look, faint. For page backgrounds or wax seals. */
export function Pentagram({ className, opacity, seed = 1 }: AtmosphereProps & { seed?: number }) {
  const rnd = seededRandom(seed)
  // Inverted: one point down. Point k at angle 90deg + k*72deg measured with y down.
  const pt = (k: number, jitter: number) => {
    const a = ((90 + k * 72) * Math.PI) / 180
    return {
      x: +(50 + Math.cos(a) * 40 + (rnd() - 0.5) * jitter).toFixed(2),
      y: +(52 + Math.sin(a) * 40 + (rnd() - 0.5) * jitter).toFixed(2),
    }
  }
  const order = [0, 2, 4, 1, 3, 0]
  const pass = (jitter: number) => order.map((k) => pt(k, jitter))
  const toPath = (pts: ReadonlyArray<{ x: number; y: number }>) =>
    pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join('')
  const passes = [pass(0), pass(1.6)].map(toPath)
  return (
    <svg
      className={cx('am-atmo', 'am-atmo-pentagram', className)}
      viewBox="0 0 100 100"
      fill="none"
      stroke={DRIED[2]}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ opacity: opacity ?? 0.25 }}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="50" cy="52" r="42" strokeWidth="0.8" />
      <path d={passes[0]} strokeWidth="1.2" />
      <path d={passes[1]} strokeWidth="0.6" strokeDasharray="14 3 6 4" />
    </svg>
  )
}

/** All-seeing eye in a triangle, as a watermark. Wraps the existing EyeOfProvidence. */
export function EyeTriangle({ className, opacity }: AtmosphereProps) {
  return (
    <span
      className={cx('am-atmo', 'am-atmo-eye', className)}
      style={{ opacity: opacity ?? 0.12 }}
      aria-hidden="true"
    >
      <EyeOfProvidence className="am-atmo-eye__svg" />
    </span>
  )
}

/** A sigil for a page corner. */
export function CornerSigil({
  className,
  opacity,
  corner = 'tr',
}: AtmosphereProps & { corner?: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <span
      className={cx('am-atmo', 'am-atmo-corner', `am-atmo-corner--${corner}`, className)}
      style={{ opacity: opacity ?? 0.3 }}
      aria-hidden="true"
    >
      <Sigil className="am-atmo-corner__svg" />
    </span>
  )
}

/** A sigil with faded rules on each side, to break between sections. */
export function SigilBreak({ className, opacity }: AtmosphereProps) {
  return (
    <span
      className={cx('am-atmo', 'am-atmo-break', className)}
      style={{ opacity: opacity ?? 0.4 }}
      aria-hidden="true"
    >
      <span className="am-atmo-break__rule" />
      <Sigil className="am-atmo-break__svg" />
      <span className="am-atmo-break__rule" />
    </span>
  )
}
