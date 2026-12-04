import { useRef } from 'react'
import type { ReactElement } from 'react'
import { PupilOverlay } from './PupilOverlay'

import { isEliasPortrait } from './isEliasPortrait'

/**
 * Sized to its positioned parent (the image opening) and carries the pupils.
 * Renders nothing unless `src` is the Elias portrait, so it can be mounted
 * unconditionally next to any portrait.
 */
export function PupilLayer({ src }: { src: string | undefined }): ReactElement | null {
  const ref = useRef<HTMLSpanElement>(null)
  if (!isEliasPortrait(src)) return null
  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, display: 'block', pointerEvents: 'none' }}
    >
      <PupilOverlay containerRef={ref} />
    </span>
  )
}
