import { Link } from 'react-router-dom'
import { A11Y_LABELS, LEAVE_HREF } from '../../../content/archive/shell'
import './PageShell.css'

/** Always-visible way out to the light-side homepage. */
export function LeaveControl() {
  return (
    <Link to={LEAVE_HREF} className="am-float am-leave" aria-label={A11Y_LABELS.leave}>
      {A11Y_LABELS.leaveVisible}
    </Link>
  )
}
