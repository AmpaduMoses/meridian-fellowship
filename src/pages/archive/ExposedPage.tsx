import { useState, type CSSProperties, type ReactNode } from 'react'
import {
  AtmosphereLayer,
  BloodDripsTop,
  BloodEdge,
  CornerSigil,
  Handprint,
  Pentagram,
} from '../../components/archive/Atmosphere'
import { Lightbox } from '../../components/Lightbox/Lightbox'
import { hubPoint, pinPoint, knotPoint } from '../../components/archive/Exposed/wall'
import { Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { Exhibit } from '../../components/archive/PageShell/Exhibit'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { useShards } from '../../components/archive/Shards/ShardsContext'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import {
  CLIPPING_LIGHTBOX,
  CLIPPING_MASTHEAD,
  CLIPPINGS,
  EXPOSED_HEADING,
  PINS,
  SAME_MAN,
  TABLE_EXHIBITS,
  THREAD_KNOT,
  THREADS,
  type Clipping,
  type WallPin,
  type WallPinId,
} from '../../content/archive/exposed'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ExposedPage.css'

const META_DESCRIPTION =
  'File VII. A wall of Ashford Cross Gazette clippings joined by red thread: everything the town nearly worked out.'

function findPin(id: WallPinId): WallPin {
  const pin = PINS.find((item) => item.id === id)
  if (!pin) throw new Error(`Unknown wall pin: ${id}`)
  return pin
}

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

function ClippingCard({ clipping, onOpen }: { clipping: Clipping; onOpen: (clipping: Clipping) => void }) {
  const stained = clipping.id === 'c1931' || clipping.id === 'c1984'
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
          onClick={() => onOpen(clipping)}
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
        {stained && (
          <BloodEdge
            className="am-atmo-hang"
            seed={clipping.id === 'c1931' ? 41 : 43}
            count={4}
            opacity={0.45}
          />
        )}
      </article>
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
  const [open, setOpen] = useState<Clipping | null>(null)
  const clipping = (id: Clipping['id']) => {
    const found = CLIPPINGS.find((item) => item.id === id)
    if (!found) throw new Error(`Unknown clipping: ${id}`)
    return <ClippingCard clipping={found} onOpen={setOpen} />
  }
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
                  className="am-exposed__thread"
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
            {clipping('c1958')}
            {clipping('c1983')}
            <SameManCard />
            {clipping('c1984')}
            <ThreadKnot />
            {clipping('c2009')}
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
      {open && (
        <Lightbox
          src={open.image}
          alt={open.alt}
          caption={`${open.headline}, ${open.date}`}
          closeLabel={CLIPPING_LIGHTBOX.closeLabel}
          onClose={() => setOpen(null)}
        />
      )}
    </PageShell>
  )
}
