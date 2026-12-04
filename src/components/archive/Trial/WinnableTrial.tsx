import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  FAIL_COPY,
  TRIAL_COPY,
  TRIAL_PAGE_COPY,
  TRIAL_UI_COPY,
  WRONG_LINES,
} from '../../../content/archive/trials'
import type { TrialId, WinnableTrialQuestion } from '../../../content/archive/trials'
import { fillTemplate } from '../../../content/signup'
import { setProgress } from '../../../features/archive/progress'
import { archivePath } from '../../../features/archive/routes'
import {
  answerTrial,
  createTrial,
  progressLabel,
  restartTrial,
  trialProgress,
} from '../../../features/archive/rules/trials'
import { dreadLine } from '../../../features/archive/rules/dreadLines'
import type { TrialState } from '../../../features/archive/rules/trials'
import { readFirstName } from '../../../features/registration/storage'
import { PageHeading } from '../PageShell/PageHeading'
import { PageShell } from '../PageShell/PageShell'
import { usePageMeta } from '../../../features/archive/usePageMeta'
import { TrialGame } from './TrialGame'

interface WinnableTrialProps {
  readonly owner: Exclude<TrialId, 'lucia'>
  readonly title: string
  readonly questions: readonly WinnableTrialQuestion[]
}

/** Page-layer wrapper: the only place Math.random is passed to the rules. */
export function WinnableTrial({ owner, title, questions }: WinnableTrialProps) {
  const page = TRIAL_PAGE_COPY[owner]
  usePageMeta(page.metaTitle, page.metaDescription)
  const navigate = useNavigate()
  const onBack = () => navigate(archivePath('way-out'))
  const [state, setState] = useState<TrialState>(() => createTrial(questions, Math.random))
  /** The assertive wrong-answer line for the last answer; empty after a right answer. */
  const [alert, setAlert] = useState('')
  /** The option picked for each answered question, in order. */
  const [picks, setPicks] = useState<readonly number[]>([])
  /** Question being reviewed, or null when on the live question. */
  const [view, setView] = useState<number | null>(null)
  const current = state.questions[state.index]
  const values = { firstName: readFirstName() ?? TRIAL_UI_COPY.nameFallback }

  const onAnswer = (index: number) => {
    const next = answerTrial(state, questions, index, Math.random)
    if (next.status === 'passed') setProgress('trialWon')
    // Only the first and second wrong answers get a line here; the third ends the game.
    const line = next.status === 'playing' && next.wrong > state.wrong ? WRONG_LINES[owner][next.wrong - 1] : undefined
    setAlert(line ? fillTemplate(line, values) : '')
    setPicks((p) => [...p, index])
    setView(null)
    setState(next)
  }

  const onRestart = () => {
    setAlert('')
    setPicks([])
    setView(null)
    setState(restartTrial(questions, Math.random))
  }

  const questionNumber = state.index + 1
  // Arrows move between answered questions and the live one. Answers can't be changed.
  const shownIndex = view ?? state.index
  const reviewed = view !== null ? state.questions[view] : undefined
  const onPrev = shownIndex > 0 ? () => setView(shownIndex - 1) : undefined
  const onNext =
    view !== null ? () => setView(view + 1 >= state.index ? null : view + 1) : undefined
  const fail = FAIL_COPY[owner]

  return (
    <PageShell>
      <section className="am-trialpage">
        <PageHeading eyebrow={page.eyebrow} title={title} />
        {state.status === 'playing' && current && !reviewed && (
          <TrialGame
            owner={owner}
            progress={trialProgress(state)}
            question={current.question}
            options={current.options}
            onAnswer={onAnswer}
            questionNumber={questionNumber}
            total={questions.length}
            onBack={onBack}
            dreadLine={dreadLine(owner, questionNumber)}
            alert={alert}
            nav
            onPrev={onPrev}
            onNext={onNext}
          />
        )}
        {state.status === 'playing' && reviewed && view !== null && (
          <TrialGame
            owner={owner}
            progress={progressLabel(view + 1, questions.length)}
            question={reviewed.question}
            options={reviewed.options}
            onAnswer={() => undefined}
            questionNumber={view + 1}
            total={questions.length}
            onBack={onBack}
            nav
            onPrev={onPrev}
            onNext={onNext}
            reviewPick={picks[view]}
          />
        )}
        {state.status === 'passed' && (
          <div className={`am-trial am-trial--${owner}`}>
            <p className="am-trial__status" role="status" aria-live="polite">
              {TRIAL_COPY.won}
            </p>
            <div className="am-trial__actions am-trial__actions--spread">
              <Link className="am-trial__link" to={archivePath('mirror-room')}>
                {TRIAL_UI_COPY.mirrorLink}
              </Link>
              <Link className="am-trial__link" to={archivePath('way-out')}>
                {TRIAL_UI_COPY.backLink}
              </Link>
            </div>
          </div>
        )}
        {state.status === 'failed' && (
          <div className={`am-trial am-trial--${owner}`}>
            <p className="am-trial__alert" role="alert" aria-live="assertive">
              {fillTemplate(fail.line, values)}
            </p>
            <div className="am-trial__actions">
              <button type="button" className="am-trial__link" onClick={onRestart}>
                {fail.start}
              </button>
              <Link className="am-trial__link" to={archivePath('way-out')}>
                {fail.back}
              </Link>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  )
}
