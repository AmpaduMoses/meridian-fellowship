import { useEffect, useRef, useState } from 'react'
import type { ReactElement, RefObject } from 'react'
import { useReducedMotion } from 'framer-motion'
import {
  PUPIL_EDGE_BLUR_PX,
  PUPIL_MAX_OFFSET_PX,
  PUPIL_RADIUS_RATIO,
  PUPIL_REST,
  clampedLerpStep,
} from './pupilMath'
import { acquirePupilInput, pupilInput, releasePupilInput } from './pupilInput'

export interface PupilOverlayProps {
  /** The element wrapping the Elias_Portrait image; the overlay is sized from it. */
  containerRef: RefObject<HTMLElement | null>
}

/** Pointer is treated as idle (pupils return to rest) after this long. */
const IDLE_MS = 2500

interface Size {
  w: number
  h: number
}

export function PupilOverlay({ containerRef }: PupilOverlayProps): ReactElement | null {
  const reduce = useReducedMotion() ?? false
  const [size, setSize] = useState<Size>({ w: 0, h: 0 })
  const leftRef = useRef<SVGGElement>(null)
  const rightRef = useRef<SVGGElement>(null)

  // Measure the portrait container.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      setSize((prev) => (prev.w === r.width && prev.h === r.height ? prev : { w: r.width, h: r.height }))
    }
    measure()
    if (typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [containerRef])

  // Animation loop, gated by visibility and reduced motion.
  useEffect(() => {
    const el = containerRef.current
    if (reduce || !el || typeof IntersectionObserver === 'undefined') return

    acquirePupilInput()
    let raf = 0
    let running = false
    const cur = { x: 0, y: 0 }

    const apply = () => {
      const t = `translate(${cur.x.toFixed(3)}px, ${cur.y.toFixed(3)}px)`
      if (leftRef.current) leftRef.current.style.transform = t
      if (rightRef.current) rightRef.current.style.transform = t
    }

    const frame = () => {
      raf = 0
      if (!running) return
      const now = performance.now()
      const rect = el.getBoundingClientRect()
      const max = PUPIL_MAX_OFFSET_PX
      let tx = 0
      let ty = 0
      const pointerLive = pupilInput.pointer !== null && now - pupilInput.pointerAt < IDLE_MS
      const tiltLive = pupilInput.tilt !== null && now - pupilInput.tiltAt < IDLE_MS
      if (pointerLive && pupilInput.pointer && (!tiltLive || pupilInput.pointerAt >= pupilInput.tiltAt)) {
        // Direction from the midpoint between the pupils to the cursor.
        const cx = rect.left + ((PUPIL_REST.left.x + PUPIL_REST.right.x) / 2) * rect.width
        const cy = rect.top + ((PUPIL_REST.left.y + PUPIL_REST.right.y) / 2) * rect.height
        const dx = pupilInput.pointer.x - cx
        const dy = pupilInput.pointer.y - cy
        const len = Math.hypot(dx, dy)
        if (len > 0) {
          const mag = Math.min(max, len / 40)
          tx = (dx / len) * mag
          ty = (dy / len) * mag
        }
      } else if (tiltLive && pupilInput.tilt) {
        tx = pupilInput.tilt.x * max
        ty = pupilInput.tilt.y * max
      }
      cur.x = clampedLerpStep(cur.x, tx)
      cur.y = clampedLerpStep(cur.y, ty)
      apply()
      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const io = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1]
      if (entry && entry.isIntersecting) start()
      else stop()
    })
    io.observe(el)

    return () => {
      io.disconnect()
      stop()
      releasePupilInput()
      cur.x = 0
      cur.y = 0
      apply()
    }
  }, [containerRef, reduce])

  if (size.w <= 0 || size.h <= 0) return null

  const r = PUPIL_RADIUS_RATIO * size.w
  const pupils = [
    { key: 'left', ref: leftRef, ...PUPIL_REST.left },
    { key: 'right', ref: rightRef, ...PUPIL_REST.right },
  ] as const

  return (
    <div
      aria-hidden="true"
      role="presentation"
      className="pupil-overlay"
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      <svg
        width={size.w}
        height={size.h}
        viewBox={`0 0 ${size.w} ${size.h}`}
        style={{ display: 'block', overflow: 'visible' }}
        focusable="false"
      >
        <defs>
          <filter id="pupil-soft-edge" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={PUPIL_EDGE_BLUR_PX} />
          </filter>
        </defs>
        {pupils.map((p) => (
          <g key={p.key} ref={p.ref} style={{ willChange: 'transform' }}>
            <circle
              data-pupil={p.key}
              cx={p.x * size.w}
              cy={p.y * size.h}
              r={r}
              fill="#050304"
              filter="url(#pupil-soft-edge)"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
