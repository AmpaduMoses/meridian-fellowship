import { Link } from 'react-router-dom'
import {
  AtmosphereLayer,
  BloodEdge,
  BloodSplatter,
  CornerSigil,
  Pentagram,
} from '../../components/archive/Atmosphere'
import { useMember } from '../../components/archive/Member/MemberContext'
import { Sigil } from '../../components/archive/Ornaments'
import { PaperFrame } from '../../components/archive/Ornaments/PaperFrame'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { writingsContent as c } from '../../content/archive/writings'
import type { RecordField } from '../../content/archive/writings'
import { archivePath } from '../../features/archive/routes'
import { UNRECORDED_NAME, formatJoinedAt } from '../../features/archive/rules/member'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './WritingsPage.css'

export default function WritingsPage() {
  usePageMeta(c.metaTitle, c.metaDescription)
  const { fullName, joinedAt } = useMember()

  const valueFor = (field: RecordField): string => {
    if (field.source === 'name') return fullName || UNRECORDED_NAME
    if (field.source === 'admitted') return joinedAt ? formatJoinedAt(joinedAt) : c.admittedPending
    return field.value ?? ''
  }

  return (
    <PageShell>
      <section className="am-writings am-atmo-host">
        <AtmosphereLayer>
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--right" opacity={0.1} />
          <CornerSigil corner="bl" opacity={0.18} />
        </AtmosphereLayer>
        <PageHeading eyebrow={c.eyebrow} title={c.title} />
        <article className="am-paper am-writings__form am-atmo-host">
          <AtmosphereLayer>
            <BloodEdge seed={13} count={6} opacity={0.4} />
            <BloodSplatter seed={31} count={3} opacity={0.28} className="am-atmo-splatter-corner" />
          </AtmosphereLayer>
          <span className="am-writings__hole am-writings__hole--top" aria-hidden="true" />
          <span className="am-writings__hole am-writings__hole--bottom" aria-hidden="true" />
          <span className="am-writings__coffee" aria-hidden="true" />
          <span className="am-writings__received" aria-hidden="true">{c.receivedStamp}</span>
          <header className="am-writings__header">
            <Sigil className="am-writings__sigil" />
            <div>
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
                    {field.pending ? (
                      <span className="am-writings__pending">{c.pendingText}</span>
                    ) : field.struck ? (
                      <>
                        <span className="am-writings__struck">{field.struck}</span> {valueFor(field)}
                      </>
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
              <PaperFrame className="am-writings__frame" label={c.portraitLabel} />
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
          <footer className="am-writings__footer">
            <div>
              <p className="am-writings__recorded">{c.recordedBy}</p>
              <p className="am-writings__witness">{c.witnessedBy}</p>
            </div>
            <span className="am-writings__thumb" role="img" aria-label={c.thumbprintLabel} />
            <div className="am-brass am-writings__seal" role="img" aria-label={c.sealLabel}>
              <span>{c.sealText}</span>
            </div>
          </footer>
        </article>
        <p className="am-writings__link">
          <Link to={archivePath('membership')}>{c.cardLink}</Link>
        </p>
      </section>
    </PageShell>
  )
}
