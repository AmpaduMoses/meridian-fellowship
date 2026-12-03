import { useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

export interface RunawayButtonProps {
  label: string
  /** Called when the button is focused by keyboard: focus moves elsewhere. */
  onFocusRedirect: () => void
  className?: string
}

interface Spot {
  x: number
  y: number
}

/** Where the button can jump to, as fractions of the free space beside it. */
const SPOTS: readonly Spot[] = [
  { x: -1, y: -0.6 },
  { x: 1, y: 0.7 },
  { x: -0.7, y: 1 },
  { x: 0.9, y: -0.8 },
  { x: -1, y: 0.5 },
  { x: 0.5, y: -1 },
]

/** How far (px) the button may travel from its resting place. */
const REACH_X = 120
const REACH_Y = 56
/** The pointer gets this close and the button leaves. */
const DANGER_PX = 90

/**
 * The "No" button on the last question. It runs away from the cursor (and
 * slides away when tapped), so it can never be chosen. Keyboard focus on it
 * moves to `onFocusRedirect`. It does nothing when activated.
 */
export function RunawayButton({ label, onFocusRedirect, className }: RunawayButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [spot, setSpot] = useState<number>(-1)
  const [offset, setOffset] = useState<Spot>({ x: 0, y: 0 })

  const runAway = (pointer?: { x: number; y: number }) => {
    const rect = ref.current?.getBoundingClientRect()
    let next = (spot + 1) % SPOTS.length
    if (pointer && rect) {
      const cx = rect.left + rect.width / 2 - offset.x
      const cy = rect.top + rect.height / 2 - offset.y
      // Pick the spot farthest from the pointer.
      let best = -1
      let bestDistance = -1
      SPOTS.forEach((candidate, index) => {
        if (index === spot) return
        const dx = cx + candidate.x * REACH_X - pointer.x
        const dy = cy + candidate.y * REACH_Y - pointer.y
        const distance = dx * dx + dy * dy
        if (distance > bestDistance) {
          best = index
          bestDistance = distance
        }
      })
      if (best >= 0) next = best
    }
    const target = SPOTS[next] ?? SPOTS[0]
    setSpot(next)
    setOffset({ x: target.x * REACH_X, y: target.y * REACH_Y })
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const dx = event.clientX - (rect.left + rect.width / 2)
    const dy = event.clientY - (rect.top + rect.height / 2)
    if (Math.hypot(dx, dy) < DANGER_PX + rect.width / 2) runAway({ x: event.clientX, y: event.clientY })
  }

  return (
    <button
      ref={ref}
      type="button"
      className={className}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      onPointerEnter={(event) => runAway({ x: event.clientX, y: event.clientY })}
      onPointerMove={onPointerMove}
      onPointerDown={(event) => {
        // Touch: slide away when tapped.
        event.preventDefault()
        runAway({ x: event.clientX, y: event.clientY })
      }}
      onClick={(event) => {
        event.preventDefault()
        runAway()
      }}
      onFocus={onFocusRedirect}
    >
      {label}
    </button>
  )
}
