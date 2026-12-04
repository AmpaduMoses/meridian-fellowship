import { useId } from 'react'
import { BloodAsset } from '../Atmosphere'
import { BLOOD_PRESETS } from '../../../content/archive/blood'
import { MOTTO } from '../../../content/archive/motto'
import './Motto.css'

const [drips] = BLOOD_PRESETS.motto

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
      <BloodAsset kind="drips-top" className="am-motto__drips" rotate={drips.rotate} scale={drips.scale} />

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
          {`\u201C${MOTTO.english}\u201D`}
        </p>
      </div>
    </div>
  )
}
