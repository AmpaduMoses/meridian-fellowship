import { useLocation } from 'react-router-dom'
import { GlitchSuspend } from '../features/glitch/GlitchContext'
import { JoinFlow } from '../features/registration/JoinFlow'
import { AlreadyMember } from '../features/registration/AlreadyMember'
import { useMembership } from '../features/registration/useMembership'
import { memberAreaContent } from '../content/memberArea'

interface JoinLocationState {
  notice?: string
}

/** The "Become a member" flow. Redirects from the archive arrive here with a calm note. */
const JoinPage = () => {
  const state = useLocation().state as JoinLocationState | null
  const { joined, firstName } = useMembership()
  if (joined) {
    return (
      <>
        <GlitchSuspend />
        <AlreadyMember firstName={firstName ?? memberAreaContent.fallbackName} />
      </>
    )
  }
  return (
    <>
      <GlitchSuspend />
      <JoinFlow notice={typeof state?.notice === 'string' ? state.notice : undefined} />
    </>
  )
}

export default JoinPage
