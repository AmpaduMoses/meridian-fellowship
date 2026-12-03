import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { TrialGame } from '../../components/archive/Trial/TrialGame'
import { LUCIA_COPY, LUCIA_QUESTIONS, TRIAL_PAGE_COPY, TRIAL_DOORS, TRIAL_UI_COPY } from '../../content/archive/trials'
import { archivePath } from '../../features/archive/routes'
import { answerLucia, beginLucia, createLucia, luciaProgress } from '../../features/archive/rules/trials'
import type { LuciaState } from '../../features/archive/rules/trials'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { isBound } from '../../features/registration/storage'

const page = TRIAL_PAGE_COPY.lucia
const TITLE = TRIAL_DOORS.find((d) => d.id === 'lucia')?.title ?? ''

/** Door 1. Never a win state, never sets progress. Once the player is bound, the door is scratched through. */
export default function TrialLuciaPage() {
  if (isBound()) return <Navigate replace to={archivePath('way-out')} />
  return <LuciaGame />
}

function LuciaGame() {
  usePageMeta(page.metaTitle, page.metaDescription)
  const navigate = useNavigate()
  const onBack = () => navigate(archivePath('way-out'))
  const [state, setState] = useState<LuciaState>(() => createLucia())

  return (
    <PageShell>
      <section className="am-trialpage">
        <PageHeading eyebrow={page.eyebrow} title={TITLE} />
        {state.status === 'playing' ? (
          <TrialGame
            owner="lucia"
            progress={luciaProgress(state)}
            question={LUCIA_QUESTIONS[state.index]?.question ?? ''}
            options={LUCIA_QUESTIONS[state.index]?.options ?? []}
            referenceTexts={LUCIA_QUESTIONS[state.index]?.referenceTexts}
            status={state.reply ?? undefined}
            onAnswer={() => setState((s) => answerLucia(s))}
            questionNumber={state.index + 1}
            total={LUCIA_QUESTIONS.length}
            onBack={onBack}
          />
        ) : state.status === 'intro' ? (
          <div className="am-trial am-trial--lucia">
            <button type="button" className="am-trial__back" onClick={onBack}>
              {TRIAL_UI_COPY.backLabel}
            </button>
            <p className="am-trial__warning">{LUCIA_COPY.warning}</p>
            <button type="button" className="am-trial__link" onClick={() => setState((s) => beginLucia(s))}>
              {LUCIA_COPY.begin}
            </button>
            <p className="am-trial__tiny">{LUCIA_COPY.tinyPrint}</p>
          </div>
        ) : (
          <div className="am-trial am-trial--lucia">
            <button type="button" className="am-trial__back" onClick={onBack}>
              {TRIAL_UI_COPY.backLabel}
            </button>
            <p className="am-trial__progress">{state.label}</p>
            <p className="am-trial__status" role="status" aria-live="polite">
              {state.reply}
            </p>
            <p className="am-trial__note">{state.note}</p>
            <Link className="am-trial__link" to={archivePath('rituals', 'rite-of-departure')}>
              {state.button}
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  )
}
