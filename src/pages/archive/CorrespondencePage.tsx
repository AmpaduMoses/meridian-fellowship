import type { ReactNode } from 'react'
import { LuciaNotes } from '../../components/archive/LuciaNotes/LuciaNotes'
import { PrayerLedgerPanel } from '../../components/archive/PrayerLedger/PrayerLedgerPanel'
import { Scripture, Sigil, SigilDivider, WaxSeal } from '../../components/archive/Ornaments'
import { Exhibit } from '../../components/archive/PageShell/Exhibit'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import {
  CORRESPONDENCE_CAPTIONS as captions,
  CORRESPONDENCE_HEADING as heading,
  CORRESPONDENCE_LABELS as labels,
  CORRESPONDENCE_SHARD_IDS as shardIds,
  CORRESPONDENCE_SHARD_LABELS as shardLabels,
  EARL_LEDGER,
  EARL_ROWS,
  LEFT_ON_THE_TABLE,
  MARTHA_ENTRIES,
  MINUTES,
  RUTH_LETTER,
  WREN_LETTER,
  type NotebookEntry,
} from '../../content/archive/correspondence'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './CorrespondencePage.css'

function PaperLabel({ children }: { children: ReactNode }) {
  return <p className="am-corr__label">{children}</p>
}

function NotebookItem({ entry }: { entry: NotebookEntry }) {
  if (entry.verse) {
    return (
      <blockquote className="am-corr__verse">
        {'\u201C'}
        {entry.text}
        {'\u201D'} <span className="am-corr__nowrap">({entry.verse})</span>
      </blockquote>
    )
  }
  return (
    <div className="am-corr__entry">
      {entry.date && <p className="am-corr__date">{entry.date}</p>}
      <p>
        {entry.shard ? (
          <>
            {entry.shard.before}
            <ShardTrigger
              id={shardIds.onePlaceMore}
              label={shardLabels.onePlaceMore}
              className="am-corr__inline-trigger"
            >
              {entry.shard.trigger}
            </ShardTrigger>
            {entry.shard.after}
          </>
        ) : (
          entry.text
        )}
      </p>
    </div>
  )
}

export default function CorrespondencePage() {
  usePageMeta(heading.title, heading.metaDescription)
  return (
    <PageShell>
      <section className="am-corr">
        <PageHeading eyebrow={heading.eyebrow} title={heading.title}>
          {heading.intro}
        </PageHeading>

        <div className="am-corr__top">
          <div>
            <PaperLabel>{labels.ruth}</PaperLabel>
            <article className="am-airmail am-corr__ruth">
              <p className="am-corr__right">
                {RUTH_LETTER.place}
                <br />
                {RUTH_LETTER.date}
              </p>
              <p className="am-corr__gap">{RUTH_LETTER.salutation}</p>
              {RUTH_LETTER.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="am-corr__indent">
                  {p}
                </p>
              ))}
              <p className="am-corr__gap am-corr__right">
                {RUTH_LETTER.closing}
                <br />
                {RUTH_LETTER.signature}
              </p>
            </article>
            <p className="am-corr__caption">{captions.ruth}</p>
            <Scripture verse={VERSES.ruth1_16} className="am-corr__ruth-scripture" />
          </div>

          <div className="am-corr__stack">
            <div>
              <PaperLabel>{labels.ledger}</PaperLabel>
              <article className="am-paper am-corr__ledger">
                <p className="am-corr__ledger-title">{EARL_LEDGER.heading}</p>
                <div className="am-corr__scroll">
                  <table className="am-corr__table">
                    <thead>
                      <tr>
                        <th scope="col">{EARL_LEDGER.columns.name}</th>
                        <th scope="col">{EARL_LEDGER.columns.address}</th>
                        <th scope="col">{EARL_LEDGER.columns.livesWith}</th>
                        <th scope="col">{EARL_LEDGER.columns.missed}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {EARL_ROWS.map((row) => (
                        <tr key={row.name}>
                          <td className="am-corr__name">{row.name}</td>
                          <td>
                            {row.address || (
                              <span
                                className="am-corr__blot am-corr__blot--wide"
                                role="img"
                                aria-label={EARL_LEDGER.blotted.address}
                              />
                            )}
                          </td>
                          <td>
                            {row.livesWith || (
                              <span
                                className="am-corr__blot am-corr__blot--narrow"
                                role="img"
                                aria-label={EARL_LEDGER.blotted.livesWith}
                              />
                            )}
                          </td>
                          <td className="am-corr__missed">{row.missed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </div>

            <PrayerLedgerPanel />

            <div>
              <PaperLabel>{labels.wren}</PaperLabel>
              <article className="am-cream am-corr__wren">
                <header className="am-corr__letterhead">
                  <Sigil inverted={false} className="am-corr__letter-sigil" />
                  <p className="am-corr__church">{WREN_LETTER.letterhead}</p>
                  <p className="am-corr__address">{WREN_LETTER.address}</p>
                </header>
                <div className="am-corr__wren-body">
                  <p className="am-corr__right">{WREN_LETTER.date}</p>
                  <p>{WREN_LETTER.salutation}</p>
                  {WREN_LETTER.paragraphs.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                  <p>{WREN_LETTER.closing}</p>
                </div>
                <div className="am-corr__sign-row">
                  <p className="am-corr__signature">
                    {WREN_LETTER.signature}
                    <svg
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      className="am-corr__flourish"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d="M60 0C52 12 20 19 4 13C-4 9 6 4 30 7C55 10 82 13 100 8"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </p>
                  <ShardTrigger
                    id={shardIds.brassSeal}
                    label={shardLabels.brassSeal}
                    className="am-brass am-corr__brass-seal"
                  >
                    {/* The seal button is rotated 180deg in CSS, so the sigil inside is drawn upright to read inverted overall. */}
                    <Sigil inverted={false} className="am-corr__seal-sigil" />
                  </ShardTrigger>
                </div>
                <p className="am-corr__ps">{WREN_LETTER.postscript}</p>
              </article>
            </div>
          </div>
        </div>

        <div className="am-corr__section">
          <PaperLabel>{labels.notes}</PaperLabel>
          <LuciaNotes />
          <p className="am-corr__caption">{captions.notes}</p>
        </div>

        <div className="am-corr__section">
          <PaperLabel>{labels.notebook}</PaperLabel>
          <div className="am-corr__cover">
            <div className="am-corr__edge">
              <article className="am-corr__binding">
                <div className="am-cream am-corr__notebook">
                  {MARTHA_ENTRIES.map((entry) => (
                    <NotebookItem key={`${entry.date ?? 'verse'}-${entry.text.slice(0, 24)}`} entry={entry} />
                  ))}
                </div>
              </article>
            </div>
          </div>
          <p className="am-corr__caption">{captions.notebook}</p>
        </div>

        <SigilDivider className="am-corr__divider" />

        <div className="am-corr__bottom">
          <article className="am-paper am-corr__minutes">
            <p className="am-corr__ledger-title">{MINUTES.eyebrow}</p>
            <h2 className="am-corr__minutes-title am-engraved-sm">{MINUTES.title}</h2>
            <ul className="am-corr__minutes-list">
              {MINUTES.items.map((segments) => (
                <li key={segments.map((s) => s.text).join('')}>
                  {segments.map((s) =>
                    s.struck ? (
                      <span key={s.text} className="am-corr__struck">
                        {s.text}
                      </span>
                    ) : (
                      s.text
                    ),
                  )}
                </li>
              ))}
            </ul>
            <div className="am-corr__stamp-row">
              <p className="am-corr__stamp">{MINUTES.stamp}</p>
              <WaxSeal className="am-corr__wax">
                <Sigil inverted className="am-corr__wax-sigil" />
              </WaxSeal>
            </div>
          </article>

          <div>
            <h2 className="am-corr__table-title">{LEFT_ON_THE_TABLE.title}</h2>
            <div className="am-corr__objects">
              {LEFT_ON_THE_TABLE.objects.map((object) => (
                <Exhibit key={object.label} label={object.label} title={object.title}>
                  <p>{object.body}</p>
                  {object.accent && (
                    <p className="am-corr__accent">
                      <span className="am-corr__quote">{'\u201C'}</span>
                      {object.accent}
                      <span className="am-corr__quote">{'\u201D'}</span>
                    </p>
                  )}
                </Exhibit>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
