import { formatJoinedAt } from '../../../features/archive/rules/member';
import { useMember } from './MemberContext';

export interface JoinedLineProps {
  className?: string;
}

export function JoinedLine({ className }: JoinedLineProps) {
  const { joinedAt } = useMember();
  return (
    <span className={className}>
      Joined: {joinedAt ? formatJoinedAt(joinedAt) : 'recording…'}.{' '}
      <span>Leaves: never.</span>
    </span>
  );
}
