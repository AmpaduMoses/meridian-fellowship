import { useEffect, useRef, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { ShardsProvider, useShards } from '../../components/archive/Shards/ShardsContext'
import { useConsoleLayer } from '../console/useConsoleLayer'
import { readStoredFullName } from './playerName'
import { signupUi } from '../../content/signup'
import { useJudge } from '../judge/JudgeProvider'
import { firstNameOf, isJoined, readJoinedAt } from '../registration/storage'
import { useAbsenceTitle } from '../transformation/useAbsenceTitle'
import { MailNotification } from '../../components/archive/MailNotification'
import { ContentNote } from '../../components/archive/ContentNote/ContentNote'
import {
  hasSeenContentNote,
  rememberContentNote,
} from '../../components/archive/ContentNote/contentNoteStorage'

import { useFavicon } from './useFavicon'
import { useAntiChoir } from './audio/useAntiChoir'
import { archivePath } from './routes'

const BODY_CLASS = 'am-body'

/**
 * Join first: every archive route needs a stored name. Judge mode (?demo=1, kept
 * by JudgeProvider) gets in without one, with the name [unrecorded], and records nothing.
 */
export function ArchiveLayout() {
  const { judge } = useJudge()
  if (!judge && !isJoined()) {
    return <Navigate replace to="/join" state={{ notice: signupUi.joinRequiredNote }} />
  }
  return <ArchiveFrame />
}

/** Mounts the dark console layer inside ShardsProvider, which supplies the found shards. */
function ArchiveConsole() {
  useConsoleLayer('dark', useShards().found)
  return null
}

function ArchiveFrame() {
  useFavicon()
  const { pathname, hash } = useLocation()
  useAntiChoir(pathname.replace(/\/+$/, '') === archivePath('daylight'))
  // Judge mode seeds no real name: the archive shows the placeholder [unrecorded] (JUDGE_NAME) for an empty name.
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
    <>
      <MemberProvider seedName={seedName} seedJoinedAt={seedJoinedAt}>
        <ShardsProvider>
          <ArchiveConsole />
          <div ref={pageRef} style={{ display: 'contents' }}>
            <Outlet />
          </div>
          <MailNotification pathname={pathname} />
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
    </>
  )
}

export default ArchiveLayout
