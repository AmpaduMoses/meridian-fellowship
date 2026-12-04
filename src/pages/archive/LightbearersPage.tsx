import { useMemo, useState } from 'react'
import {
  AtmosphereLayer,
  BloodDripsTop,
  CornerSigil,
  Pentagram,
  SigilBreak,
} from '../../components/archive/Atmosphere'
import { EmptyFrame, Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { PupilLayer } from '../../components/archive/PupilOverlay'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import { LabelledField } from '../../components/archive/LabelledField/LabelledField'
import { DossierModal } from '../../components/archive/DossierModal/DossierModal'
import { Lightbox } from '../../components/Lightbox/Lightbox'
import { aboutContent } from '../../content/about'
import {
  DOSSIER_TRIGGERS,
  buildLightbearers,
  dossierFor,
  glanceFields,
  type DossierEntry,
  type DossierSegment,
  type LightbearerRecord,
} from '../../content/archive/lightbearers'
import { lamplightersContent as lamp } from '../../content/archive/lamplighters'
import { lightbearersPageContent as copy } from '../../content/archive/lightbearersPage'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './LightbearersPage.css'

function EntryBody({ bearer, entry }: { bearer: LightbearerRecord; entry: DossierEntry }) {
  if (entry.heading !== 'At a glance') {
    return <Segments bearer={bearer} heading={entry.heading} segments={entry.segments} />
  }
  // One labelled field per line: label first, then value.
  return (
    <div className="am-lightbearers__glance">
      {glanceFields(entry.segments).map((field, i) => {
        const value = <Segments bearer={bearer} heading={entry.heading} segments={field.segments} />
        return field.label ? (
          <LabelledField key={i} label={field.label} value={value} />
        ) : (
          <div key={i} className="am-field">
            {value}
          </div>
        )
      })}
    </div>
  )
}

function Segments({
  bearer,
  heading,
  segments,
}: {
  bearer: LightbearerRecord
  heading: DossierEntry['heading']
  segments: readonly DossierSegment[]
}) {
  const trigger = DOSSIER_TRIGGERS[`${bearer.id}:${heading}`]
  return (
    <>
      {segments.map((segment, i) =>
        segment.kind === 'trigger' && trigger ? (
          <ShardTrigger
            key={i}
            id={trigger.shardId}
            label={trigger.label}
            className="am-lightbearers__trigger"
          >
            {segment.text}
          </ShardTrigger>
        ) : (
          <span key={i}>{segment.text}</span>
        ),
      )}
    </>
  )
}

function Bearer({ bearer, lead = false }: { bearer: LightbearerRecord; lead?: boolean }) {
  const [open, setOpen] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)
  const dossier = dossierFor(bearer.id)
  return (
    <div className={lead ? 'am-lightbearers__bearer am-lightbearers__bearer--lead' : 'am-lightbearers__bearer'}>
      <EmptyFrame
        className="am-lightbearers__frame"
        ratio="3 / 4"
        label={bearer.alt}
        image={bearer.image}
        imageAlt={bearer.alt}
        imageWidth={bearer.width}
        imageHeight={bearer.height}
      >
        {bearer.id === 'elias' && <PupilLayer src={bearer.image} />}
        <button
          type="button"
          className="am-lightbearers__photo"
          aria-label={`${copy.viewPhotoLabel} ${bearer.name}`}
          onClick={() => setPhotoOpen(true)}
        />
      </EmptyFrame>
      {photoOpen && (
        <Lightbox
          src={bearer.image}
          alt={bearer.alt}
          caption={bearer.caption}
          closeLabel={copy.closePhotoLabel}
          onClose={() => setPhotoOpen(false)}
        />
      )}
      <div className="am-plaque am-lightbearers__plaque">
        <h2 className="am-lightbearers__name">{bearer.name}</h2>
        <p className="am-lightbearers__role">{bearer.role}</p>
      </div>
      <button type="button" className="am-lightbearers__lore" onClick={() => setOpen(true)}>
        {copy.loreButton}
        <span className="am-lightbearers__sr"> {bearer.name}</span>
      </button>
      <DossierModal
        open={open}
        title={bearer.name}
        subtitle={bearer.role}
        closeLabel={copy.closeLabel}
        onClose={() => setOpen(false)}
      >
        <p className="am-lightbearers__file">{copy.dossierHeader}</p>
        {dossier.entries.length > 0 && (
          <dl className="am-lightbearers__entries">
            {dossier.entries.map((entry) => (
              <div key={entry.heading}>
                <dt className="am-lightbearers__heading">{entry.heading}</dt>
                <dd className="am-lightbearers__entry">
                  <EntryBody bearer={bearer} entry={entry} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        <aside className="am-lightbearers__note">
          <h3 className="am-lightbearers__note-heading">{copy.investigatorNoteHeading}</h3>
          {dossier.investigatorNoteBlocks ? (
            <div className="am-lightbearers__note-body">
              {dossier.investigatorNoteBlocks.map((block, i) =>
                block.kind === 'p' ? (
                  <p key={i} className="am-lightbearers__note-text">
                    {block.text}
                  </p>
                ) : block.kind === 'dated' ? (
                  <ul key={i} className="am-lightbearers__note-list am-lightbearers__note-list--dated">
                    {block.items.map((item) => (
                      <li key={item.label}>
                        <strong>{item.label}</strong> {item.text}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul key={i} className="am-lightbearers__note-list">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ),
              )}
            </div>
          ) : (
            <p className="am-lightbearers__note-text">{dossier.investigatorNote}</p>
          )}
        </aside>
      </DossierModal>
    </div>
  )
}

function IronRing() {
  return (
    <svg className="am-lamplighters__ring" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3.5" />
    </svg>
  )
}

const RING_KEYS = Array.from({ length: lamp.ringCount }, (_, i) => i)

function Lamplighters() {
  const [open, setOpen] = useState(false)
  return (
    <section className="am-lamplighters" aria-labelledby="am-lamplighters-heading">
      <h2 id="am-lamplighters-heading" className="am-lamplighters__heading">
        {lamp.heading}
      </h2>
      <p className="am-lamplighters__intro">{lamp.intro}</p>

      <div className="am-lamplighters__ledger">
        <table className="am-lamplighters__table">
          <caption className="am-lamplighters__caption">{lamp.tableTitle}</caption>
          <thead>
            <tr>
              <th scope="col">{lamp.columns.rank}</th>
              <th scope="col">{lamp.columns.who}</th>
              <th scope="col">{lamp.columns.does}</th>
              <th scope="col">{lamp.columns.mark}</th>
            </tr>
          </thead>
          <tbody>
            {lamp.rows.map((row) => (
              <tr key={row.rank}>
                <th scope="row">{row.rank}</th>
                <td>{row.who}</td>
                <td>{row.does}</td>
                <td>{row.mark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="am-lamplighters__rings" aria-hidden="true">
        {RING_KEYS.map((i) => (
          <IronRing key={i} />
        ))}
      </div>

      <button type="button" className="am-lightbearers__lore" onClick={() => setOpen(true)}>
        {lamp.loreButton}
        <span className="am-lightbearers__sr">{lamp.loreSrName}</span>
      </button>
      <DossierModal
        open={open}
        title={lamp.dossierTitle}
        subtitle={lamp.dossierSubtitle}
        closeLabel={copy.closeLabel}
        onClose={() => setOpen(false)}
      >
        <p className="am-lightbearers__file">{copy.dossierHeader}</p>
        <dl className="am-lightbearers__entries">
          {lamp.entries.map((entry) => (
            <div key={entry.heading}>
              <dt className="am-lightbearers__heading">{entry.heading}</dt>
              <dd className="am-lightbearers__entry">{entry.text}</dd>
            </div>
          ))}
        </dl>
      </DossierModal>
    </section>
  )
}

export default function LightbearersPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  const bearers = useMemo(() => buildLightbearers(aboutContent), [])
  const [elias, ...others] = bearers
  return (
    <PageShell>
      <section className="am-lightbearers am-atmo-host">
        <AtmosphereLayer>
          <BloodDripsTop seed={17} count={8} opacity={0.4} />
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--left" opacity={0.1} />
          <CornerSigil corner="tr" opacity={0.18} />
        </AtmosphereLayer>
        <PageHeading eyebrow={copy.eyebrow} title={copy.title}>
          {copy.intro}
        </PageHeading>
        <p className="am-lightbearers__sub">{copy.subIntro}</p>

        {elias && (
          <div className="am-lightbearers__lead">
            <Bearer bearer={elias} lead />
          </div>
        )}
        <ul className="am-lightbearers__grid">
          {others.map((bearer) => (
            <li key={bearer.id} className="am-lightbearers__item">
              <Bearer bearer={bearer} />
            </li>
          ))}
        </ul>

        <SigilBreak opacity={0.3} />
        <Lamplighters />

        <SigilDivider className="am-lightbearers__divider" />
        <Scripture verse={VERSES.john1_5} className="am-lightbearers__scripture" />
      </section>
    </PageShell>
  )
}
