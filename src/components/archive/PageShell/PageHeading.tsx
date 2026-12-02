import type { ReactNode } from 'react'
import './PageShell.css'

export interface PageHeadingProps {
  eyebrow: string
  title: string
  /** Typewriter intro text. */
  children?: ReactNode
  className?: string
}

/** Heading block shared by the rooms: centred eyebrow, blackletter title (the page's one h1), typewriter intro. */
export function PageHeading({ eyebrow, title, children, className }: PageHeadingProps) {
  const classes = className ? `am-heading ${className}` : 'am-heading'
  return (
    <div className={classes}>
      <p className="am-heading__eyebrow">{eyebrow}</p>
      <h1 className="am-heading__title am-engraved">{title}</h1>
      {children && <p className="am-heading__intro">{children}</p>}
    </div>
  )
}
