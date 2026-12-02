import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Sigil } from '../Ornaments'
import { PENTAGRAM_LABELS, PENTAGRAM_LOADER } from '../../../content/archive/pentagramLoader'
import { pentagramStrokes, pentagramVertices } from './pentagram'
import './PentagramLoader.css'

const CX = 50
const CY = 50
const R = 32
const VERTICES = pentagramVertices(CX, CY, R)
const STROKES = pentagramStrokes(VERTICES)
/** Label for vertex k: Elias Wren (last) at the bottom vertex, the rest in order after it. */
const labelFor = (k: number): string => PENTAGRAM_LABELS[(k + 4) % 5]
/** Fade time (ms) from pentagram to sigil. Keep in step with the CSS. */
const SETTLE_MS = 700

export interface PentagramLoaderProps {
  /** When true the pentagram settles into the sigil. */
  done?: boolean
  /** Visible status text, also the accessible name. */
  label?: string
  /** Width and height in px. */
  size?: number
  /** Time (ms) the star takes to draw itself. */
  duration?: number
  onSettled?: () => void
  className?: string
}

export function PentagramLoader({
  done = false,
  label = PENTAGRAM_LOADER.defaultLabel,
  size = 160,
  duration = 2000,
  onSettled,
  className,
}: PentagramLoaderProps) {
  const reduce = useReducedMotion() ?? false
  const settledRef = useRef(onSettled)
  useEffect(() => {
    settledRef.current = onSettled
  }, [onSettled])

  useEffect(() => {
    if (!done) return
    if (reduce) {
      settledRef.current?.()
      return
    }
    const id = window.setTimeout(() => settledRef.current?.(), SETTLE_MS)
    return () => window.clearTimeout(id)
  }, [done, reduce])

  const per = duration / STROKES.length
  const style = { '--pl-size': `${size}px`, '--pl-settle': `${SETTLE_MS}ms` } as CSSProperties

  return (
    <div
      className={['am-pentagram-loader', className].filter(Boolean).join(' ')}
      role="status"
      aria-label={label}
      data-done={done ? 'true' : 'false'}
      data-reduced={reduce ? 'true' : 'false'}
      style={style}
    >
      <div className="am-pentagram-loader__stage">
        <svg
          className="am-pentagram-loader__star"
          viewBox="-14 6 128 96"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          {STROKES.map((d, i) => (
            <path
              key={d}
              d={d}
              pathLength={1}
              className="am-pentagram-loader__stroke"
              style={{ animationDuration: `${per}ms`, animationDelay: `${i * per}ms` }}
            />
          ))}
          {VERTICES.map((v, k) => {
            const dx = v.x - CX
            const anchor = Math.abs(dx) < 1 ? 'middle' : dx < 0 ? 'end' : 'start'
            const lx = v.x + (Math.abs(dx) < 1 ? 0 : dx < 0 ? -3 : 3)
            const ly = v.y + (k === 0 ? 7 : -2.5)
            return (
              <text
                key={k}
                x={lx}
                y={ly}
                textAnchor={anchor}
                className="am-pentagram-loader__point"
                style={{ animationDelay: `${(k + 1) * 0.15 * (duration / 2000)}s` }}
              >
                {labelFor(k)}
              </text>
            )
          })}
        </svg>
        <Sigil className="am-pentagram-loader__sigil" />
      </div>
      <p className="am-pentagram-loader__text">{label}</p>
    </div>
  )
}
