import { formatJoinedAt } from '../../../features/archive/rules/member'
import { LabelledField } from '../LabelledField/LabelledField'
import { useMember } from './MemberContext'

export interface JoinedLineProps {
  className?: string
}

/** "Joined:" and "Leaves:" as two separate lines. "never." is red (#B3141B). */
export function JoinedLine({ className }: JoinedLineProps) {
  const { joinedAt } = useMember()
  return (
    <div className={className}>
      <LabelledField label="Joined" value={joinedAt ? formatJoinedAt(joinedAt) : 'recording…'} />
      <LabelledField label="Leaves" value={<span className="am-field__never">never.</span>} />
    </div>
  )
}
