import type { ReactNode } from 'react'
import type { PanelId } from '../../../features/archive/rules/shatteredWindow'
import { announceShardFound } from './ShardFound'
import { useShards } from './ShardsContext'
import './Shards.css'

export interface ShardTriggerProps {
  id: PanelId
  label: string
  className?: string
  children?: ReactNode
}

/** A concealed piece of the page. No resting highlight; only direct contact reveals it. */
export function ShardTrigger({ id, label, className, children }: ShardTriggerProps) {
  const { recover } = useShards()
  // Recovering is idempotent, so a shard is never counted twice. The card shows on
  // every click, so a revisited hiding place still answers instead of looking broken.
  const onClick = () => {
    recover(id)
    announceShardFound(id)
  }
  return (
    <button
      type="button"
      data-shard-target={id}
      aria-label={label}
      onClick={onClick}
      className={className ? `am-shard-trigger ${className}` : 'am-shard-trigger'}
    >
      {children}
    </button>
  )
}
