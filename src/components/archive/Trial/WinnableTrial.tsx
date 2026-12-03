import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  TRIAL_COPY,
  TRIAL_PAGE_COPY,
  TRIAL_UI_COPY,
} from '../../../content/archive/trials'
import type { TrialId, WinnableTrialQuestion } from '../../../content/archive/trials'
import { setProgress } from '../../../features/archive/progress'
import { archivePath } from '../../../features/archive/routes'
import { answerTrial, createTrial, trialProgress } from '../../../features/archive/rules/trials'
import { dreadLine } from '../../../features/archive/rules/dreadLines'
import type { TrialState } from '../../../features/archive/rules/trials'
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
  const current = state.questions[state.index]

  const onAnswer = (index: number) => {
    const next = answerTrial(state, questions, index, Math.random)
    if (next.status === 'won') setProgress('trialWon')
    setState(next)
  }

  const won = state.status === 'won'
  const questionNumber = state.index + 1

  return (
    <PageShell>
      <section className="am-trialpage">
        <PageHeading eyebrow={page.eyebrow} title={title} />
        {current && !won && (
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
            alert={state.noticed ? TRIAL_COPY.noticed : undefined}
          />
        )}
        {won && (
          <div className={`am-trial am-trial--${owner}`}>
            <p className="am-trial__status" role="status" aria-live="polite">
              {TRIAL_COPY.won}
            </p>
            <Link className="am-trial__link" to={archivePath('mirror-room')}>
              {TRIAL_UI_COPY.mirrorLink}
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  )
}
