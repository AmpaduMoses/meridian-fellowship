import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import {
  EXAMINATION,
  EXAMINATION_ANSWERS,
  EXAMINATION_COPY,
} from '../../content/archive/wayOut'
import { archivePath } from '../../features/archive/routes'
import { answerExamination, INITIAL_EXAMINATION } from '../../features/archive/rules/wayOut'
import type { ExaminationState } from '../../features/archive/rules/wayOut'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ExaminationPage.css'

export default function ExaminationPage() {
  usePageMeta(EXAMINATION_COPY.metaTitle, EXAMINATION_COPY.metaDescription)
  const navigate = useNavigate()
  const [state, setState] = useState<ExaminationState>(INITIAL_EXAMINATION)
  const question = EXAMINATION[state.question]

  useEffect(() => {
    if (state.passed) navigate(archivePath('mirror-room'))
  }, [state.passed, navigate])

  return (
    <PageShell>
      <section className="am-exam">
        <PageHeading eyebrow={EXAMINATION_COPY.eyebrow} title={EXAMINATION_COPY.title} />
        {question && (
          <article className="am-exhibit am-exam__card">
            <p className="am-exam__progress">
              {EXAMINATION_COPY.progress
                .replace('{n}', String(state.question + 1))
                .replace('{total}', String(EXAMINATION.length))}
            </p>
            <h2 className="am-exam__question">{question.question}</h2>
            <div className="am-exam__answers">
              {question.answers.map((answer, index) => (
                <button
                  key={answer}
                  type="button"
                  className="am-exam__answer"
                  onClick={() =>
                    setState((current) => answerExamination(current, index, EXAMINATION_ANSWERS))
                  }
                >
                  <span className="am-exam__letter" aria-hidden="true">
                    {String.fromCharCode(65 + index)})
                  </span>
                  {answer}
                </button>
              ))}
            </div>
            <p className="am-exam__noticed" aria-live="assertive">
              {state.noticed ? EXAMINATION_COPY.noticed : ''}
            </p>
          </article>
        )}
      </section>
    </PageShell>
  )
}
