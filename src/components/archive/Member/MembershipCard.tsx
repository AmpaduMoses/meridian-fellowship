import { EyeTriangle } from '../Atmosphere'
import { GoldRule } from '../Ornaments/Rules'
import { GuillocheBorder } from '../Ornaments/GuillocheBorder'
import { InvertedCross } from '../Ornaments/InvertedCross'
import { Sigil } from '../Ornaments/Sigil'
import { WaxSeal } from '../Ornaments/WaxSeal'
import { membershipContent as c } from '../../../content/archive/membership'
import { JoinedLine } from './JoinedLine'
import { nameLength } from './nameLength'

export interface MembershipCardProps {
  /** The name as printed so far (shorter than `fullName` while typing). */
  shownName: string
  /** The complete name, used as the accessible name while the card types on. */
  fullName: string
  typing?: boolean
  stamped?: boolean
}

/**
 * The membership card, shared by the Membership page and the Reveal.
 * Needs MemberProvider above it (JoinedLine reads the join time from it) and
 * the `.am-root` scope plus MembershipPage.css for its look.
 */
export function MembershipCard({ shownName, fullName, typing = false, stamped = false }: MembershipCardProps) {
  return (
    <div className="am-membership__card-wrap">
      <div className="am-brass am-membership__edge">
        <article className="am-membership__card">
          <div className="am-membership__inner" aria-hidden="true" />
          <GuillocheBorder className="am-membership__guilloche" />
          <InvertedCross className="am-membership__corner am-membership__corner--tl" />
          <InvertedCross className="am-membership__corner am-membership__corner--tr" />
          <InvertedCross className="am-membership__corner am-membership__corner--bl" />
          <InvertedCross className="am-membership__corner am-membership__corner--br" />
          <EyeTriangle className="am-membership__eye" opacity={0.28} />
          <header className="am-membership__card-head">
            <div className="am-membership__brand">
              <Sigil className="am-membership__sigil" />
              <span className="am-membership__org">{c.cardOrg}</span>
            </div>
            <span className="am-membership__kind">{c.cardLabel}</span>
          </header>
          <div className="am-membership__ident">
            <p className="am-membership__motto">{c.cardMotto}</p>
            <p
              className="am-membership__name"
              data-length={nameLength(fullName)}
              aria-label={typing ? fullName : undefined}
            >
              {shownName}
              {typing && <span aria-hidden="true" className="am-membership__caret" />}
            </p>
            <h2 className="am-membership__number">{c.cardNumber}</h2>
          </div>
          {stamped && (
            <WaxSeal className="am-membership__seal">
              <span className="am-membership__seal-text">{c.sealLabel}</span>
            </WaxSeal>
          )}
          <footer className="am-membership__card-foot">
            <GoldRule />
            <div className="am-membership__foot-row">
              <JoinedLine className="am-membership__joined" />
              <p className="am-lucia-script am-membership__received">{c.cardReceivedBy}</p>
            </div>
          </footer>
        </article>
      </div>
    </div>
  )
}
