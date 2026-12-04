import { useEffect } from 'react'
import { LIGHT_CHOIR_VOLUME } from './crossfade'
import { LIGHT_CHOIR_SRC, startLoop } from './loopManager'
import { useSound } from './SoundContext'

/**
 * Loops the light choir at 0.25 while sound can play, that is after the
 * player's first click and while unmuted. Stops on mute or unmount.
 */
export function useLightChoir(): void {
  const { canPlay } = useSound()
  useEffect(() => {
    if (!canPlay) return undefined
    const handle = startLoop(LIGHT_CHOIR_SRC, LIGHT_CHOIR_VOLUME)
    return () => handle?.stop()
  }, [canPlay])
}
