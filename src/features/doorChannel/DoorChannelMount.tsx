import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { doorChannelContent } from '../../content/doorChannel'
import { readPlayerName, readStoredFullName } from '../archive/playerName'
import { useDoorChannel, type Side } from './useDoorChannel'
import './DoorToast.css'

const TYPE_INTERVAL_MS = 45

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** First name only, never the full name. */
function firstNameOf(): string | undefined {
  const first = readPlayerName() ?? readStoredFullName()
  const word = first?.trim().split(/\s+/)[0]
  return word !== undefined && word.length > 0 ? word : undefined
}

interface DoorToastProps {
  readonly text: string
}

/** Red typewriter line. Under reduced motion the full line fades in instead. */
export function DoorToast({ text }: DoorToastProps) {
  const reduced = prefersReducedMotion()
  const [count, setCount] = useState(reduced ? text.length : 0)

  useEffect(() => {
    if (reduced) return undefined
    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= text.length) {
          window.clearInterval(id)
          return n
        }
        return n + 1
      })
    }, TYPE_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [reduced, text])

  return (
    <div className={`door-toast${reduced ? ' door-toast--fade' : ''}`} role="status">
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className="door-toast__sr">{text}</span>
    </div>
  )
}

/** Mounts the channel for the current route and shows the toast on the archive side. */
export function DoorChannelMount() {
  const { pathname } = useLocation()
  const side: Side = pathname.startsWith('/antimeridian') ? 'dark' : 'light'
  const { showToast } = useDoorChannel(side)
  if (!showToast || side !== 'dark') return null
  const name = firstNameOf()
  if (name === undefined) return null
  return <DoorToast text={doorChannelContent.toastLine(name)} />
}

export default DoorChannelMount
