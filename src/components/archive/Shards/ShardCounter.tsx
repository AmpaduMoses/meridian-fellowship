import { forwardRef } from 'react'
import { MARTHA_PAGE_COPY } from '../../../content/archive/marthaClues'
import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import { useShards } from './ShardsContext'
import './Shards.css'

export interface ShardCounterProps {
  /** When given, the readout is a button that opens Martha's page. */
  onOpen?: () => void
}

/** Fixed corner readout of how much of the window has been restored. */
export const ShardCounter = forwardRef<HTMLButtonElement, ShardCounterProps>(function ShardCounter(
  { onOpen },
  ref,
) {
  const { found } = useShards()
  const label = windowProgress(found).label
  return (
    <p aria-live="polite" className="am-shard-counter">
      {onOpen ? (
        <button
          ref={ref}
          type="button"
          className="am-shard-counter__button"
          aria-label={`${label}. ${MARTHA_PAGE_COPY.openAriaLabel}`}
          onClick={onOpen}
        >
          {label}
        </button>
      ) : (
        label
      )}
    </p>
  )
})
