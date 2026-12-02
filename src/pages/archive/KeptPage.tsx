import { Link } from 'react-router-dom'
import { JoinedLine } from '../../components/archive/Member/JoinedLine'
import { useMember } from '../../components/archive/Member/MemberContext'
import { GoldRule, Sigil, WaxSeal } from '../../components/archive/Ornaments'
import { PageShell } from '../../components/archive/PageShell/PageShell'
import { keptContent as copy } from '../../content/archive/kept'
import { archivePath } from '../../features/archive/routes'
import { UNRECORDED_NAME } from '../../features/archive/rules/member'
import { usePageMeta } from '../../features/archive/usePageMeta'
import './KeptPage.css'

export default function KeptPage() {
  usePageMeta(copy.meta.title, copy.meta.description)
  const { fullName } = useMember()
  return (
    <PageShell>
      <section className="am-kept">
        <article className="am-paper am-kept__paper">
          <div className="am-kept__border">
            <Sigil className="am-kept__sigil" />
            <p className="am-kept__label am-kept__org">{copy.organisation}</p>
            <h1 className="am-kept__title am-engraved-sm">{copy.title}</h1>
            <GoldRule className="am-kept__rule" />
            <p className="am-kept__label am-kept__awarded">{copy.awardedTo}</p>
            <p className="am-kept__name">{fullName || UNRECORDED_NAME}</p>
            <p className="am-kept__label am-kept__number">{copy.memberNumber}</p>
            <p className="am-kept__thanks">
              {copy.thanks} <span className="am-kept__bound">{copy.bound}</span>
            </p>
            <JoinedLine className="am-kept__joined" />
            <div className="am-kept__footer">
              <p className="am-lucia-script">{copy.receivedBy}</p>
              <WaxSeal className="am-kept__seal">
                <span className="am-kept__seal-text">{copy.sealText}</span>
              </WaxSeal>
            </div>
          </div>
        </article>
        <Link to={archivePath('home')} className="am-btn-rite am-kept__return">
          {copy.returnLabel}
        </Link>
      </section>
    </PageShell>
  )
}
