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
  const { found, recover } = useShards()
  const onClick = () => {
    const isNew = !found.has(id)
    recover(id)
    if (isNew) announceShardFound(id)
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
