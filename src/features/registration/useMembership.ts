import { useLocation } from 'react-router-dom'
import { isBound, isJoined, readFirstName } from './storage'

export interface Membership {
  joined: boolean
  bound: boolean
  firstName: string | undefined
}

/** The visitor's membership, re-read on every page change (it lives in sessionStorage). */
export function useMembership(): Membership {
  useLocation()
  return { joined: isJoined(), bound: isBound(), firstName: readFirstName() }
}
