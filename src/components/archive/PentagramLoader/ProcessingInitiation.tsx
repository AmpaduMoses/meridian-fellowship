import { useEffect, useRef } from 'react'
import { PentagramLoader } from './PentagramLoader'
import { PENTAGRAM_LOADER } from '../../../content/archive/pentagramLoader'

export interface ProcessingInitiationProps {
  onDone: () => void
  /** Milliseconds before onDone is called. */
  duration?: number
  size?: number
}

/**
 * The "processing your initiation" moment shown after the Reveal. Draws the
 * pentagram for `duration` ms, then calls onDone. With reduced motion the star
 * is static; onDone still fires after the same time so the status is announced.
 */
export function ProcessingInitiation({
  onDone,
  duration = PENTAGRAM_LOADER.processingMs,
  size = 200,
}: ProcessingInitiationProps) {
  const doneRef = useRef(onDone)
  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])

  useEffect(() => {
    const id = window.setTimeout(() => doneRef.current(), duration)
    return () => window.clearTimeout(id)
  }, [duration])

  return <PentagramLoader label={PENTAGRAM_LOADER.processing} duration={duration} size={size} />
}
