import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { hasProgress } from './progress'
import type { ProgressFlag } from './progress'
import { archivePath } from './routes'
import { windowProgress } from './rules/shatteredWindow'

interface RequireProgressProps {
  flag: ProgressFlag
  children: ReactNode
}

/** Renders children only when the flag is set; otherwise redirects back. */
export function RequireProgress({ flag, children }: RequireProgressProps) {
  const { found } = useShards()
  if (hasProgress(flag)) return <>{children}</>
  const { restored } = windowProgress(found)
  return <Navigate replace to={archivePath(restored ? 'way-out' : 'home')} />
}
