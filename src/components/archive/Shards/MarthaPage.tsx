import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { MARTHA_CLUES, MARTHA_PAGE_COPY } from '../../../content/archive/marthaClues'
import type { MarthaClue } from '../../../content/archive/marthaClues'
import type { PanelId } from '../../../features/archive/rules/shatteredWindow'
import type { ClueState } from '../../../features/archive/rules/clueTimer'
import { useShards } from './ShardsContext'
import './MarthaPage.css'

export interface MarthaPageProps {
  onClose: () => void
}

type ClueStates = Record<PanelId, ClueState>

const CLUES_KEY = 'meridian.marthaClues'

/**
 * Clue progress is kept for the whole visit,
 * so a revealed hint stays revealed after the page is closed.
 */
function initialStates(now: number): ClueStates {
  let saved: Partial<ClueStates> = {}
  try {
    const raw = window.sessionStorage.getItem(CLUES_KEY)
    if (raw) saved = JSON.parse(raw) as Partial<ClueStates>
  } catch {
    saved = {}
  }
  const states = {} as ClueStates
  for (const clue of MARTHA_CLUES) {
    const s = saved[clue.id]
    states[clue.id] =
      s && (s.level === 1 || s.level === 2 || s.level === 3) && typeof s.levelShownAt === 'number'
        ? { level: s.level, levelShownAt: s.levelShownAt }
        : { level: 1, levelShownAt: now }
  }
  return states
}

function saveStates(states: ClueStates): void {
  try {
    window.sessionStorage.setItem(CLUES_KEY, JSON.stringify(states))
  } catch {
    // Storage unavailable: progress lasts only while the page is open.
  }
}


const BRIEF_KEY = 'meridian.marthaBriefSeen'

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'

/**
 * Martha's torn notebook page. Mounted only while open, so the 1s tick runs only
 * while open and is cleared on close. State is in React only and starts fresh on each open.
 */
export function MarthaPage({ onClose }: MarthaPageProps) {
  const { found } = useShards()
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const [states, setStates] = useState<ClueStates>(() => initialStates(Date.now()))
  useEffect(() => {
    saveStates(states)
  }, [states])
  // The brief shows until the player dismisses it, then stays hidden for the visit.
  const [showBrief, setShowBrief] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(BRIEF_KEY) !== '1'
    } catch {
      return true
    }
  })
  const openBrief = useCallback(() => {
    setShowBrief(true)
    dialogRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])
  const dismissBrief = useCallback(() => {
    setShowBrief(false)
    try {
      window.sessionStorage.setItem(BRIEF_KEY, '1')
    } catch {
      // Storage unavailable: the brief simply comes back next time.
    }
  }, [])

  // Move focus in, and return it to the opener on close.
  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    return () => opener?.focus()
  }, [])

  // Each tap reveals the next hint straight away. No waiting.
  const advance = useCallback((id: PanelId) => {
    setStates((prev) => {
      const s = prev[id]
      if (s.level >= 3) return prev
      return { ...prev, [id]: { level: s.level === 1 ? 2 : 3, levelShownAt: Date.now() } }
    })
  }, [])

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onClose()
      return
    }
    if (event.key !== 'Tab' || !dialogRef.current) return
    const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const unfound = MARTHA_CLUES.filter((clue) => !found.has(clue.id))

  return (
    <div className="am-martha__backdrop">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="am-martha"
        onKeyDown={onKeyDown}
      >
        <button
          ref={closeRef}
          type="button"
          className="am-martha__close"
          aria-label={MARTHA_PAGE_COPY.closeAriaLabel}
          onClick={onClose}
        >
          {MARTHA_PAGE_COPY.closeLabel}
        </button>
        <h2 id={titleId} className="am-martha__title">
          {MARTHA_PAGE_COPY.title}
        </h2>
        {showBrief && (
          <aside className="am-martha__brief" aria-label={MARTHA_PAGE_COPY.briefLabel}>
            <p className="am-martha__brief-label">{MARTHA_PAGE_COPY.briefLabel}</p>
            <p className="am-martha__byline">{MARTHA_PAGE_COPY.byline}</p>
            <p className="am-martha__brief-role">{MARTHA_PAGE_COPY.briefRole}</p>
            <p className="am-martha__intro">“{MARTHA_PAGE_COPY.intro}”</p>
            <button type="button" className="am-martha__brief-dismiss" onClick={dismissBrief}>
              {MARTHA_PAGE_COPY.briefDismiss}
            </button>
          </aside>
        )}
        {unfound.length === 0 && <p className="am-martha__done">{MARTHA_PAGE_COPY.allFound}</p>}
        <ul className="am-martha__list">
          {MARTHA_CLUES.map((clue) =>
            found.has(clue.id) ? (
              <li key={clue.id} className="am-martha__entry am-martha__entry--found">
                <s>{clue.name}</s> <span className="am-martha__found">({MARTHA_PAGE_COPY.foundSuffix})</span>
              </li>
            ) : (
              <ClueEntry key={clue.id} clue={clue} state={states[clue.id]} onAdvance={advance} />
            ),
          )}
        </ul>
        {!showBrief && (
          <button
            type="button"
            className="am-martha__help"
            aria-label={MARTHA_PAGE_COPY.briefShowAria}
            title={MARTHA_PAGE_COPY.briefLabel}
            onClick={openBrief}
          >
            ?
          </button>
        )}
      </div>
    </div>
  )
}

interface ClueEntryProps {
  clue: MarthaClue
  state: ClueState
  onAdvance: (id: PanelId) => void
}

function ClueEntry({ clue, state, onAdvance }: ClueEntryProps) {
  return (
    <li className="am-martha__entry">
      <p className="am-martha__riddle">{clue.riddle}</p>
      {state.level >= 2 && (
        <p className="am-martha__nudge">
          <span aria-hidden="true" className="am-martha__arrow">
            →{' '}
          </span>
          {clue.nudge}
        </p>
      )}
      {state.level >= 3 && (
        <p className="am-martha__place">
          <span aria-hidden="true" className="am-martha__arrow">
            →{' '}
          </span>
          {clue.place}
        </p>
      )}
      {state.level < 3 && (
        <button type="button" className="am-martha__hint" onClick={() => onAdvance(clue.id)}>
          {state.level === 1 ? MARTHA_PAGE_COPY.hintLabel : MARTHA_PAGE_COPY.showLabel}
        </button>
      )}
    </li>
  )
}
