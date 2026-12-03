/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { judgeContent } from '../../content/judge'
import { JudgeBar } from './JudgeBar'
import { readJudgeFlag, writeJudgeFlag } from './judgeStorage'

export interface JudgeValue {
  judge: boolean
  showShards: boolean
  setShowShards: (v: boolean) => void
}

const DEFAULT_VALUE: JudgeValue = { judge: false, showShards: false, setShowShards: () => undefined }

const JudgeContext = createContext<JudgeValue>(DEFAULT_VALUE)

function hasDemoParam(search: string): boolean {
  return new URLSearchParams(search).get('demo') === '1'
}

/**
 * Judge mode. `?demo=1` stores `meridian.demo` for the session so the flag
 * survives navigation. Nothing else is recorded and nothing is sent anywhere.
 */
export function JudgeProvider({ children }: { children: ReactNode }) {
  const { search } = useLocation()
  const [showShards, setShowShards] = useState(false)
  const fromUrl = hasDemoParam(search)
  // The flag is read from sessionStorage on each render (the location change
  // on navigation re-renders this provider), so no state mirror is needed.
  const judge = fromUrl || readJudgeFlag()

  useEffect(() => {
    if (fromUrl) writeJudgeFlag()
  }, [fromUrl])

  useEffect(() => {
    const root = document.documentElement
    if (judge && showShards) root.setAttribute('data-show-shards', 'true')
    else root.removeAttribute('data-show-shards')
    return () => root.removeAttribute('data-show-shards')
  }, [judge, showShards])

  const value = useMemo<JudgeValue>(() => ({ judge, showShards, setShowShards }), [judge, showShards])

  return (
    <JudgeContext.Provider value={value}>
      {children}
      {judge ? (
        <JudgeBar
          showShards={showShards}
          onToggle={setShowShards}
          toggleLabel={judgeContent.toggleLabel}
          skipLabel={judgeContent.skipLabel}
          skipTo={judgeContent.skipTo}
        />
      ) : null}
    </JudgeContext.Provider>
  )
}

export function useJudge(): JudgeValue {
  return useContext(JudgeContext)
}
