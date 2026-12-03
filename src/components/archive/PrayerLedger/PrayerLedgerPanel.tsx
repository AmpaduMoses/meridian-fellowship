import { useState } from 'react'
import { prayerLedgerContent as copy } from '../../../content/archive/prayerLedger'
import { ledgerNoteKind } from '../../../features/prayer/ledgerNote'
import { readPrayer } from '../../../features/prayer/prayerStorage'
import { readAnswers } from '../../../features/registration/storage'
import { LabelledField } from '../LabelledField/LabelledField'
import './PrayerLedgerPanel.css'

/**
 * Archive payoff for the prayer request. Reads the saved prayer once.
 * Renders nothing when the player left no prayer.
 */
export function PrayerLedgerPanel() {
  const [prayer] = useState(readPrayer)
  const [kind] = useState(() => ledgerNoteKind(readAnswers()?.livesAlone))
  if (!prayer) return null
  return (
    <div className="am-prayer-ledger">
      <article className="am-paper am-prayer-ledger__paper">
        <p className="am-corr__ledger-title">{copy.title}</p>
        <LabelledField label={copy.prayerLabel} value={prayer.text} />
        <LabelledField label={copy.firstNameLabel} value={prayer.firstName ?? copy.noFirstName} />
        <LabelledField
          label={copy.noteLabel}
          value={copy.notes[kind]}
          className="am-prayer-ledger__note"
        />
      </article>
    </div>
  )
}

export default PrayerLedgerPanel
