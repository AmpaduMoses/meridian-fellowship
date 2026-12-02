import type { ReactNode } from 'react'
import './PageShell.css'

export interface ExhibitProps {
  label: string
  title: string
  children: ReactNode
  className?: string
}

/** A dark card holding one object to examine. */
export function Exhibit({ label, title, children, className }: ExhibitProps) {
  const classes = className ? `am-exhibit am-exhibit-card ${className}` : 'am-exhibit am-exhibit-card'
  return (
    <article className={classes}>
      <p className="am-exhibit-card__label">{label}</p>
      <h3 className="am-exhibit-card__title">{title}</h3>
      <div className="am-exhibit-card__body">{children}</div>
    </article>
  )
}
