import { useState } from 'react'
import type { ReactNode } from 'react'
import type { TrialId } from '../../../content/archive/trials'
import { TRIAL_UI_COPY } from '../../../content/archive/trials'
import { BLOOD_PRESETS } from '../../../content/archive/blood'
import type { BloodPlacement } from '../../../content/archive/blood'
import type { DreadLineResult } from '../../../features/archive/rules/dreadLines'
import { AtmosphereLayer, BloodAsset, Fingerprint } from '../Atmosphere'
import { Bulletin } from './Bulletin'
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
  /** 1-based question number for the Bulletin header. */
  readonly questionNumber?: number
  /** Total questions in this trial. */
  readonly total?: number
  /** Returns to the doors. The back button renders only when given. */
  readonly onBack?: () => void
  /** Dread line for this question (Martha and the investigator only). */
  readonly dreadLine?: DreadLineResult | null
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
  questionNumber,
  total,
  onBack,
  dreadLine,
  children,
}: TrialGameProps) {
  const [shown, setShown] = useState<string | null>(null)
  const note = shown !== null && referenceTexts ? referenceTexts[shown] : undefined

  const heavy = owner === 'lucia'

  return (
    <div className={`am-trial am-trial--${owner}${owner === 'martha' ? '' : ' am-atmo-host'}`}>
      {owner !== 'martha' && (
        <AtmosphereLayer>
          {BLOOD_PRESETS[owner].map((b: BloodPlacement) => (
            <BloodAsset
              key={`${b.kind}-${b.rotate}`}
              kind={b.kind}
              className={'position' in b ? `am-blood--${b.position}` : undefined}
              rotate={b.rotate}
              scale={b.scale}
            />
          ))}
          <Fingerprint
            className="am-trial-print"
            seed={owner === 'lucia' ? 2 : 6}
            opacity={heavy ? 0.85 : 0.4}
          />
        </AtmosphereLayer>
      )}
      {onBack && (
        <button type="button" className="am-trial__back" onClick={onBack}>
          {TRIAL_UI_COPY.backLabel}
        </button>
      )}
      {questionNumber !== undefined && <Bulletin owner={owner} number={questionNumber} />}
      <p className="am-trial__progress" data-total={total}>
        {progress}
      </p>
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
      {dreadLine && (
        <p
          key={dreadLine.text}
          className={`am-trial__dread`}
        >
          {dreadLine.text}
        </p>
      )}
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
