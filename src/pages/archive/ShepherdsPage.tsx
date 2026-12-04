import { EmptyFrame, Scripture, SigilDivider } from '../../components/archive/Ornaments'
import { PageHeading } from '../../components/archive/PageShell/PageHeading'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { PupilLayer } from '../../components/archive/PupilOverlay'
import { ShardTrigger } from '../../components/archive/Shards/ShardTrigger'
import { SHEPHERDS } from '../../content/archive/lore'
import { shepherdPortraits } from '../../content/shepherdsHome'
import { shepherdFrameLabel, shepherdsContent as copy } from '../../content/archive/shepherds'
import { VERSES } from '../../content/archive/verses'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './ShepherdsPage.css'

const ELIAS = 'Pastor Elias Wren'
const portraits = shepherdPortraits

export default function ShepherdsPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  return (
    <PageShell>
      <section className="am-shepherds">
        <PageHeading eyebrow={copy.eyebrow} title={copy.title}>
          {copy.intro}
        </PageHeading>

        <ul className="am-shepherds__list">
          {SHEPHERDS.map((shepherd, index) => (
            <li key={shepherd.name} className="am-shepherds__item">
              <EmptyFrame
                className="am-shepherds__frame"
                ratio="3 / 4"
                label={shepherdFrameLabel(shepherd.name)}
                image={portraits[index]?.image}
                imageAlt={portraits[index]?.alt}
                imageWidth={portraits[index]?.width}
                imageHeight={portraits[index]?.height}
              >
                {shepherd.name === ELIAS && (
                  <>
                    <PupilLayer src={portraits[index]?.image} />
                    <ShardTrigger
                      id="peters-cross"
                      label={copy.shardAriaLabel}
                      className="am-shepherds__neck-cross"
                    />
                  </>
                )}
              </EmptyFrame>
              <div className="am-plaque am-shepherds__plaque">
                <h2 className="am-shepherds__name">{shepherd.name}</h2>
                <p className="am-shepherds__years">{shepherd.years}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="am-shepherds__caption">{copy.portraitCaption}</p>

        <SigilDivider className="am-shepherds__divider" />

        <p tabIndex={0} className="am-shepherds__hidden-line">
          {copy.hiddenLine}
        </p>

        <Scripture verse={VERSES.john10_11} className="am-shepherds__scripture" />
      </section>
    </PageShell>
  )
}
