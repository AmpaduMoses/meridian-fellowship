import { useEffect } from 'react'
import { tabTitleContent } from '../../content/tabTitle'
import { doorChannelActiveRef } from '../doorChannel/useDoorChannel'

export const TAB_CALL_DELAY_MS = 30_000

/**
 * Light side only (mounted in Layout). When the tab is hidden the title reads
 * "Come back…", and after 30s still hidden "We're still waiting."
 * The title from before the tab was left returns when the player comes back.
 * The Absence_Title is never shown here: the Archive and Reveal render outside Layout.
 */
export function useTabCallTitle(suppressed = false): void {
  useEffect(() => {
    if (suppressed) return undefined
    let previous: string | null = null
    let timer: ReturnType<typeof setTimeout> | null = null

    const clearTimer = () => {
      if (timer !== null) {
        clearTimeout(timer)
        timer = null
      }
    }
    const restore = () => {
      clearTimer()
      if (previous !== null) {
        document.title = previous
        previous = null
      }
    }
    const onChange = () => {
      if (document.visibilityState === 'hidden') {
        if (previous !== null || doorChannelActiveRef.current) return
        previous = document.title
        document.title = tabTitleContent.comeBack
        timer = setTimeout(() => {
          timer = null
          if (doorChannelActiveRef.current) return
          document.title = tabTitleContent.stillWaiting
        }, TAB_CALL_DELAY_MS)
      } else {
        restore()
      }
    }

    document.addEventListener('visibilitychange', onChange)
    return () => {
      document.removeEventListener('visibilitychange', onChange)
      restore()
    }
  }, [suppressed])
}
