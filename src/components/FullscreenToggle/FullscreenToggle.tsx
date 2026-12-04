import { useEffect, useState } from 'react'
import { Maximize2, Minimize2 } from 'lucide-react'
import { fullscreenHintContent as copy } from '../../content/fullscreenHint'
import { canGoFullscreen, inFullscreen, toggleFullscreen } from '../../features/fullscreen/fullscreen'
import './FullscreenToggle.css'

/**
 * Always-visible full screen switch for the light side, sitting just above the
 * sound switch. Icon only on phones. Hidden where the browser cannot go full screen.
 */
export function FullscreenToggle() {
  const [supported] = useState(canGoFullscreen)
  const [active, setActive] = useState(inFullscreen)

  useEffect(() => {
    const onChange = (): void => setActive(inFullscreen())
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('webkitfullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('webkitfullscreenchange', onChange)
    }
  }, [])

  if (!supported) return null
  const label = active ? copy.toggleExit : copy.toggleEnter
  const Icon = active ? Minimize2 : Maximize2
  return (
    <button
      type="button"
      className="fullscreen-toggle"
      onClick={toggleFullscreen}
      aria-pressed={active}
      aria-label={label}
      title={label}
    >
      <Icon size={18} aria-hidden="true" />
      <span className="fullscreen-toggle__text">{label}</span>
    </button>
  )
}

export default FullscreenToggle
