import { useSound } from '../../../features/archive/audio/SoundContext'
import { A11Y_LABELS } from '../../../content/archive/shell'
import './PageShell.css'

/** Always-visible sound switch. A native button, so it is keyboard operable. */
export function SoundToggle() {
  const { enabled, toggle } = useSound()
  const label = enabled ? A11Y_LABELS.soundOn : A11Y_LABELS.soundOff
  return (
    <button
      type="button"
      className="am-float am-sound-toggle"
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={A11Y_LABELS.soundToggleAction}
      title={label}
    >
      {label}
    </button>
  )
}
