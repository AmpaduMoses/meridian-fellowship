import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { isBound } from '../registration/storage'
import { applyGameRules } from '../state/gameState'
import { hasProgress } from './progress'
import type { ProgressFlag } from './progress'
import { archivePath } from './routes'
import { windowProgress } from './rules/shatteredWindow'

interface RequireProgressProps {
  flag: ProgressFlag
  /** When true, a bound player passes without the flag (Requirement 15.37). */
  allowBound?: boolean
  children: ReactNode
}

/** Renders children only when the flag is set; otherwise redirects back. */
export function RequireProgress({ flag, allowBound = false, children }: RequireProgressProps) {
  const { found } = useShards()
  // Check against a consistent state (a flag without its prerequisite is dropped first).
  applyGameRules()
  if (allowBound && isBound()) return <>{children}</>
  if (hasProgress(flag)) return <>{children}</>
  const { restored } = windowProgress(found)
  return <Navigate replace to={archivePath(restored ? 'way-out' : 'home')} />
}
