import './Ornaments.css'

export interface InvertedCrossProps {
  className?: string
}

export function InvertedCross({ className }: InvertedCrossProps) {
  return (
    <svg
      viewBox="0 0 60 100"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="26" y="0" width="8" height="100" />
      <rect x="8" y="66" width="44" height="8" />
    </svg>
  )
}
