import { Fragment } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { DOORS, WAY_OUT } from '../../content/archive/wayOut'
import type { Door } from '../../content/archive/wayOut'
import { usePageMeta } from '../../features/archive/usePageMeta'
import { archivePath } from '../../features/archive/routes'
import './WayOutPage.css'

function handwrittenLines(text: string): ReactNode {
  return text.split('\n').map((line, index, all) => (
    <Fragment key={line}>
      {line}
      {index < all.length - 1 && <br />}
    </Fragment>
  ))
}

function DoorFace({ door }: { door: Door }) {
  const lit = door.handwritten !== undefined
  return (
    <>
      <div className={`am-brass am-wayout__arch${lit ? ' am-wayout__arch--lit' : ''}`}>
        <div className={`am-wayout__leaf${lit ? ' am-wayout__leaf--lit' : ' am-door-leaf'}`}>
          {door.handwritten !== undefined ? (
            <p className="am-lucia-script am-wayout__script">{handwrittenLines(door.handwritten)}</p>
          ) : (
            <span className="am-brass am-wayout__knob" aria-hidden="true" />
          )}
        </div>
      </div>
      <p className="am-wayout__number">{door.number}</p>
      {door.title && <h2 className="am-wayout__title">{door.title}</h2>}
    </>
  )
}

export default function WayOutPage() {
  usePageMeta(WAY_OUT.metaTitle, WAY_OUT.metaDescription)

  return (
    <PageShell>
      <section className="am-wayout">
        <PageHeading eyebrow={WAY_OUT.eyebrow} title={WAY_OUT.title}>
          {WAY_OUT.intro}
        </PageHeading>
        <ul className="am-wayout__grid">
          {DOORS.map((door) =>
            door.open ? (
              <li key={door.number} className="am-wayout__item">
                <Link
                  to={archivePath(door.route, door.hash)}
                  className="am-wayout__door"
                >
                  <DoorFace door={door} />
                </Link>
              </li>
            ) : (
              <li key={door.number} className="am-wayout__item">
                <div className="am-wayout__door am-wayout__door--sealed" aria-disabled="true">
                  <DoorFace door={door} />
                  <p className="am-wayout__sealed">{WAY_OUT.sealed}</p>
                </div>
              </li>
            ),
          )}
        </ul>
      </section>
    </PageShell>
  )
}
