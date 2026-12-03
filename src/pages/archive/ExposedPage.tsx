import { useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import {
  AtmosphereLayer,
  BloodDripsTop,
  BloodPreset,
  CornerSigil,
  Handprint,
  Pentagram,
} from '../../components/archive/Atmosphere'
import { CaseCard } from '../../components/archive/Exposed/CaseCard'
import { hubPoint, pinPoint, knotPoint } from '../../components/archive/Exposed/wall'
import { Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { Exhibit } from '../../components/archive/PageShell/Exhibit'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import {
  CASE_CARDS,
  CLIPPING_LIGHTBOX,
  CLIPPING_MASTHEAD,
  CLIPPINGS,
  EXPOSED_HEADING,
  MAP_COPY,
  MAP_PINS,
  PINNED_PHOTOS,
  PINS,
  SAME_MAN,
  SCRAP_IMAGES,
  STICKY_NOTES,
  TABLE_EXHIBITS,
  THREAD_KNOT,
  THREADS,
  type CaseCard as CaseCardEntry,
  type Clipping,
  type WallPin,
  type WallPinId,
} from '../../content/archive/exposed'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ExposedPage.css'

const META_DESCRIPTION =
  'File VII. A wall of Ashford Cross Gazette clippings joined by red thread: everything the town nearly worked out.'

/** Clippings that carry a blood preset (Requirement 1.10). */
const BLOOD_PRESET_FOR: Readonly<Partial<Record<WallPinId, 'gazette1931' | 'gazette1984'>>> = {
  c1931: 'gazette1931',
  c1984: 'gazette1984',
}

function findPin(id: WallPinId): WallPin {
  const pin = PINS.find((item) => item.id === id)
  if (!pin) throw new Error(`Unknown wall pin: ${id}`)
  return pin
}

/** The card that a pin opens. Clippings without written case text fall back to their own text. */
function cardFor(id: WallPinId): CaseCardEntry | null {
  const written = CASE_CARDS.find((card) => card.id === id)
  if (written) return written
  if (id === 'map') {
    return {
      id,
      title: MAP_COPY.title,
      paragraphs: [MAP_COPY.intro, ...MAP_PINS.map((pin) => pin.label)],
    }
  }
  const clipping = CLIPPINGS.find((item) => item.id === id)
  if (!clipping) return null
  return {
    id,
    title: clipping.headline,
    paragraphs: [`${CLIPPING_MASTHEAD} \u00B7 ${clipping.date}`, ...(clipping.body ? [clipping.body] : [])],
  }
}

type OpenCard = (id: WallPinId, event: MouseEvent<HTMLButtonElement>) => void

function Pinned({ id, children }: { id: WallPinId; children: ReactNode }) {
  const pin = findPin(id)
  const style = {
    '--l': `${pin.l}%`,
    '--t': `${pin.t}%`,
    '--w': `${pin.w}%`,
    '--tilt': `${pin.tilt}deg`,
  } as CSSProperties
  return (
    <li className={id === 'sameMan' ? 'am-exposed__pinned am-exposed__pinned--hub' : 'am-exposed__pinned'} style={style}>
      <span className="am-exposed__pin" aria-hidden="true" />
      {children}
    </li>
  )
}

function Extras({ id }: { id: WallPinId }) {
  const photo = PINNED_PHOTOS[id]
  const note = STICKY_NOTES[id]
  return (
    <>
      {photo && (
        <img className="am-exposed__photo" src={photo.src} alt="" aria-hidden="true" loading="lazy" />
      )}
      {note && (
        <span className="am-exposed__sticky" aria-hidden="true">
          {note}
        </span>
      )}
    </>
  )
}

function ClippingCard({ clipping, onOpen }: { clipping: Clipping; onOpen: OpenCard }) {
  const preset = BLOOD_PRESET_FOR[clipping.id]
  return (
    <Pinned id={clipping.id}>
      <article className="am-paper am-exposed__clipping">
        <div className="am-exposed__sr">
          <p>
            {CLIPPING_MASTHEAD} {'\u00B7'} {clipping.date}
          </p>
          <h2>{clipping.headline}</h2>
        </div>
        <button
          type="button"
          className="am-exposed__scan-btn"
          aria-label={`${CLIPPING_LIGHTBOX.viewLabel} ${clipping.headline}, ${clipping.date}`}
          aria-haspopup="dialog"
          onClick={(event) => onOpen(clipping.id, event)}
        >
          <img
            className="am-exposed__scan"
            src={clipping.image}
            alt={clipping.alt}
            width={clipping.width}
            height={clipping.height}
            loading="lazy"
          />
        </button>
        <span className="am-exposed__pencil" aria-hidden="true">
          {clipping.date}
        </span>
        {preset && <BloodPreset name={preset} />}
      </article>
      {clipping.id === 'c1958' && (
        <svg className="am-exposed__circle" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <ellipse cx="50" cy="20" rx="48" ry="18" />
        </svg>
      )}
      <Extras id={clipping.id} />
    </Pinned>
  )
}

function ScrapCard({ id, onOpen }: { id: WallPinId; onOpen: OpenCard }) {
  const card = cardFor(id)
  if (!card) return null
  const image = SCRAP_IMAGES[id]
  return (
    <Pinned id={id}>
      <button
        type="button"
        className="am-exposed__scrap"
        aria-label={`${CLIPPING_LIGHTBOX.viewLabel} ${card.title}`}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(id, event)}
      >
        {image && (
          <img
            className="am-exposed__scan"
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
          />
        )}
        {id === 's1967' && (
          <svg
            className="am-exposed__underline"
            viewBox="0 0 100 6"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M1 3.6 C 18 1.8, 36 4.6, 58 2.9 S 86 4, 99 2.7" />
          </svg>
        )}
      </button>
    </Pinned>
  )
}

function MapCard({ onOpen }: { onOpen: OpenCard }) {
  return (
    <Pinned id="map">
      <button
        type="button"
        className="am-paper am-exposed__map"
        aria-label={MAP_COPY.openLabel}
        aria-haspopup="dialog"
        onClick={(event) => onOpen('map', event)}
      >
        <span className="am-exposed__map-title">{MAP_COPY.title}</span>
        <span className="am-exposed__map-field" aria-hidden="true">
          {MAP_PINS.map((pin) => (
            <span
              key={pin.label}
              className="am-exposed__map-pin"
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
            />
          ))}
        </span>
      </button>
    </Pinned>
  )
}

function SameManCard() {
  return (
    <Pinned id="sameMan">
      <div className="am-paper am-exposed__same-man">
        <p className="am-exposed__same-man-headline">{SAME_MAN.headline}</p>
        <p className="am-exposed__same-man-body">{SAME_MAN.body}</p>
        <p className="am-exposed__same-man-hint">{SAME_MAN.hint}</p>
      </div>
    </Pinned>
  )
}

function ThreadKnot() {
  const { found } = useShards()
  const point = knotPoint(findPin('sameMan'), findPin('c1984'), findPin('c2009'))
  const label = found.has(THREAD_KNOT.panelId) ? THREAD_KNOT.labelRecovered : THREAD_KNOT.label
  const style = { '--kx': `${point.x}%`, '--ky': `${point.y}%` } as CSSProperties
  return (
    <li className="am-exposed__knot-item" style={style}>
      <ShardTrigger id={THREAD_KNOT.panelId} label={label} className="am-exposed__knot">
        <svg viewBox="0 0 24 24" className="am-exposed__knot-icon" fill="none" aria-hidden="true">
          <path d="M2 12C7 12 5 5 10 6C15 7 8 17 14 18C20 19 17 12 22 12M6 12H18" />
        </svg>
      </ShardTrigger>
    </li>
  )
}

export default function ExposedPage() {
  usePageMeta(EXPOSED_HEADING.title, META_DESCRIPTION)
  const [openId, setOpenId] = useState<WallPinId | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const onOpen: OpenCard = (id, event) => {
    openerRef.current = event.currentTarget
    setOpenId(id)
  }
  const clipping = (id: Clipping['id']) => {
    const found = CLIPPINGS.find((item) => item.id === id)
    if (!found) throw new Error(`Unknown clipping: ${id}`)
    return <ClippingCard clipping={found} onOpen={onOpen} />
  }
  const openCard = openId ? cardFor(openId) : null
  return (
    <PageShell>
      <section className="am-exposed am-atmo-host">
        <AtmosphereLayer>
          <BloodDripsTop seed={23} count={9} opacity={0.4} />
          <Pentagram className="am-atmo-bg-pentagram am-atmo-bg-pentagram--right" opacity={0.08} />
          <CornerSigil corner="tl" opacity={0.18} />
        </AtmosphereLayer>
        <PageHeading eyebrow={EXPOSED_HEADING.eyebrow} title={EXPOSED_HEADING.title}>
          {EXPOSED_HEADING.intro}
        </PageHeading>

        <div className="am-exposed__wall am-atmo-host">
          <AtmosphereLayer>
            <Handprint className="am-atmo-handprint-wall" seed={5} opacity={0.35} />
          </AtmosphereLayer>
          <svg
            className="am-exposed__threads"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {THREADS.map((thread) => {
              const a = pinPoint(findPin(thread.from))
              const b = hubPoint(findPin(thread.to))
              return (
                <line
                  key={`${thread.from}-${thread.to}`}
                  className={`am-exposed__thread am-exposed__thread--${thread.colour}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
          </svg>
          <ul className="am-exposed__list">
            {clipping('c1931')}
            <ScrapCard id="s1918" onOpen={onOpen} />
            {clipping('c1958')}
            {clipping('c1983')}
            <SameManCard />
            <ScrapCard id="s2003" onOpen={onOpen} />
            <ScrapCard id="s1967" onOpen={onOpen} />
            <MapCard onOpen={onOpen} />
            {clipping('c2009')}
            {clipping('c1984')}
            <ThreadKnot />
          </ul>
        </div>

        <SigilDivider className="am-exposed__divider" />

        <div className="am-exposed__exhibits">
          {TABLE_EXHIBITS.map((exhibit) => (
            <Exhibit key={exhibit.title} label={exhibit.label} title={exhibit.title}>
              {exhibit.paragraphs.map((text, index) => (
                <p key={text} className={index === exhibit.emphasisIndex ? 'am-exposed__emphasis' : undefined}>
                  {text}
                </p>
              ))}
            </Exhibit>
          ))}
        </div>

        <Scripture verse={VERSES.matthew10_26} className="am-exposed__scripture" />
      </section>
      {openCard && <CaseCard card={openCard} openerRef={openerRef} onClose={() => setOpenId(null)} />}
    </PageShell>
  )
}
