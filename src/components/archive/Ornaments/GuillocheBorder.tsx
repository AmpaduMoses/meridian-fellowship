import { useId } from 'react'
import './Ornaments.css'

export interface GuillocheBorderProps {
  className?: string
}

/** A fine interlaced-wave border drawn with an SVG pattern. Fills its positioned parent. */
export function GuillocheBorder({ className }: GuillocheBorderProps) {
  const id = useId()
  return (
    <svg
      className={className}
      width="100%"
      height="100%"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.5"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id={id} width="16" height="6" patternUnits="userSpaceOnUse">
          <path d="M0 3 Q4 -1 8 3 T16 3" />
          <path d="M0 3 Q4 7 8 3 T16 3" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="100%" height="6" fill={`url(#${id})`} stroke="none" />
      <rect x="0" y="100%" width="100%" height="6" fill={`url(#${id})`} stroke="none" transform="translate(0 -6)" />
    </svg>
  )
}
