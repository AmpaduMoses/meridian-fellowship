import { Link } from 'react-router-dom'
import {
  AtmosphereLayer,
  BloodDripsTop,
  BloodEdge,
  BloodPreset,
  BloodSplatter,
  CornerSigil,
  EyeTriangle,
  Pentagram,
} from '../../components/archive/Atmosphere'
import { ChurchGrounds } from '../../components/archive/ChurchGrounds/ChurchGrounds'
import { useMember } from '../../components/archive/Member/MemberContext'
import { Scripture } from '../../components/archive/Ornaments/Scripture'
import { SigilDivider } from '../../components/archive/Ornaments/Rules'
import { WaxSeal } from '../../components/archive/Ornaments/WaxSeal'
import { Exhibit } from '../../components/archive/PageShell/Exhibit'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { archivesContent as content } from '../../content/archive/archives'
import { FILES } from '../../content/archive/lore'
import { VERSES } from '../../content/archive/verses'
import { UNRECORDED_NAME, formatJoinedAt } from '../../features/archive/rules/member'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ArchivesPage.css'

const SEALED = FILES.slice(1)
/** The member register exhibit, which carries the "register" blood preset. */
const REGISTER_TITLE = 'The roll of members'

export default function ArchivesPage() {
  usePageMeta(content.title, content.metaDescription)
  const { fullName, joinedAt } = useMember()
  const { ledger } = content

  const rows: ReadonlyArray<readonly [string, string]> = [
    ...ledger.lines,
    [
      joinedAt ? formatJoinedAt(joinedAt) : ledger.admittedPendingDate,
      ledger.admittedEntry(fullName || UNRECORDED_NAME),
    ],
  ]

  return (
    <PageShell>
      <section className="archives am-atmo-host">
        <AtmosphereLayer>
          <BloodDripsTop seed={3} count={8} opacity={0.4} />
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--right" opacity={0.1} />
          <CornerSigil corner="tl" opacity={0.18} />
          <EyeTriangle className="am-atmo-watermark am-atmo-watermark--right" opacity={0.1} />
        </AtmosphereLayer>
        <PageHeading eyebrow={content.eyebrow} title={content.title}>
          {content.intro}
        </PageHeading>

        <ul className="archives__folders">
          {SEALED.map((file, index) => (
            <li key={file.to}>
              <Link
                to={file.to}
                className="archives__folder"
                style={{ transform: `rotate(${TILTS[index % TILTS.length]}deg)` }}
              >
                <span className="am-paper archives__tab">
                  {content.folder.tabPrefix} {file.file}
                </span>
                <span className="am-paper archives__card">
                  <span className="archives__caption">{content.folder.caption}</span>
                  <span className="am-engraved-sm archives__title">{file.title}</span>
                  <span className="archives__note">{file.note}</span>
                  <span className="archives__action">{content.folder.action}</span>
                  <WaxSeal className="archives__seal" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <SigilDivider className="archives__divider" />
        <h2 className="archives__desk">{content.deskHeading}</h2>

        <div className="archives__objects">
          {content.objects.map((object) => (
            <Exhibit
              key={object.title}
              label={object.label}
              title={object.title}
              className={object.title === REGISTER_TITLE ? 'archives__register' : undefined}
            >
              {object.title === REGISTER_TITLE && <BloodPreset name="register" />}
              {object.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {object.accentParagraph && (
                <p className="archives__accent">{object.accentParagraph}</p>
              )}
              {object.link && <Link to={object.link.to}>{object.link.text}</Link>}
            </Exhibit>
          ))}
        </div>

        <Exhibit label={ledger.label} title={ledger.title} className="archives__ledger am-atmo-host">
          <ul className="archives__rows">
            {rows.map(([date, entry], index) => (
              <li key={`${index}-${date}`}>
                <span className="archives__date">{date}</span>
                <span>{entry}</span>
              </li>
            ))}
          </ul>
          <p className="archives__accent">{ledger.footnote}</p>
          <AtmosphereLayer>
            <BloodEdge seed={5} count={7} opacity={0.4} />
            <BloodSplatter seed={11} count={3} opacity={0.3} className="am-atmo-splatter-corner" />
          </AtmosphereLayer>
          <BloodPreset name="ledger" />
        </Exhibit>

        <div className="archives__grounds">
          <ChurchGrounds />
        </div>

        <Scripture verse={VERSES.corinthians1_13_12} className="archives__scripture" />
      </section>
    </PageShell>
  )
}

/** Static tilts in degrees, one per folder. */
const TILTS = [-1, 1, -0.5, 0.6, -0.8, 0.9, -0.6, 0.5] as const
