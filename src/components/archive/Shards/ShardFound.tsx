import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PANELS } from '../../../content/archive/panels'
import type { PanelId } from '../../../content/archive/panels'
import { shardImage } from '../../../content/archive/windowShards'
import './ShardFound.css'

/* eslint-disable react-refresh/only-export-components -- the announce helper lives beside the overlay it drives */

/** Name of the window event that ShardTrigger fires when a new shard is found. */
export const SHARD_FOUND_EVENT = 'meridian:shard-found'

/** Total life of the overlay. Stays under the 1.5 s limit in bugfix.md 2.22. */
export const SHARD_FOUND_MS = 1400

/** Announce a newly found shard. Visual only; the counter's live region announces the count. */
export function announceShardFound(id: PanelId): void {
  window.dispatchEvent(new CustomEvent<PanelId>(SHARD_FOUND_EVENT, { detail: id }))
}

interface Flight {
  x: number
  y: number
}

/** Offset from the screen centre to the middle of the shard counter, or null if it is not on screen. */
function flightToCounter(): Flight | null {
  const counter = document.querySelector('.am-shard-counter')
  if (!counter) return null
  const rect = counter.getBoundingClientRect()
  if (rect.width === 0 && rect.height === 0) return null
  return {
    x: rect.left + rect.width / 2 - window.innerWidth / 2,
    y: rect.top + rect.height / 2 - window.innerHeight / 2,
  }
}

interface Showing {
  key: number
  id: PanelId
  flight: Flight | null
}

/**
 * Centre-screen pop-up for a shard that has just been found: the shard (about 220px) with a
 * gold-red glow that pulses once, its name, then a flight to the counter. Under reduced motion
 * it only fades in and out. It never takes pointer events and never blocks the count.
 */
export function ShardFound() {
  const reduce = useReducedMotion() ?? false
  const [showing, setShowing] = useState<Showing | null>(null)
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    let counter = 0
    const onFound = (event: Event) => {
      const id = (event as CustomEvent<PanelId>).detail
      counter += 1
      setImageFailed(false)
      setShowing({ key: counter, id, flight: flightToCounter() })
    }
    window.addEventListener(SHARD_FOUND_EVENT, onFound)
    return () => window.removeEventListener(SHARD_FOUND_EVENT, onFound)
  }, [])

  const activeKey = showing?.key
  useEffect(() => {
    if (activeKey === undefined) return
    const timer = window.setTimeout(() => setShowing(null), SHARD_FOUND_MS)
    return () => window.clearTimeout(timer)
  }, [activeKey])

  if (!showing) return null
  const panel = PANELS.find((p) => p.id === showing.id)
  const name = panel?.name ?? showing.id
  const total = SHARD_FOUND_MS / 1000
  const fly = !reduce && showing.flight !== null
  const flight = showing.flight ?? { x: 0, y: 0 }

  return (
    <div className="am-shard-found" data-testid="shard-found">
      <motion.div
        key={showing.key}
        className="am-shard-found__card"
        initial={{ opacity: 0, scale: 0.7, x: 0, y: 0 }}
        animate={
          reduce
            ? { opacity: [0, 1, 1, 0] }
            : fly
              ? {
                  opacity: [0, 1, 1, 0],
                  scale: [0.7, 1, 1, 0.12],
                  x: [0, 0, 0, flight.x],
                  y: [0, 0, 0, flight.y],
                }
              : { opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.9] }
        }
        transition={{ duration: total, times: [0, 0.25, 0.65, 1], ease: 'easeInOut' }}
      >
        {!imageFailed && (
          <img
            className="am-shard-found__image"
            src={shardImage(showing.id)}
            alt=""
            aria-hidden="true"
            width={220}
            onError={() => setImageFailed(true)}
          />
        )}
        <p className="am-shard-found__name">{name}</p>
      </motion.div>
    </div>
  )
}
