import { Link } from 'react-router-dom'
import {
  AtmosphereLayer,
  BloodDripsTop,
  BloodEdge,
  BloodSplatter,
  CornerSigil,
  Pentagram,
  SigilBreak,
} from '../../components/archive/Atmosphere'
import { InvertedCross, Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import {
  instruments,
  registerRows,
  ritualsPage as copy,
  vigilSteps,
} from '../../content/archive/rituals'
import { VERSES } from '../../content/archive/verses'
import { setProgress } from '../../features/archive/progress'
import { RITE_OF_DEPARTURE } from '../../features/archive/rules/mirrorRite'
import { archivePath } from '../../features/archive/routes'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './RitualsPage.css'

export default function RitualsPage() {
  usePageMeta(copy.metaTitle, copy.metaDescription)
  return (
    <PageShell>
      <section className="am-rituals am-atmo-host">
        <AtmosphereLayer>
          <BloodDripsTop seed={7} count={7} opacity={0.4} />
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--left" opacity={0.1} />
          <CornerSigil corner="br" opacity={0.18} />
        </AtmosphereLayer>
        <PageHeading eyebrow={copy.eyebrow} title={copy.title}>
          {copy.intro}
        </PageHeading>

        <ul className="am-rituals__instruments">
          {instruments.map((instrument) => (
            <li key={instrument.name} className="am-exhibit am-rituals__instrument">
              {instrument.image ? (
                <img
                  src={instrument.image}
                  alt={copy.instrumentAlt(instrument.name)}
                  width={1024}
                  height={1024}
                  loading="lazy"
                  className="am-rituals__image"
                />
              ) : (
                <div className="am-rituals__image am-frame-void" aria-hidden="true" />
              )}
              <div className="am-rituals__instrument-body">
                <p className="am-rituals__label">
                  {copy.instrumentLabel} {instrument.numeral} {'\u00B7'} {instrument.use}
                </p>
                <h2 className="am-rituals__instrument-name">{instrument.name}</h2>
                <p className="am-rituals__note">{instrument.note}</p>
              </div>
            </li>
          ))}
        </ul>

        <SigilDivider className="am-rituals__divider" />

        <div className="am-rituals__vigil">
          <h2 className="am-rituals__heading">{copy.vigilTitle}</h2>
          <ol className="am-rituals__steps">
            {vigilSteps.map((s) => (
              <li key={s.step} className="am-rituals__step">
                <span className="am-rituals__step-text">{s.step}</span>
                <span className="am-rituals__step-time">{s.time}</span>
              </li>
            ))}
          </ol>
          <p className="am-rituals__members">{copy.vigilFootnote}</p>
        </div>

        <SigilDivider className="am-rituals__divider" />

        <article id="rite-of-departure" className="am-exhibit am-rituals__rite">
          <p className="am-rituals__rite-eyebrow">{copy.rite.eyebrow}</p>
          <h2 className="am-rituals__heading am-engraved">{copy.rite.title}</h2>
          <InvertedCross className="am-rituals__cross" />
          <p className="am-rituals__rite-text">{copy.rite.description}</p>
          <ol className="am-rituals__touches">
            {RITE_OF_DEPARTURE.map((touch, index) => (
              <li key={touch} className="am-rituals__touch">
                <span className="am-rituals__label">{copy.rite.ordinals[index]}</span>
                <span className="am-rituals__touch-name">{touch}</span>
              </li>
            ))}
          </ol>
          <Link
            to={archivePath('kept')}
            className="am-btn-rite am-rituals__perform"
            onClick={() => setProgress('riteDone')}
          >
            {copy.rite.performLabel}
          </Link>
        </article>

        <SigilBreak opacity={0.3} />

        <article className="am-paper am-rituals__register am-atmo-host">
          <AtmosphereLayer>
            <BloodEdge seed={9} count={6} opacity={0.4} />
            <BloodSplatter seed={21} count={3} opacity={0.3} className="am-atmo-splatter-corner" />
          </AtmosphereLayer>
          <p className="am-rituals__register-label">{copy.register.eyebrow}</p>
          <h2 className="am-rituals__register-title am-engraved-sm">{copy.register.title}</h2>
          <table className="am-rituals__table">
            <thead>
              <tr>
                <th scope="col">{copy.register.columns.name}</th>
                <th scope="col">{copy.register.columns.entered}</th>
                <th scope="col">{copy.register.columns.remark}</th>
              </tr>
            </thead>
            <tbody>
              {registerRows.map((row) => (
                <tr key={row.name}>
                  <td>{row.name}</td>
                  <td className="am-rituals__entered">{row.entered}</td>
                  <td className="am-rituals__remark">{row.remark}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="am-rituals__register-sentence">{copy.register.sentence}</p>
          <p className="am-rituals__signature">{copy.register.signature}</p>
          <p className="am-rituals__register-label">{copy.register.signedLabel}</p>
        </article>

        <Scripture verse={VERSES.psalm139_12} className="am-rituals__scripture" />
      </section>
    </PageShell>
  )
}
