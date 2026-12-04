import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { failNoteContent } from '../../content/failNote'
import { archivePath } from '../../features/archive/routes'
import { readPrayer } from '../../features/prayer/prayerStorage'
import { isBound, readFirstName } from '../../features/registration/storage'
import { safeSession } from '../../features/storage/safeStorage'
import { buildLookAroundList, type LookAroundItem } from './lookAround'
import './FailNote.css'

export const FAIL_NOTE_CLOSED_KEY = 'meridian.failNoteClosed'
const HIGHLIGHT_CLASS = 'fail-note-highlight'

const SCROLL_TARGETS: Readonly<Record<string, string>> = {
  'scroll-testimonial': '#testimonials .testimonials__card--bound',
  'scroll-members': '#members',
  'scroll-vigil': '#gatherings',
}

const SCROLL_FALLBACKS: Readonly<Record<string, string>> = {
  'scroll-testimonial': '#testimonials',
}

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

function shouldShow(): boolean {
  return isBound() && !safeSession.get(FAIL_NOTE_CLOSED_KEY)
}

/**
 * Calm note for a bound player on the Homepage. Appears after a delay, lists what
 * changed, and links to Daylight and The Way Out. Not a dialog: no focus trap.
 */
export function FailNote(): React.ReactElement | null {
  const [eligible, setEligible] = useState<boolean>(shouldShow)
  const [visible, setVisible] = useState(false)
  const [firstName] = useState<string>(() => readFirstName() ?? '')
  const [hasPrayer] = useState<boolean>(() => readPrayer() !== undefined)
  const navigate = useNavigate()
  const highlightTimer = useRef<number | undefined>(undefined)
  const highlighted = useRef<Element | null>(null)

  useEffect(() => {
    if (!eligible) return undefined
    const id = window.setTimeout(() => setVisible(true), failNoteContent.delayMs)
    return () => window.clearTimeout(id)
  }, [eligible])

  const clearHighlight = useCallback((): void => {
    window.clearTimeout(highlightTimer.current)
    highlighted.current?.classList.remove(HIGHLIGHT_CLASS)
    highlighted.current = null
  }, [])

  useEffect(() => clearHighlight, [clearHighlight])

  const items = useMemo(() => buildLookAroundList(hasPrayer), [hasPrayer])

  const scrollTo = useCallback(
    (action: string): void => {
      const el =
        document.querySelector(SCROLL_TARGETS[action]) ??
        (SCROLL_FALLBACKS[action] ? document.querySelector(SCROLL_FALLBACKS[action]) : null)
      if (!el) return
      const reduce = prefersReducedMotion()
      el.scrollIntoView?.({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      clearHighlight()
      el.classList.add(HIGHLIGHT_CLASS)
      highlighted.current = el
      highlightTimer.current = window.setTimeout(clearHighlight, failNoteContent.highlightMs)
    },
    [clearHighlight],
  )

  const onItem = (item: LookAroundItem) => (event: React.MouseEvent): void => {
    event.preventDefault()
    if (item.action === 'open-prayer') void navigate('/prayer')
    else scrollTo(item.action)
  }

  const hrefFor = (item: LookAroundItem): string => {
    if (item.action === 'open-prayer') return '/prayer'
    return SCROLL_TARGETS[item.action].split(' ')[0]
  }

  const close = (): void => {
    safeSession.set(FAIL_NOTE_CLOSED_KEY, 'true')
    setVisible(false)
    setEligible(false)
  }

  if (!eligible) return null

  return (
    <aside
      className="fail-note"
      data-visible={visible}
      hidden={!visible}
      aria-labelledby="fail-note-heading"
    >
      <button type="button" className="fail-note__close" onClick={close} aria-label={failNoteContent.closeLabel}>
        <X size={18} aria-hidden="true" />
      </button>
      <h2 id="fail-note-heading" className="fail-note__heading">
        {failNoteContent.heading}
      </h2>
      <p className="fail-note__lead">{failNoteContent.lead(firstName)}</p>
      <p className="fail-note__list-heading">{failNoteContent.lookAroundHeading}</p>
      <ul className="fail-note__list">
        {items.map((item) => (
          <li key={item.id}>
            <a className="fail-note__link" href={hrefFor(item)} onClick={onItem(item)}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="fail-note__actions">
        <Link className="fail-note__primary" to={archivePath('daylight')}>
          {failNoteContent.primaryLabel}
        </Link>
        <Link className="fail-note__secondary" to={archivePath('way-out')}>
          {failNoteContent.secondaryLabel}
        </Link>
      </div>
    </aside>
  )
}

export default FailNote
