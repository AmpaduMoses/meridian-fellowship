import type { ReactNode } from 'react'
import type { ScriptureVerse } from '../../../content/archive/verses'
import './Ornaments.css'

export interface ScriptureProps {
  verse: ScriptureVerse
  /** Optional extra content rendered after the quotation, before the reference. */
  children?: ReactNode
  className?: string
}

/** Scripture, King James Version, quoted exactly. The reference sits below the text. */
export function Scripture({ verse, children, className }: ScriptureProps) {
  return (
    <blockquote className={['am-scripture', className].filter(Boolean).join(' ')}>
      <p className="am-scripture__text">{`\u201C${verse.text}\u201D`}</p>
      {children}
      <footer className="am-scripture__reference">{`\u2014 ${verse.reference}`}</footer>
    </blockquote>
  )
}
