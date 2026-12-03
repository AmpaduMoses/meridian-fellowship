import type { ReactNode } from 'react'
import './LabelledField.css'

export interface LabelledFieldProps {
  /** The label without its colon, e.g. "Joined". The colon is added here. */
  label: string
  value: ReactNode
  className?: string
}

/**
 * One labelled value on its own line: label (the page's label font), then value
 * (the page's body font). Label and value are separate elements, so two fields
 * never share a text node. See the "Labelled fields" rule in design.md.
 */
export function LabelledField({ label, value, className }: LabelledFieldProps) {
  return (
    <div className={className ? `am-field ${className}` : 'am-field'}>
      <span className="am-field__label">{label}:</span>{' '}
      <span className="am-field__value">{value}</span>
    </div>
  )
}

export default LabelledField
