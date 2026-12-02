import { Sigil } from './Sigil'
import './Ornaments.css'

export interface RuleProps {
  className?: string
}

export function GoldRule({ className }: RuleProps) {
  return <div className={['am-gold-rule', 'am-rule', className].filter(Boolean).join(' ')} aria-hidden="true" />
}

/** Thin gold rule with a small diamond at its centre; sits under the header. */
export function DiamondRule({ className }: RuleProps) {
  return (
    <div className={['am-diamond-rule', className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className="am-gold-rule am-rule" />
      <span className="am-diamond-rule__gem" />
    </div>
  )
}

/** Section divider: gold rule, sigil, gold rule. */
export function SigilDivider({ className }: RuleProps) {
  return (
    <div className={['am-sigil-divider', className].filter(Boolean).join(' ')} aria-hidden="true">
      <div className="am-gold-rule am-sigil-divider__rule" />
      <Sigil className="am-sigil-divider__sigil" />
      <div className="am-gold-rule am-sigil-divider__rule" />
    </div>
  )
}
