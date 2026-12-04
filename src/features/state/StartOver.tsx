import { useEffect, useRef, useState } from 'react'
import { startOverContent as copy } from '../../content/startOver'
import { startOver } from './gameState'
import './StartOver.css'

/** A quiet "Start over" link with an inline confirm step. */
export function StartOver({ className = '' }: { className?: string }) {
  const [asking, setAsking] = useState(false)
  const confirmRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (asking) confirmRef.current?.focus()
  }, [asking])

  if (!asking) {
    return (
      <div className={`start-over ${className}`.trim()}>
        <button ref={openerRef} type="button" className="start-over__link" onClick={() => setAsking(true)}>
          {copy.label}
        </button>
      </div>
    )
  }

  return (
    <div className={`start-over start-over--asking ${className}`.trim()} role="group" aria-label={copy.label}>
      <p className="start-over__text">{copy.confirmText}</p>
      <div className="start-over__actions">
        <button ref={confirmRef} type="button" className="start-over__confirm" onClick={startOver}>
          {copy.confirmLabel}
        </button>
        <button type="button" className="start-over__link" onClick={() => setAsking(false)}>
          {copy.cancelLabel}
        </button>
      </div>
    </div>
  )
}
