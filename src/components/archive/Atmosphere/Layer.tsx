import type { ReactNode } from 'react'
import { cx } from './seed'
import './Atmosphere.css'

export interface AtmosphereLayerProps {
  children: ReactNode
  className?: string
}

/**
 * A decorative layer that fills its host, sits behind the host's content, ignores the pointer and
 * is hidden from assistive tech. The host needs the `am-atmo-host` class (relative and isolated).
 * Overflow is clipped here, so wide marks can never cause horizontal scrolling.
 */
export function AtmosphereLayer({ children, className }: AtmosphereLayerProps) {
  return (
    <div className={cx('am-atmo-layer', className)} aria-hidden="true">
      {children}
    </div>
  )
}
