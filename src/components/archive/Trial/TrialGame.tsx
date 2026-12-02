import { useState } from 'react'
import type { ReactNode } from 'react'
import type { TrialId } from '../../../content/archive/trials'
import { TRIAL_UI_COPY } from '../../../content/archive/trials'
import './TrialGame.css'

export interface TrialGameProps {
  readonly owner: TrialId
  /** Progress label, e.g. "Question 2 of 5". */
  readonly progress: string
  readonly question: string
  readonly options: readonly string[]
  readonly onAnswer: (index: number) => void
  /** Assertive live-region text ("Ji-hyun has noticed you."). */
  readonly alert?: string
  /** Polite live-region text ("The door opens.", "Yes… almost."). */
  readonly status?: string
  /** Optional KJV text per option, shown in a note region on hover or focus. */
  readonly referenceTexts?: Readonly<Record<string, string>>
  /** Rendered under the status text (links). */
  readonly children?: ReactNode
}

export function TrialGame({
  owner,
  progress,
  question,
  options,
  onAnswer,
  alert,
  status,
  referenceTexts,
  children,
}: TrialGameProps) {
  const [shown, setShown] = useState<string | null>(null)
  const note = shown !== null && referenceTexts ? referenceTexts[shown] : undefined

  return (
    <div className={`am-trial am-trial--${owner}`}>
      <p className="am-trial__progress">{progress}</p>
      <h2 className="am-trial__question">{question}</h2>
      <div className="am-trial__options" role="group" aria-label={TRIAL_UI_COPY.optionsLabel}>
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            className="am-trial__option"
            onClick={() => onAnswer(index)}
            onMouseEnter={() => setShown(option)}
            onMouseLeave={() => setShown(null)}
            onFocus={() => setShown(option)}
            onBlur={() => setShown(null)}
          >
            {option}
          </button>
        ))}
      </div>
      {referenceTexts && (
        <p className="am-trial__reference" aria-live="off">
          {note && (
            <>
              <span className="am-trial__reference-label">{TRIAL_UI_COPY.referenceNoteLabel}: </span>
              {note}
            </>
          )}
        </p>
      )}
      <p className="am-trial__alert" role="alert" aria-live="assertive">
        {alert ?? ''}
      </p>
      <p className="am-trial__status" role="status" aria-live="polite">
        {status ?? ''}
      </p>
      {children}
    </div>
  )
}
