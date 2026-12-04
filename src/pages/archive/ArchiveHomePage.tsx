import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BloodDripsBottom } from '../../components/archive/Atmosphere'
import { Lightbox } from '../../components/Lightbox/Lightbox'
import { SigilDivider, Scripture } from '../../components/archive/Ornaments'
import { useMember } from '../../components/archive/Member/MemberContext'
import { Motto } from '../../components/archive/Motto'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { PupilLayer } from '../../components/archive/PupilOverlay'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { StainedWindow } from '../../components/archive/StainedWindow/StainedWindow'
import { HOME, fillName } from '../../content/archive/home'
import { MOTTO } from '../../content/archive/motto'
import { VERSES } from '../../content/archive/verses'
import { cx } from '../../features/archive/cx'
import { windowProgress } from '../../features/archive/rules/shatteredWindow'
import { archivePath } from '../../features/archive/routes'
import { WINDOW_ID, scrollToWindow } from '../../features/archive/scrollToWindow'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ArchiveHomePage.css'

type Twin = (typeof HOME.twins.items)[number]

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` })

export default function ArchiveHomePage() {
  usePageMeta(HOME.metaTitle, HOME.metaDescription)
  const { firstName } = useMember()
  const { found, reset } = useShards()
  const { restored } = windowProgress(found)
  const [twin, setTwin] = useState<Twin | null>(null)
  const location = useLocation()

  // Arriving from the shard counter: scroll to the window (location.key changes on each visit).
  useEffect(() => {
    if (location.hash === `#${WINDOW_ID}`) scrollToWindow()
  }, [location.hash, location.key])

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
        <div id={WINDOW_ID} className="am-home__window-wrap">
          <StainedWindow found={found} restored={restored} className="am-home__window" />
          <BloodDripsBottom seed={19} count={10} opacity={0.4} />
          <div className="am-fog am-home__fog" aria-hidden="true" />
        </div>
      </section>

      <section className="am-home__body">
        <div className="am-home__inner">
          <p className="am-home__intro">{HOME.intro}</p>

          <div className="am-fade-line am-home__title-block" style={delay(HOME.titleDelay)}>
            <section className="am-home__motto">
              <Motto />
              <p className="am-home__founded">{MOTTO.founded}</p>
            </section>
            <div className="am-home__lines">
              {HOME.lines.map((line) => (
                <p key={line}>{fillName(line, firstName)}</p>
              ))}
            </div>
          </div>
          <p className="am-fade-line am-home__seat" style={delay(HOME.seatLine.delay)}>
            {HOME.seatLine.text}
          </p>

          <p className="am-home__members">{HOME.memberLine}</p>
          <Link to={archivePath('archives')} className="am-btn-rite am-home__desk">
            {HOME.deskLink}
          </Link>

          <SigilDivider />

          <div className="am-home__twins">
            {HOME.twins.items.map((item) => (
              <figure key={item.image} className="am-home__twin">
                <button
                  type="button"
                  className="am-home__twin-btn"
                  aria-label={`${HOME.twins.viewLabel} ${item.caption}`}
                  onClick={() => setTwin(item)}
                >
                  <span style={{ position: 'relative', display: 'block' }}>
                    <img
                      className="am-home__twin-img"
                      src={item.image}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      loading="lazy"
                    />
                    <PupilLayer src={item.image} />
                  </span>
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
