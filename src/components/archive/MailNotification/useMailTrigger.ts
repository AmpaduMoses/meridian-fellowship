import { useCallback, useEffect, useState } from 'react'
import { MAIL_SHOWN_KEY, MAIL_TRIGGER, SUBSCRIBED_KEY } from '../../../content/archive/mail'
import { safeSession } from '../../../features/storage/safeStorage'
import { isBlockedScreen } from './mailRules'

export interface MailTriggerValue {
  /** True once the notification should render. Stays true after it has been shown. */
  ready: boolean
  /** Sets the Mail_Shown_Flag so the notification appears once per session. */
  markShown: () => void
}

/**
 * Trigger for the subscriber email (Requirement 11.6-11.9): 3 different Archive
 * pages or 90 seconds, held while on a Blocked_Screen, only for subscribers and
 * only once per session.
 */
export function useMailTrigger(pathname: string): MailTriggerValue {
  const [pages, setPages] = useState<ReadonlySet<string>>(() => new Set([pathname]))
  const [timedOut, setTimedOut] = useState(false)
  const [shown, setShown] = useState(false)

  // Adjust state during render when the route changes (React's documented pattern).
  if (!pages.has(pathname)) setPages(new Set(pages).add(pathname))

  useEffect(() => {
    const id = window.setTimeout(() => setTimedOut(true), MAIL_TRIGGER.secondsInArchive * 1000)
    return () => window.clearTimeout(id)
  }, [])

  const markShown = useCallback(() => {
    safeSession.set(MAIL_SHOWN_KEY, '1')
    setShown(true)
  }, [])

  const eligible =
    safeSession.get(SUBSCRIBED_KEY) === '1' && safeSession.get(MAIL_SHOWN_KEY) === undefined
  const conditionMet = timedOut || pages.size >= MAIL_TRIGGER.pagesOpened
  const ready = shown || (eligible && conditionMet && !isBlockedScreen(pathname))

  return { ready, markShown }
}
