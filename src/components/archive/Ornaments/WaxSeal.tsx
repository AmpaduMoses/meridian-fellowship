import type { CSSProperties, ReactNode } from 'react'
import { Pentagram } from '../Atmosphere'
import { InvertedCross } from './InvertedCross'
import './Ornaments.css'

export interface WaxSealProps {
  className?: string
  style?: CSSProperties
  children?: ReactNode
}

/** A red wax disc with an inner ring. Shows an inverted cross unless children replace it. */
export function WaxSeal({ className, style, children }: WaxSealProps) {
  return (
    <div
      className={['am-wax', 'am-wax-seal', className].filter(Boolean).join(' ')}
      style={style}
      aria-hidden="true"
    >
      <div className="am-wax-seal__ring">
        <Pentagram className="am-wax-seal__penta" opacity={0.4} />
        {children ?? <InvertedCross className="am-wax-seal__cross" />}
      </div>
    </div>
  )
}
