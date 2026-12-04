import { useLocation } from 'react-router-dom'
import { GlitchSuspend } from '../features/glitch/GlitchContext'
import { JoinFlow } from '../features/registration/JoinFlow'

interface JoinLocationState {
  notice?: string
}

/** The "Become a member" flow. Redirects from the archive arrive here with a calm note. */
const JoinPage = () => {
  const state = useLocation().state as JoinLocationState | null
  return (
    <>
      <GlitchSuspend />
      <JoinFlow notice={typeof state?.notice === 'string' ? state.notice : undefined} />
    </>
  )
}

export default JoinPage
