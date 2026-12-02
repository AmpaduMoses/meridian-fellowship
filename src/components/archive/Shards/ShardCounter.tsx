import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import { useShards } from './ShardsContext'
import './Shards.css'

/** Fixed corner readout of how much of the window has been restored. */
export function ShardCounter() {
  const { found } = useShards()
  return (
    <p aria-live="polite" className="am-shard-counter">
      {windowProgress(found).label}
    </p>
  )
}
