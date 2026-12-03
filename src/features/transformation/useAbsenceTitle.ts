import { useEffect } from 'react'
import { fillTemplate, revealContent } from '../../content/signup'

/**
 * After the reveal, when the player leaves the tab, the title reads
 * "Nobody would notice, {firstName}." The earlier title returns when they come back.
 * Does nothing without a first name (never invents one).
 */
export function useAbsenceTitle(firstName: string | undefined, enabled = true): void {
  useEffect(() => {
    if (!enabled || !firstName) return undefined
    let previous: string | null = null
    const onChange = () => {
      if (document.visibilityState === 'hidden') {
        previous = document.title
        document.title = fillTemplate(revealContent.absenceTitle, { firstName })
      } else if (previous !== null) {
        document.title = previous
        previous = null
      }
    }
    document.addEventListener('visibilitychange', onChange)
    return () => {
      document.removeEventListener('visibilitychange', onChange)
      if (previous !== null) document.title = previous
    }
  }, [firstName, enabled])
}
