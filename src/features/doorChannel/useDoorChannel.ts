/**
 * "We see both doors": a tiny same-browser BroadcastChannel between tabs.
 * Messages carry only the side name ("light" or "dark"), never player data.
 * Plays no sound. Does nothing when BroadcastChannel is unavailable.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { DOOR_CHANNEL_NAME, doorChannelContent } from '../../content/doorChannel'
import { safeSession } from '../storage/safeStorage'

export type Side = 'light' | 'dark'
export type DoorAction = 'toast' | 'title' | 'none'

export interface DoorMessage {
  readonly side: Side
}

export const DOOR_TOAST_SHOWN_KEY = 'meridian.doorToastShown'
export const DOOR_TITLE_SHOWN_KEY = 'meridian.doorTitleShown'

/**
 * Shared flag so the tab-call title hook can defer while the door title is
 * showing (Requirement 10.11).
 */
export const doorChannelActiveRef: { current: boolean } = { current: false }

/** Pure decision table. Both on archive: toast. Light hears dark: title. Else none. */
export function decideDoorAction(tabSide: Side, messageSide: Side): DoorAction {
  if (messageSide !== 'dark') return 'none'
  return tabSide === 'dark' ? 'toast' : 'title'
}

/** Builds the only payload ever sent: the side name. */
export function buildDoorMessage(side: Side): DoorMessage {
  return { side }
}

function isSide(value: unknown): value is Side {
  return value === 'light' || value === 'dark'
}

let channel: BroadcastChannel | null = null

function getChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined') return null
  if (channel === null) {
    try {
      channel = new BroadcastChannel(DOOR_CHANNEL_NAME)
    } catch {
      return null
    }
  }
  return channel
}

export function useDoorChannel(side: Side): { showToast: boolean; dismissToast: () => void } {
  const [showToast, setShowToast] = useState(false)
  const sideRef = useRef<Side>(side)
  const toastTimer = useRef<number | undefined>(undefined)
  const repliedRef = useRef(false)

  useEffect(() => {
    sideRef.current = side
    repliedRef.current = false
  }, [side])

  const dismissToast = useCallback(() => {
    window.clearTimeout(toastTimer.current)
    setShowToast(false)
  }, [])

  // Listen once per mount.
  useEffect(() => {
    const ch = getChannel()
    if (ch === null) return undefined

    let restoreTitle: (() => void) | undefined

    const onMessage = (event: MessageEvent<unknown>): void => {
      const data = event.data as Partial<DoorMessage> | null
      if (data === null || typeof data !== 'object' || !isSide(data.side)) return
      // A newly mounted tab announces itself before it can hear anyone. Answer
      // once per announcement cycle with our own side (nothing else) so it can
      // learn ours. The flag stops two tabs from replying to each other forever.
      if (!repliedRef.current) {
        repliedRef.current = true
        ch.postMessage(buildDoorMessage(sideRef.current))
      }
      const action = decideDoorAction(sideRef.current, data.side)
      if (action === 'toast') {
        if (safeSession.get(DOOR_TOAST_SHOWN_KEY) === '1') return
        safeSession.set(DOOR_TOAST_SHOWN_KEY, '1')
        setShowToast(true)
        window.clearTimeout(toastTimer.current)
        toastTimer.current = window.setTimeout(
          () => setShowToast(false),
          doorChannelContent.toastDurationMs,
        )
      } else if (action === 'title') {
        if (safeSession.get(DOOR_TITLE_SHOWN_KEY) === '1') return
        safeSession.set(DOOR_TITLE_SHOWN_KEY, '1')
        const previous = document.title
        document.title = doorChannelContent.otherRoomTitle
        doorChannelActiveRef.current = true
        const onFocus = (): void => {
          window.removeEventListener('focus', onFocus)
          doorChannelActiveRef.current = false
          // Skip if the tab-call title already restored the original title.
          if (document.title === doorChannelContent.otherRoomTitle) document.title = previous
          restoreTitle = undefined
        }
        window.addEventListener('focus', onFocus)
        restoreTitle = () => window.removeEventListener('focus', onFocus)
      }
    }

    ch.addEventListener('message', onMessage)
    return () => {
      ch.removeEventListener('message', onMessage)
      restoreTitle?.()
      window.clearTimeout(toastTimer.current)
    }
  }, [])

  // Announce this tab's side on mount and whenever it changes.
  useEffect(() => {
    getChannel()?.postMessage(buildDoorMessage(side))
  }, [side])

  return { showToast, dismissToast }
}
