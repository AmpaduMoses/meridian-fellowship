import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SoundProvider } from './audio/SoundContext'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { readPlayerName } from './playerName'
import { ContentNote } from '../../components/archive/ContentNote/ContentNote'
import {
  hasSeenContentNote,
  rememberContentNote,
} from '../../components/archive/ContentNote/contentNoteStorage'

import { useFavicon } from './useFavicon'

const BODY_CLASS = 'am-body'

export function ArchiveLayout() {
  useFavicon()
  const { pathname, hash } = useLocation()
  const [seedName] = useState<string | undefined>(() => readPlayerName())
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
      <MemberProvider seedName={seedName}>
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
