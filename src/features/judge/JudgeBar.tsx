import { Link } from 'react-router-dom'
import './JudgeBar.css'

interface JudgeBarProps {
  showShards: boolean
  onToggle: (v: boolean) => void
  toggleLabel: string
  skipLabel: string
  skipTo: string
}

export function JudgeBar({ showShards, onToggle, toggleLabel, skipLabel, skipTo }: JudgeBarProps) {
  return (
    <div className="judge-bar" role="region" aria-label="Judge controls">
      <label className="judge-bar__toggle">
        <input type="checkbox" checked={showShards} onChange={(e) => onToggle(e.target.checked)} />
        <span>{toggleLabel}</span>
      </label>
      <Link className="judge-bar__skip" to={skipTo}>
        {skipLabel}
      </Link>
    </div>
  )
}
