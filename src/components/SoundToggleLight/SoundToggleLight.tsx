import { Volume2, VolumeX } from 'lucide-react'
import { A11Y_LABELS } from '../../content/archive/shell'
import { useSound } from '../../features/archive/audio/SoundContext'
import './SoundToggleLight.css'

/** Small always-visible sound switch for the light side and the Reveal. */
export function SoundToggleLight() {
  const { enabled, toggle } = useSound()
  const label = enabled ? A11Y_LABELS.soundOn : A11Y_LABELS.soundOff
  const Icon = enabled ? Volume2 : VolumeX
  return (
    <button
      type="button"
      className="sound-toggle-light"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={A11Y_LABELS.soundToggleAction}
      title={label}
    >
      <Icon size={18} aria-hidden="true" />
      <span className="sound-toggle-light__text">{label}</span>
    </button>
  )
}
