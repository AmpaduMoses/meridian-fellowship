import { useId } from 'react'
import { BloodDripsTop } from '../Atmosphere'
import { DRIED, pick, seededRandom } from '../Atmosphere/seed'
import { MOTTO } from '../../../content/archive/motto'
import './Motto.css'

const STREAK_COUNT = 9
const VB_W = 100
const VB_H = 100

interface Streak {
  readonly x: number
  readonly len: number
  readonly w: number
  readonly fill: string
}

function makeStreaks(seed: number): Streak[] {
  const rnd = seededRandom(seed)
  const slot = VB_W / STREAK_COUNT
  return Array.from({ length: STREAK_COUNT }, (_, i) => ({
    x: +(slot * i + slot * (0.2 + rnd() * 0.6)).toFixed(2),
    len: +(35 + rnd() * 60).toFixed(2),
    w: +(0.35 + rnd() * 0.7).toFixed(2),
    fill: pick(DRIED, rnd),
  }))
}

const STREAKS = makeStreaks(41)

export interface MottoProps {
  className?: string
}

/**
 * The archive motto over the raised-hands photo. The Latin is real, selectable text with a worn
 * edge and dark red inner shadow (inline SVG filter). The English fades in on hover and focus and
 * is always in the DOM, so assistive tech reads it through aria-describedby.
 */
export function Motto({ className }: MottoProps) {
  const filterId = `am-motto-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const translationId = `${filterId}-en`

  return (
    <div className={className ? `am-motto ${className}` : 'am-motto'}>
      <img
        className="am-motto__img"
        src={MOTTO.image.src}
        alt=""
        width={MOTTO.image.width}
        height={MOTTO.image.height}
      />
      <div className="am-motto__veil" aria-hidden="true" />
      <svg
        className="am-motto__streaks"
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        {STREAKS.map((s) => (
          <g key={s.x} fill={s.fill}>
            <rect x={s.x - s.w / 2} y="0" width={s.w} height={s.len} />
            <ellipse cx={s.x} cy={s.len} rx={s.w * 0.9} ry="1.6" />
          </g>
        ))}
      </svg>
      <BloodDripsTop className="am-motto__drips" seed={23} count={14} opacity={0.55} />

      <svg className="am-motto__defs" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-5%" y="-10%" width="110%" height="120%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" result="rough" />
          <feMorphology in="rough" operator="erode" radius="0.25" result="worn" />
          <feFlood floodColor="#5A0A0A" result="red" />
          <feComposite in="red" in2="worn" operator="out" result="outside" />
          <feGaussianBlur in="outside" stdDeviation="2.2" result="soft" />
          <feComposite in="soft" in2="worn" operator="in" result="inner" />
          <feMerge>
            <feMergeNode in="worn" />
            <feMergeNode in="inner" />
          </feMerge>
        </filter>
      </svg>

      <div className="am-motto__text" tabIndex={0} aria-describedby={translationId}>
        <h1 className="am-motto__latin" lang="la" style={{ filter: `url(#${filterId})` }}>
          {MOTTO.latin}
        </h1>
        <p className="am-motto__english" id={translationId}>
          {MOTTO.english}
        </p>
      </div>
    </div>
  )
}
