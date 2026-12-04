import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyGameRules } from './gameState'

/** Re-checks the saved state on every page change (see gameState.ts). */
export function GameRules(): null {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    applyGameRules()
  }, [pathname])
  return null
}
