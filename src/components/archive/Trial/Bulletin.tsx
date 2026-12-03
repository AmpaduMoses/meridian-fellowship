import type { TrialId } from '../../../content/archive/trials'
import './Bulletin.css'

export interface BulletinProps {
  readonly owner: TrialId
  /** 1-based question number. */
  readonly number: number
}

/** Case number for the investigator, zero-padded to two digits: Q-03. */
function caseNumber(n: number): string {
  return `Q-${String(n).padStart(2, '0')}`
}

function FoxgloveBell() {
  return (
    <svg
      className="am-bulletin__ornament am-bulletin__ornament--bell"
      viewBox="0 0 24 28"
      width="20"
      height="24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2 C12 5 11 6 10 7" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M5 20 C6 12 8 8 12 7 C16 8 18 12 19 20 C17 22 7 22 5 20 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="16" r="0.9" fill="currentColor" />
      <circle cx="14" cy="17" r="0.9" fill="currentColor" />
      <circle cx="12" cy="13" r="0.8" fill="currentColor" />
    </svg>
  )
}

function BiroTick() {
  return (
    <svg
      className="am-bulletin__ornament am-bulletin__ornament--tick"
      viewBox="0 0 26 26"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M3.5 4.2 L21.8 3.6 L22.4 21.5 L4.1 22.3 L3.2 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 13.5 L11 18.5 L21 5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Numbered bulletin header. The ornament is decorative; the question stays in the h2. */
export function Bulletin({ owner, number }: BulletinProps) {
  return (
    <p className={`am-bulletin am-bulletin--${owner}`}>
      {owner === 'lucia' && <FoxgloveBell />}
      {owner === 'martha' && <BiroTick />}
      {owner === 'investigator' && (
        <span className="am-bulletin__ornament am-bulletin__ornament--square" aria-hidden="true">
          ■
        </span>
      )}
      <span className="am-bulletin__number">
        {owner === 'investigator' ? caseNumber(number) : number}
      </span>
    </p>
  )
}
