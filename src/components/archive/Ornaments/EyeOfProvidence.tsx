import './Ornaments.css'

export interface EyeOfProvidenceProps {
  className?: string
}

/** An all-seeing eye inside an inverted triangle, with thin rays. Decorative. */
export function EyeOfProvidence({ className }: EyeOfProvidenceProps) {
  const rays = Array.from({ length: 16 }, (_, i) => (i * 360) / 16)
  return (
    <svg
      viewBox="-60 -60 120 120"
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <g strokeWidth="0.6" opacity="0.7">
        {rays.map((deg) => (
          <line key={deg} x1="0" y1="-34" x2="0" y2="-58" transform={`rotate(${deg})`} />
        ))}
      </g>
      <path d="M-34 -26 H34 L0 32 Z" strokeWidth="2" strokeLinejoin="miter" />
      <path d="M-17 -6 Q0 -22 17 -6 Q0 10 -17 -6 Z" strokeWidth="1.5" />
      <circle cx="0" cy="-6" r="5" fill="currentColor" stroke="none" />
    </svg>
  )
}
