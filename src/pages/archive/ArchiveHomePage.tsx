import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BloodDripsBottom } from '../../components/archive/Atmosphere'
import { Lightbox } from '../../components/Lightbox/Lightbox'
import { SigilDivider, Scripture } from '../../components/archive/Ornaments'
import { useMember } from '../../components/archive/Member/MemberContext'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { StainedWindow } from '../../components/archive/StainedWindow/StainedWindow'
import { FILES } from '../../content/archive/lore'
import { HOME, fillName } from '../../content/archive/home'
import { VERSES } from '../../content/archive/verses'
import { cx } from '../../features/archive/cx'
import { windowProgress } from '../../features/archive/rules/shatteredWindow'
import { archivePath } from '../../features/archive/routes'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ArchiveHomePage.css'

const ROOMS = FILES.slice(0, 7)

type Twin = (typeof HOME.twins.items)[number]

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` })

export default function ArchiveHomePage() {
  usePageMeta(HOME.metaTitle, HOME.metaDescription)
  const { fullName } = useMember()
  const { found, reset } = useShards()
  const { restored } = windowProgress(found)
  const [twin, setTwin] = useState<Twin | null>(null)

  return (
    <PageShell>
      {/* Slow dark-to-dark swell, peaks at 35% opacity. Never a flash. */}
      {restored && (
        <div aria-hidden="true" className="am-flood-flash am-home__flood" data-testid="flood" />
      )}

      <section className="am-stone-wall am-home__hero">
        <div
          aria-hidden="true"
          className={cx('am-light-flood am-home__hero-light', restored && 'am-home__lit')}
        />
        <div className="am-home__window-wrap">
          <div className="am-stone-floor am-home__floor" aria-hidden="true" />
          <StainedWindow found={found} restored={restored} className="am-home__window" />
          <BloodDripsBottom seed={19} count={10} opacity={0.4} />
          <div className="am-fog am-home__fog" aria-hidden="true" />
        </div>
      </section>

      <section className="am-home__body">
        <div className="am-home__inner">
          <p className="am-home__intro">{HOME.intro}</p>

          <div className="am-fade-line am-home__title-block" style={delay(HOME.titleDelay)}>
            <PageHeading eyebrow="" title={HOME.title} className="am-home__heading" />
            <div className="am-home__lines">
              {HOME.lines.map((line) => (
                <p key={line}>{fillName(line, fullName)}</p>
              ))}
            </div>
          </div>
          <p className="am-fade-line am-home__seat" style={delay(HOME.seatLine.delay)}>
            {HOME.seatLine.text}
          </p>

          <SigilDivider />

          <ol className="am-home__rooms">
            {ROOMS.map((room) => (
              <li key={room.to} className="am-home__room">
                <Link to={room.to} className="am-home__room-link">
                  <svg viewBox="0 0 40 64" className="am-home__arch" aria-hidden="true">
                    <path
                      d="M3 62V34A34 34 0 0 1 20 4.6A34 34 0 0 1 37 34V62Z"
                      fill="var(--am-abyss)"
                      stroke="var(--am-gold)"
                      strokeWidth="2"
                    />
                    <path
                      d="M7.5 62V34.5A29 29 0 0 1 20 10.5A29 29 0 0 1 32.5 34.5V62"
                      fill="none"
                      stroke="var(--am-gold)"
                      strokeOpacity="0.6"
                      strokeWidth="0.6"
                    />
                    <circle cx="29" cy="42" r="1.1" fill="var(--am-gold-bright)" />
                  </svg>
                  <span className="am-home__room-file">File {room.file}</span>
                  <span className="am-home__room-title">{room.title}</span>
                  <span className="am-home__room-note">{room.note}</span>
                </Link>
              </li>
            ))}
          </ol>

          <div className="am-home__twins">
            {HOME.twins.items.map((item) => (
              <figure key={item.image} className="am-home__twin">
                <button
                  type="button"
                  className="am-home__twin-btn"
                  aria-label={`${HOME.twins.viewLabel} ${item.caption}`}
                  onClick={() => setTwin(item)}
                >
                  <img
                    className="am-home__twin-img"
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                  />
                </button>
                <figcaption className="am-home__twin-caption">{item.caption}</figcaption>
              </figure>
            ))}
          </div>

          {found.size > 0 && (
            <button type="button" onClick={reset} className="am-home__reset">
              {HOME.resetLabel}
            </button>
          )}

          <div className="am-home__way">
            <div className="am-home__door" data-door={restored ? 'open' : 'sealed'}>
              <div className="am-brass am-home__door-frame" />
              <div className="am-home__door-inner">
                <div className={cx('am-door-light am-home__door-light', restored && 'am-home__lit')} />
                {(['left', 'right'] as const).map((side) => (
                  <div
                    key={side}
                    className={cx(
                      'am-door-leaf am-home__leaf',
                      `am-home__leaf--${side}`,
                      restored && 'am-home__leaf--open',
                    )}
                  >
                    <span className={cx('am-brass am-home__knob', `am-home__knob--${side}`)} />
                  </div>
                ))}
              </div>
              {restored && (
                <Link
                  to={archivePath('way-out')}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="am-home__door-link"
                />
              )}
            </div>
            <p className="am-home__way-heading">{HOME.door.heading}</p>
            {restored ? (
              <Link
                to={archivePath('way-out')}
                className="am-fade-line am-btn-rite am-home__way-link"
                style={delay(HOME.door.linkDelay)}
              >
                {HOME.door.linkLabel}
              </Link>
            ) : (
              <p className="am-home__sealed">{HOME.door.sealed}</p>
            )}
          </div>

          <SigilDivider />
          <Scripture verse={VERSES.luke8_17} className="am-home__scripture" />
        </div>
      </section>
      {twin && (
        <Lightbox
          src={twin.image}
          alt={twin.alt}
          caption={twin.caption}
          closeLabel={HOME.twins.closeLabel}
          onClose={() => setTwin(null)}
        />
      )}
    </PageShell>
  )
}
