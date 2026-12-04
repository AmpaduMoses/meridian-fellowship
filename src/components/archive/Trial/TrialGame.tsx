import { useState } from 'react'
import type { ReactNode } from 'react'
import type { TrialId } from '../../../content/archive/trials'
import { TRIAL_UI_COPY } from '../../../content/archive/trials'
import { BLOOD_PRESETS } from '../../../content/archive/blood'
import type { BloodPlacement } from '../../../content/archive/blood'
import type { DreadLineResult } from '../../../features/archive/rules/dreadLines'
import { AtmosphereLayer, BloodAsset } from '../Atmosphere'
import './TrialGame.css'

export interface TrialGameProps {
  readonly owner: TrialId
  /** Progress label, e.g. "Question 2 of 5". */
  readonly progress: string
  readonly question: string
  readonly options: readonly string[]
  readonly onAnswer: (index: number) => void
  /** Assertive live-region text ("Wrong.", "Incorrect. A page is missing now."). */
  readonly alert?: string
  /** Polite live-region text ("The door opens.", "Yes… almost."). */
  readonly status?: string
  /** Optional KJV text per option, shown in a note region on hover or focus. */
  readonly referenceTexts?: Readonly<Record<string, string>>
  /** 1-based question number shown inline at the start of the question. */
  readonly questionNumber: number
  /** Total questions in this trial. */
  readonly total: number
  /** Returns to the doors. */
  readonly onBack: () => void
  /** Dread line for this question (Martha and the investigator only). */
  readonly dreadLine?: DreadLineResult | null
  /** Show the back and forward arrows (Martha, investigator). */
  readonly nav?: boolean
  /** Arrow to the previous question; disabled when omitted. */
  readonly onPrev?: () => void
  /** Arrow to the next question, up to the live one. */
  readonly onNext?: () => void
  /**
   * Reviewing an answered question: the option the player picked. Options are
   * read-only and nothing shows whether the pick was right.
   */
  readonly reviewPick?: number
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
  nav = false,
  onPrev,
  onNext,
  reviewPick,
  children,
}: TrialGameProps) {
  const reviewing = reviewPick !== undefined
  const [shown, setShown] = useState<string | null>(null)
  const note = shown !== null && referenceTexts ? referenceTexts[shown] : undefined

  const alertLine = (
    <p className="am-trial__alert" role="alert" aria-live="assertive">
      {alert ?? ''}
    </p>
  )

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
        </AtmosphereLayer>
      )}
      {onBack && (
        <button type="button" className="am-trial__back" onClick={onBack}>
          {TRIAL_UI_COPY.backLabel}
        </button>
      )}
      <p className="am-trial__progress" data-total={total}>
        {progress}
      </p>
      <h2 className="am-trial__question">
        <span className="am-trial__number">{questionNumber}.</span> {question}
      </h2>
      <div className="am-trial__options" role="group" aria-label={TRIAL_UI_COPY.optionsLabel}>
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            className="am-trial__option"
            onClick={reviewing ? undefined : () => onAnswer(index)}
            disabled={reviewing}
            aria-pressed={reviewing ? reviewPick === index : undefined}
            onMouseEnter={() => setShown(option)}
            onMouseLeave={() => setShown(null)}
            onFocus={() => setShown(option)}
            onBlur={() => setShown(null)}
          >
            {option}
          </button>
        ))}
      </div>
      {/* Martha: her red warning sits where the blue dread line was, above it. */}
      {owner === 'martha' && alertLine}
      {dreadLine && (
        <p
          key={dreadLine.text}
          className={`am-trial__dread${dreadLine.stamp ? ' am-trial__dread--stamp' : ''}`}
        >
          {dreadLine.text}
        </p>
      )}
      {owner !== 'martha' && alertLine}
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
      <p className="am-trial__status" role="status" aria-live="polite">
        {status ?? ''}
      </p>
      {nav && (
        <div className="am-trial__nav">
          <button
            type="button"
            className="am-trial__arrow"
            onClick={onPrev}
            disabled={!onPrev}
            aria-label={TRIAL_UI_COPY.prevLabel}
          >
            <span aria-hidden="true">{'\u2190'}</span>
          </button>
          <button
            type="button"
            className="am-trial__arrow"
            onClick={onNext}
            disabled={!onNext}
            aria-label={TRIAL_UI_COPY.nextLabel}
          >
            <span aria-hidden="true">{'\u2192'}</span>
          </button>
        </div>
      )}
      {children}
    </div>
  )
}
