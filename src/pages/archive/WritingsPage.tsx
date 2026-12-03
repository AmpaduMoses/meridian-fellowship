import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AtmosphereLayer,
  BloodPreset,
  BloodSplatter,
  CornerSigil,
  Pentagram,
} from '../../components/archive/Atmosphere'
import { useMember } from '../../components/archive/Member/MemberContext'
import { Sigil } from '../../components/archive/Ornaments'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { writingsContent as c } from '../../content/archive/writings'
import { answerLabel, readbackFor } from '../../content/signup'
import type { RecordField } from '../../content/archive/writings'
import { archivePath } from '../../features/archive/routes'
import { UNRECORDED_NAME, formatJoinedAt } from '../../features/archive/rules/member'
import { readAnswers } from '../../features/registration/storage'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './WritingsPage.css'

export default function WritingsPage() {
  usePageMeta(c.metaTitle, c.metaDescription)
  const { fullName, joinedAt } = useMember()
  const [answers] = useState(readAnswers)
  const readbackLines = c.readbackKeys.flatMap((key) => {
    const line = readbackFor(key, answers?.[key])
    return line ? [line] : []
  })

  const valueFor = (field: RecordField): string => {
    if (field.source === 'name') return fullName || UNRECORDED_NAME
    if (field.source === 'admitted') return joinedAt ? formatJoinedAt(joinedAt) : c.admittedPending
    if (field.source === 'answer' && field.answerKey) {
      return answerLabel(field.answerKey, answers?.[field.answerKey]) ?? ''
    }
    return field.value ?? ''
  }

  return (
    <PageShell>
      <section className="am-writings am-atmo-host">
        {/* Blood and marks sit on the page margins only; the sheet below is opaque and covers them. */}
        <AtmosphereLayer>
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--right" opacity={0.1} />
          <CornerSigil corner="bl" opacity={0.18} />
          <BloodSplatter seed={31} count={3} opacity={0.28} className="am-atmo-splatter-corner" />
        </AtmosphereLayer>
        <PageHeading eyebrow={c.eyebrow} title={c.title} />
        <article className="am-paper am-writings__form">
          <header className="am-writings__header">
            <Sigil className="am-writings__sigil" />
            <div className="am-writings__headtext">
              <p className="am-writings__org">{c.formOrg}</p>
              <p className="am-writings__office">{c.formOffice}</p>
            </div>
            <p className="am-writings__stamp">{c.stamp}</p>
          </header>
          <h2 className="am-engraved-sm am-writings__title">{c.recordTitle}</h2>
          <div className="am-writings__body">
            <dl className="am-writings__fields">
              {c.fields.map((field) => (
                <div key={field.label} className="am-writings__row">
                  <dt>{field.label}</dt>
                  <dd>
                    {field.pending && valueFor(field) === '' ? (
                      <span className="am-writings__pending">{c.pendingText}</span>
                    ) : (
                      valueFor(field)
                    )}
                  </dd>
                </div>
              ))}
              <div className="am-writings__row">
                <dt>{c.statusLabel}</dt>
                <dd>
                  <span className="am-writings__struck">{c.statusStruck}</span>{' '}
                  <strong className="am-writings__bound">{c.statusBound}</strong>
                </dd>
              </div>
            </dl>
            <figure className="am-writings__portrait">
              <div className="am-paper-frame am-writings__frame">
                <img
                  className="am-writings__photo"
                  src={c.portraitImage}
                  alt={c.portraitLabel}
                  loading="lazy"
                />
              </div>
              <figcaption>{c.portraitCaption}</figcaption>
            </figure>
          </div>
          <div className="am-writings__observations">
            <h3 className="am-writings__obs-label">{c.observationsLabel}</h3>
            {c.observations.map((segments, i) => (
              <p key={i}>
                {segments.map((seg, j) =>
                  seg.emphasis === 'plain' ? (
                    <span key={j}>{seg.text}</span>
                  ) : (
                    <span key={j} className={`am-writings__${seg.emphasis}`}>
                      {seg.text}
                    </span>
                  ),
                )}
              </p>
            ))}
          </div>
          {readbackLines.length > 0 && (
            <div className="am-writings__observations am-writings__readback">
              <h3 className="am-writings__obs-label">{c.readbackLabel}</h3>
              {readbackLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          <footer className="am-writings__footer">
            <div>
              <p className="am-writings__recorded">{c.recordedBy}</p>
              <p className="am-writings__witness">{c.witnessedBy}</p>
            </div>
            <div className="am-brass am-writings__seal" role="img" aria-label={c.sealLabel}>
              <span>{c.sealText}</span>
            </div>
          </footer>
          <BloodPreset name="initiation" />
        </article>
        <p className="am-writings__link">
          <Link to={archivePath('membership')}>{c.cardLink}</Link>
        </p>
      </section>
    </PageShell>
  )
}
