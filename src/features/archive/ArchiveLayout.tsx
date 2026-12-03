import { useEffect, useRef, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { SoundProvider } from './audio/SoundContext'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { readStoredFullName } from './playerName'
import { signupUi } from '../../content/signup'
import { firstNameOf, isJoined, readJoinedAt } from '../registration/storage'
import { useAbsenceTitle } from '../transformation/useAbsenceTitle'
import { ContentNote } from '../../components/archive/ContentNote/ContentNote'
import {
  hasSeenContentNote,
  rememberContentNote,
} from '../../components/archive/ContentNote/contentNoteStorage'

import { useFavicon } from './useFavicon'

const BODY_CLASS = 'am-body'

function isDemoSearch(search: string): boolean {
  return new URLSearchParams(search).get('demo') === '1'
}

/**
 * Join first: every archive route needs a stored name. Judge mode (?demo=1) gets in
 * without one (the name stays [unrecorded]) and records nothing; it is remembered
 * only in memory while this layout stays mounted.
 */
export function ArchiveLayout() {
  const { search } = useLocation()
  const [demo, setDemo] = useState(() => isDemoSearch(search))
  if (!demo && isDemoSearch(search)) setDemo(true)
  if (!demo && !isJoined()) {
    return <Navigate replace to="/join" state={{ notice: signupUi.joinRequiredNote }} />
  }
  return <ArchiveFrame />
}

function ArchiveFrame() {
  useFavicon()
  const { pathname, hash } = useLocation()
  const [seedName] = useState<string | undefined>(() => readStoredFullName())
  const [seedJoinedAt] = useState<Date | undefined>(() => readJoinedAt())
  useAbsenceTitle(firstNameOf(seedName) || undefined)
  const [noteOpen, setNoteOpen] = useState<boolean>(() => !hasSeenContentNote())
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const page = pageRef.current
    if (!page || !noteOpen) return
    page.setAttribute('inert', '')
    page.setAttribute('aria-hidden', 'true')
    return () => {
      page.removeAttribute('inert')
      page.removeAttribute('aria-hidden')
    }
  }, [noteOpen])

  useEffect(() => {
    document.body.classList.add(BODY_CLASS)
    return () => document.body.classList.remove(BODY_CLASS)
  }, [])

  useEffect(() => {
    if (hash.length > 1) {
      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        /* keep raw id */
      }
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <SoundProvider>
      <MemberProvider seedName={seedName} seedJoinedAt={seedJoinedAt}>
        <ShardsProvider>
          <div ref={pageRef} style={{ display: 'contents' }}>
            <Outlet />
          </div>
          {noteOpen ? (
            <ContentNote
              onContinue={() => {
                rememberContentNote()
                setNoteOpen(false)
              }}
            />
          ) : null}
        </ShardsProvider>
      </MemberProvider>
    </SoundProvider>
  )
}

export default ArchiveLayout
