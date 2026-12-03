import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import {
  RUNAWAY_FOCUS_TARGET_ID,
  RUNAWAY_OPTION_ID,
  SIGNUP_QUESTIONS,
  SIGNUP_TOTAL_STEPS,
  signupUi,
  signupWelcome,
} from '../../content/signup'
import type { QuestionKey } from '../../content/signup'
import { RunawayButton } from './RunawayButton'
import { saveSignup, setBound } from './storage'
import './JoinFlow.css'

/** Where the flow ends: the Reveal. */
export const REVEAL_PATH = '/reveal'

type Answers = Partial<Record<QuestionKey, string>>

const pad = (n: number): string => String(n).padStart(2, '0')

function stepLabel(step: number): string {
  return `${signupUi.stepWord} ${pad(step)} ${signupUi.of} ${pad(SIGNUP_TOTAL_STEPS)}`
}

export interface JoinFlowProps {
  /** A calm note shown on the welcome screen (e.g. "Membership is required."). */
  notice?: string
}

export function JoinFlow({ notice }: JoinFlowProps) {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion() ?? false
  /** -1 is the welcome screen; 0 to 9 are the ten questions. */
  const [index, setIndex] = useState(-1)
  const [answers, setAnswers] = useState<Answers>({})
  const [name, setName] = useState('')
  const [nameError, setNameError] = useState(false)
  const [flash, setFlash] = useState(false)
  const flashed = useRef(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  const question = index >= 0 ? SIGNUP_QUESTIONS[index] : undefined
  const step = index + 1

  // Move focus to the new heading on every screen change (keyboard and screen readers).
  useEffect(() => {
    if (index >= 0) headingRef.current?.focus()
  }, [index])

  // Step 7: the label flashes "SUBJECT RECORD 007" once, for under 250ms. Not with reduced motion.
  useEffect(() => {
    if (step !== signupUi.flashStep || flashed.current || reduceMotion) return undefined
    flashed.current = true
    let off = 0
    const on = window.setTimeout(() => {
      setFlash(true)
      off = window.setTimeout(() => setFlash(false), signupUi.flashMs)
    }, 700)
    return () => {
      window.clearTimeout(on)
      window.clearTimeout(off)
    }
  }, [step, reduceMotion])

  const finish = (finalAnswers: Answers) => {
    const fullName = finalAnswers.fullName ?? ''
    const clean: Record<string, string> = {}
    for (const [key, value] of Object.entries(finalAnswers)) if (value !== undefined) clean[key] = value
    saveSignup(fullName, clean)
    setBound(false)
    void navigate(REVEAL_PATH)
  }

  const choose = (key: QuestionKey, optionId: string) => {
    const next = { ...answers, [key]: optionId }
    setAnswers(next)
    if (index === SIGNUP_QUESTIONS.length - 1) finish(next)
    else setIndex(index + 1)
  }

  const submitName = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const clean = name.trim().replace(/\s+/g, ' ')
    if (clean === '') {
      setNameError(true)
      return
    }
    setNameError(false)
    setAnswers({ ...answers, fullName: clean })
    setIndex(index + 1)
  }

  if (!question) {
    return (
      <section className="join" aria-labelledby="join-heading">
        <div className="join__frame join__welcome">
          <p className="label-caps join__eyebrow">{signupWelcome.metaTitle}</p>
          <h1 id="join-heading" ref={headingRef} tabIndex={-1} className="join__title">
            {signupWelcome.heading}
          </h1>
          <blockquote className="join__verse">
            <p className="quote-italic join__verse-text">{signupWelcome.verse}</p>
            <footer className="label-caps">{signupWelcome.verseReference}</footer>
          </blockquote>
          {notice ? (
            <p className="join__notice" role="status">
              {notice}
            </p>
          ) : null}
          <button type="button" className="join__button" onClick={() => setIndex(0)}>
            {signupWelcome.beginLabel}
          </button>
        </div>
      </section>
    )
  }

  const isRunawayStep = question.key === 'ready'
  const label = stepLabel(step)

  return (
    <section className="join" aria-label={signupWelcome.metaTitle}>
      <div className="join__frame" data-motion={reduceMotion ? 'reduced' : 'full'}>
        <p className="label-caps join__step">
          <span className="join__sr">{label}</span>
          <span aria-hidden="true" data-flash={flash}>
            {flash ? signupUi.flashLabel : label}
          </span>
        </p>
        <div className="join__progress" aria-hidden="true">
          <span style={{ width: `${(step / SIGNUP_TOTAL_STEPS) * 100}%` }} />
        </div>
        <div key={question.key} className="join__panel">
          <h1 ref={headingRef} tabIndex={-1} className="join__question">
            {question.prompt}
          </h1>
          {question.helper ? <p className="quote-italic join__helper">{question.helper}</p> : null}

          {question.kind === 'text' ? (
            <form className="join__form" onSubmit={submitName} noValidate>
              <label htmlFor="join-name" className="label-caps join__label">
                {signupUi.nameLabel}
              </label>
              <input
                id="join-name"
                className="join__input"
                type="text"
                autoComplete="off"
                maxLength={signupUi.nameMaxLength}
                value={name}
                aria-invalid={nameError}
                aria-describedby={nameError ? 'join-name-error' : undefined}
                onChange={(event) => {
                  setName(event.target.value)
                  if (nameError) setNameError(false)
                }}
              />
              {nameError ? (
                <p id="join-name-error" className="join__error" role="alert">
                  {signupUi.nameRequired}
                </p>
              ) : null}
              <button type="submit" className="join__button">
                {signupUi.nextLabel}
              </button>
            </form>
          ) : (
            <div
              className={isRunawayStep ? 'join__options join__options--runaway' : 'join__options'}
              role="group"
              aria-label={signupUi.optionsLabel}
            >
              {question.options.map((option) =>
                isRunawayStep && option.id === RUNAWAY_OPTION_ID ? (
                  <RunawayButton
                    key={option.id}
                    label={option.label}
                    className="join__option join__option--runaway"
                    onFocusRedirect={() => optionRefs.current[RUNAWAY_FOCUS_TARGET_ID]?.focus()}
                  />
                ) : (
                  <button
                    key={option.id}
                    ref={(node) => {
                      optionRefs.current[option.id] = node
                    }}
                    type="button"
                    className="join__option"
                    onClick={() => choose(question.key, option.id)}
                  >
                    {option.label}
                  </button>
                ),
              )}
            </div>
          )}

          {index > 0 ? (
            <button type="button" className="join__back" onClick={() => setIndex(index - 1)}>
              {signupUi.backLabel}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default JoinFlow
