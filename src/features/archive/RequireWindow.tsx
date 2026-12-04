import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { useJudge } from '../judge/JudgeProvider'
import { archivePath } from './routes'
import { windowProgress } from './rules/shatteredWindow'

/** The Way Out and its three games open only once the window is whole (judge mode skips this). */
export function RequireWindow({ children }: { children: ReactNode }) {
  const { judge } = useJudge()
  const { found } = useShards()
  if (judge || windowProgress(found).restored) return <>{children}</>
  return <Navigate replace to={archivePath('home')} />
}
