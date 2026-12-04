import { useCallback, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { cx } from '../../../features/archive/cx'
import { MARTHA_PAGE_COPY } from '../../../content/archive/marthaClues'
import { A11Y_LABELS, ALL_ROOMS, FOOTER, NAV_ITEMS, withOpenState } from '../../../content/archive/shell'
import { archivePath } from '../../../features/archive/routes'
import { WINDOW_ID, scrollToWindow } from '../../../features/archive/scrollToWindow'
import { windowProgress } from '../../../features/archive/rules/shatteredWindow'
import { DiamondRule, GoldRule } from '../Ornaments'
import { MarthaPage } from '../Shards/MarthaPage'
import { ShardCounter } from '../Shards/ShardCounter'
import { useShards } from '../Shards/ShardsContext'
import { Brand } from './Brand'
import { EscapeControl } from './EscapeControl'
import { StartOver } from '../../../features/state/StartOver'
import { Scene } from './Scene'
import { SoundToggle } from './SoundToggle'
import './PageShell.css'

const MAIN_ID = 'archive-main'

/** Floating dust: fixed, deterministic positions (the Reference formula). */
const MOTES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 17) % 100}%`,
  size: 2 + (i % 3),
  delay: `-${((i * 1.7) % 12).toFixed(1)}s`,
}))

export interface PageShellProps {
  children: ReactNode
  /** This page's own still life: frames the top of the page and, mirrored, its foot. */
  scene?: string
  /** The daylight ending: calm warm white, no header, footer, glow, smoke, dust or Shard_Counter. */
  morning?: boolean
}

export function PageShell({ children, scene, morning = false }: PageShellProps) {
  const { found } = useShards()
  const [marthaOpen, setMarthaOpen] = useState(false)
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const openerRef = useRef<HTMLElement | null>(null)
  const openMartha = useCallback((opener: HTMLElement) => {
    openerRef.current = opener
    setMarthaOpen(true)
  }, [])
  const closeMartha = useCallback(() => {
    setMarthaOpen(false)
    openerRef.current?.focus()
  }, [])
  const goToWindow = useCallback(() => {
    if (pathname === archivePath('home')) {
      scrollToWindow()
    } else {
      void navigate({ pathname: archivePath('home'), search, hash: WINDOW_ID })
    }
  }, [navigate, pathname, search])
  const allShardsFound = windowProgress(found).restored
  const navItems = withOpenState(NAV_ITEMS, allShardsFound)
  const allRooms = withOpenState(ALL_ROOMS, allShardsFound)
  return (
    <div className={cx('am-root', 'am-shell', morning && 'am-morning')}>
      <a href={`#${MAIN_ID}`} className="am-skip-link">
        {A11Y_LABELS.skipLink}
      </a>

      {!morning && (
        <header className="am-header">
          <div className="am-header__inner">
            <Brand />
            <nav aria-label={A11Y_LABELS.mainNav} className="am-nav">
              {navItems.map((item) =>
                item.isOpen === false ? (
                  <span key={item.to} className="am-nav__link am-nav__link--sealed" aria-disabled="true">
                    {item.title} (sealed)
                  </span>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) => cx('am-nav__link', isActive && 'am-nav__link--active')}
                  >
                    {item.title}
                  </NavLink>
                ),
              )}
            </nav>
          </div>
          <DiamondRule className="am-header__rule" />
        </header>
      )}

      <main id={MAIN_ID} className="am-main">
        {scene && (
          <>
            <Scene src={scene} priority />
            <Scene src={scene} rise />
          </>
        )}
        {children}
      </main>

      {!morning && (
        <>
          {marthaOpen && <MarthaPage onClose={closeMartha} />}
          <div className="am-candle-glow am-overlay" aria-hidden="true" />
          <div className="am-smoke am-overlay" aria-hidden="true" />
          <div className="am-overlay am-overlay--clip" aria-hidden="true">
            {MOTES.map((m) => (
              <span
                key={`${m.left}-${m.top}`}
                className="am-dust am-mote"
                style={{
                  left: m.left,
                  top: m.top,
                  width: m.size,
                  height: m.size,
                  animationDelay: m.delay,
                }}
              />
            ))}
          </div>

          <footer className="am-footer">
            <div className="am-footer__inner">
              <div className="am-footer__grid">
                <div>
                  <Brand />
                  <p className="am-footer__address">
                    {FOOTER.addressLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </p>
                  <p className="am-footer__schedule">{FOOTER.schedule}</p>
                </div>
                <nav aria-label={A11Y_LABELS.allRoomsNav} className="am-footer__rooms">
                  {allRooms.map((room) =>
                    room.isOpen === false ? (
                      <span key={room.to} className="am-footer__link am-footer__link--sealed" aria-disabled="true">
                        {room.title} (sealed)
                      </span>
                    ) : (
                      <NavLink
                        key={room.to}
                        to={room.to}
                        end
                        className={({ isActive }) =>
                          cx('am-footer__link', isActive && 'am-footer__link--active')
                        }
                      >
                        {room.title}
                      </NavLink>
                    ),
                  )}
                </nav>
                <p className="am-footer__disclaimer">{FOOTER.disclaimer}</p>
              </div>
              <GoldRule className="am-footer__rule" />
              <p className="am-footer__copyright">{FOOTER.copyright}</p>
              <StartOver className="am-footer__start-over" />
            </div>
          </footer>
        </>
      )}

      {!morning && (
        <div className="am-dock">
          <SoundToggle />
          <EscapeControl />
          <button type="button" className="am-martha-tab" onClick={(e) => openMartha(e.currentTarget)}>
            {MARTHA_PAGE_COPY.tabLabel}
          </button>
          <ShardCounter onOpen={goToWindow} />
        </div>
      )}
    </div>
  )
}

