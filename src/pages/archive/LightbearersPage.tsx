import { useMemo, useState } from 'react'
import { EmptyFrame, Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import { DossierModal } from '../../components/archive/DossierModal/DossierModal'
import { aboutContent } from '../../content/about'
import {
  DOSSIER_TRIGGERS,
  buildLightbearers,
  dossierFor,
  type DossierEntry,
  type LightbearerRecord,
} from '../../content/archive/lightbearers'
import { lightbearersPageContent as copy } from '../../content/archive/lightbearersPage'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './LightbearersPage.css'

function EntryBody({ bearer, entry }: { bearer: LightbearerRecord; entry: DossierEntry }) {
  const trigger = DOSSIER_TRIGGERS[`${bearer.id}:${entry.heading}`]
  return (
    <>
      {entry.segments.map((segment, i) =>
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
  const dossier = dossierFor(bearer.id)
  return (
    <div className={lead ? 'am-lightbearers__bearer am-lightbearers__bearer--lead' : 'am-lightbearers__bearer'}>
      <EmptyFrame
        className="am-lightbearers__frame"
        ratio="3 / 4"
        label={bearer.alt}
        image={bearer.image}
        imageAlt={bearer.alt}
      />
      <div className="am-plaque am-lightbearers__plaque">
        <h2 className="am-lightbearers__name">{bearer.name}</h2>
        <p className="am-lightbearers__role">{bearer.role}</p>
      </div>
      <button type="button" className="am-lightbearers__lore" onClick={() => setOpen(true)}>
        {copy.loreButton}
        <span className="am-lightbearers__sr">: {bearer.name}</span>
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
          <p className="am-lightbearers__note-text">{dossier.investigatorNote}</p>
        </aside>
      </DossierModal>
    </div>
  )
}

export default function LightbearersPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  const bearers = useMemo(() => buildLightbearers(aboutContent), [])
  const [elias, ...others] = bearers
  return (
    <PageShell>
      <section className="am-lightbearers">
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

        <SigilDivider className="am-lightbearers__divider" />
        <Scripture verse={VERSES.john1_5} className="am-lightbearers__scripture" />
      </section>
    </PageShell>
  )
}
