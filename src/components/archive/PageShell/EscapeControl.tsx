import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { A11Y_LABELS, ESCAPE_BLOCKED, ESCAPE_HREF } from '../../../content/archive/shell'
import { hasProgress } from '../../../features/archive/progress'
import { archivePath } from '../../../features/archive/routes'
import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import { useShards } from '../Shards/ShardsContext'
import './PageShell.css'

/**
 * Judge mode: `?demo=1` sends Escape straight to the church. Nothing is
 * recorded and no progress flag is set. See docs/reveal-notes.md.
 */
function isDemoMode(search: string): boolean {
  return new URLSearchParams(search).get('demo') === '1'
}

/**
 * Always-visible Escape control. A button, not a link to the church:
 * - Mirror Room passed: goes to Daylight (or the church if already there).
 * - Window whole: goes to the Way Out.
 * - Otherwise: explains that the door is gone and shows the shard count.
 */
export function EscapeControl() {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { found } = useShards()
  const { recovered, total, restored } = windowProgress(found)
  const [blocked, setBlocked] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setBlocked(false)
    buttonRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!blocked) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [blocked, close])

  const handleClick = () => {
    if (isDemoMode(search)) {
      void navigate(ESCAPE_HREF)
    } else if (hasProgress('mirrorPassed')) {
      void navigate(pathname === archivePath('daylight') ? ESCAPE_HREF : archivePath('daylight'))
    } else if (restored) {
      void navigate(archivePath('way-out'))
    } else {
      setBlocked(true)
    }
  }

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="am-float am-escape"
        aria-label={A11Y_LABELS.escape}
        onClick={handleClick}
      >
        {A11Y_LABELS.escapeVisible}
      </button>
      {blocked && (
        <div role="alertdialog" aria-modal="false" aria-labelledby="am-escape-title" className="am-escape-panel">
          <p id="am-escape-title" className="am-escape-panel__title">
            {ESCAPE_BLOCKED.title}
          </p>
          <p className="am-escape-panel__text">{ESCAPE_BLOCKED.text}</p>
          <p className="am-escape-panel__count" aria-label={`${ESCAPE_BLOCKED.countLabel}: ${recovered} of ${total}`}>
            {recovered} of {total}
          </p>
          <button ref={closeRef} type="button" className="am-escape-panel__close" onClick={close}>
            {ESCAPE_BLOCKED.closeLabel}
          </button>
        </div>
      )}
    </>
  )
}
