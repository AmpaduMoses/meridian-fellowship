import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { TrialGame } from '../../components/archive/Trial/TrialGame'
import { LUCIA_QUESTIONS, TRIAL_PAGE_COPY, TRIAL_DOORS } from '../../content/archive/trials'
import { archivePath } from '../../features/archive/routes'
import { answerLucia, createLucia, luciaProgress } from '../../features/archive/rules/trials'
import type { LuciaState } from '../../features/archive/rules/trials'
import { usePageMeta } from '../../features/archive/usePageMeta'

const page = TRIAL_PAGE_COPY.lucia
const TITLE = TRIAL_DOORS.find((d) => d.id === 'lucia')?.title ?? ''

/** Door 1. Never a win state, never sets progress. */
export default function TrialLuciaPage() {
  usePageMeta(page.metaTitle, page.metaDescription)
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
          />
        ) : (
          <div className="am-trial am-trial--lucia">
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
