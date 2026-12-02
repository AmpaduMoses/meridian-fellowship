import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SoundProvider } from './audio/SoundContext'
import { MemberProvider } from '../../components/archive/Member/MemberContext'
import { ShardsProvider } from '../../components/archive/Shards/ShardsContext'
import { readPlayerName } from './playerName'

const BODY_CLASS = 'am-body'

export function ArchiveLayout() {
  const { pathname, hash } = useLocation()
  const [seedName] = useState<string | undefined>(() => readPlayerName())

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
          <Outlet />
        </ShardsProvider>
      </MemberProvider>
    </SoundProvider>
  )
}

export default ArchiveLayout
