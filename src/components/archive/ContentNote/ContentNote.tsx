/**
 * ContentNote: one-time modal content note. Continue is the only way to
 * dismiss it (Escape does not). The choice is remembered in sessionStorage.
 * The caller is responsible for making the page behind it inert.
 */
import React, { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { CONTENT_NOTE } from '../../../content/archive/shell'
import './ContentNote.css'

export interface ContentNoteProps {
  onContinue: () => void
}

export function ContentNote({ onContinue }: ContentNoteProps): React.ReactElement {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const textId = useId()

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    buttonRef.current?.focus()

    // Continue is the only focusable control, so Tab stays on it.
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === 'Tab') {
        e.preventDefault()
        buttonRef.current?.focus()
      } else if (e.key === 'Escape') {
        e.preventDefault()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      opener?.focus()
    }
  }, [])

  return createPortal(
    <div className="am-root am-modal-host">
      <div className="content-note">
        <div
          className="content-note__dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={textId}
        >
          <h2 id={titleId} className="content-note__title">
            {CONTENT_NOTE.title}
          </h2>
          <p id={textId} className="content-note__text">
            {CONTENT_NOTE.text}
          </p>
          <button ref={buttonRef} type="button" className="content-note__button" onClick={onContinue}>
            {CONTENT_NOTE.continueLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ContentNote
