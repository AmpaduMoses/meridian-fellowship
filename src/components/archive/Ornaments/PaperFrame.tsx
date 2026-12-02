import './Ornaments.css'

export interface PaperFrameProps {
  className?: string
  label: string
}

/** A plain empty frame printed on paper: a ruled box with nothing in it. */
export function PaperFrame({ className, label }: PaperFrameProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={['am-paper-frame', className].filter(Boolean).join(' ')}
    />
  )
}
