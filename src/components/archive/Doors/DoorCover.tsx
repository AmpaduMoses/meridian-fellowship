import { useState } from 'react'
import type { ReactElement } from 'react'
import type { TrialDoor, TrialId } from '../../../content/archive/trials'
import { InvestigatorCover, LuciaCover, MarthaCover } from './Covers'
import './DoorCover.css'

const FALLBACKS: Record<TrialId, () => ReactElement> = {
  lucia: LuciaCover,
  martha: MarthaCover,
  investigator: InvestigatorCover,
}

interface DoorCoverProps {
  readonly door: TrialDoor
}

/**
 * The face of a door on the Way Out hub. Shows the cover photo; if it fails to load,
 * swaps to an SVG fallback. The text sits over a dark gradient scrim for contrast.
 * Decorative: the surrounding link carries the accessible name (e.g. "Door 1").
 */
export function DoorCover({ door }: DoorCoverProps) {
  const [failed, setFailed] = useState(false)
  const Fallback = FALLBACKS[door.id]

  return (
    <span className={`am-door-cover am-door-cover--${door.id}`} data-fallback={failed ? 'true' : 'false'}>
      {failed ? (
        <Fallback />
      ) : (
        <img
          className="am-door-cover__img"
          src={door.coverImage}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      <span className="am-door-cover__scrim" aria-hidden="true" />
      <span className="am-door-cover__number">{door.number}</span>
      <span className={`am-door-cover__text am-door-cover__text--${door.id}`}>{door.coverText}</span>
    </span>
  )
}
