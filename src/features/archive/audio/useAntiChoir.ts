import { useEffect } from 'react'
import { ANTI_CHOIR_VOLUME } from './crossfade'
import { ANTI_CHOIR_SRC, startLoop } from './loopManager'
import { useSound } from './SoundContext'

/**
 * Loops the anti choir at 0.3 while sound can play. Pass `silent` on the
 * Daylight page, where nothing may play. Stops on mute, silent or unmount.
 */
export function useAntiChoir(silent = false): void {
  const { canPlay } = useSound()
  useEffect(() => {
    if (!canPlay || silent) return undefined
    const handle = startLoop(ANTI_CHOIR_SRC, ANTI_CHOIR_VOLUME)
    return () => handle?.stop()
  }, [canPlay, silent])
}
