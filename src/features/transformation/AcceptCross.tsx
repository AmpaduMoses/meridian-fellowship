export interface AcceptCrossProps {
  /** True once Accept has been touched: the cross is upside down. */
  flipped: boolean
  /** Reduced motion: no spin, a slow crossfade between the two crosses instead. */
  reduceMotion: boolean
}

const CROSS_SRC = {
  gold: '/images/cross-gold.webp',
  tainted: '/images/cross-tainted.webp',
} as const

function CrossShape({ tone = 'gold' }: { tone?: keyof typeof CROSS_SRC }) {
  return (
    <img
      src={CROSS_SRC[tone]}
      className={`reveal__cross-shape reveal__cross-shape--${tone}`}
      alt=""
      width={326}
      height={545}
      draggable={false}
      decoding="async"
    />
  )
}

/**
 * The upright gold cross. With motion it rotates 180 degrees to inverted while
 * the gold drains into the tainted red one. With reduced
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
          <CrossShape tone="tainted" />
        </span>
      </span>
    )
  }
  return (
    <span className="reveal__cross reveal__cross--spin" data-flipped={flipped} aria-hidden="true">
      <CrossShape />
      <CrossShape tone="tainted" />
    </span>
  )
}
