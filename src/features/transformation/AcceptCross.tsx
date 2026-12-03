export interface AcceptCrossProps {
  /** True once Accept has been touched: the cross is upside down. */
  flipped: boolean
  /** Reduced motion: no spin, a slow crossfade between the two crosses instead. */
  reduceMotion: boolean
}

function CrossShape() {
  return (
    <svg viewBox="0 0 100 160" className="reveal__cross-shape" aria-hidden="true" focusable="false">
      <rect x="42" y="4" width="16" height="152" rx="1" fill="currentColor" />
      <rect x="14" y="40" width="72" height="16" rx="1" fill="currentColor" />
    </svg>
  )
}

/**
 * The upright cross. With motion it rotates 180 degrees to inverted. With reduced
 * motion two crosses are stacked and crossfade, so nothing spins.
 */
export function AcceptCross({ flipped, reduceMotion }: AcceptCrossProps) {
  if (reduceMotion) {
    return (
      <span className="reveal__cross reveal__cross--fade" aria-hidden="true">
        <span className="reveal__cross-layer" data-visible={!flipped}>
          <CrossShape />
        </span>
        <span className="reveal__cross-layer reveal__cross-layer--inverted" data-visible={flipped}>
          <CrossShape />
        </span>
      </span>
    )
  }
  return (
    <span className="reveal__cross reveal__cross--spin" data-flipped={flipped} aria-hidden="true">
      <CrossShape />
    </span>
  )
}
