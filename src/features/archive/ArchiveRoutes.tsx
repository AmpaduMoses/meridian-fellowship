import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import '../../styles/antimeridian.css'
import { ArchiveLayout } from './ArchiveLayout'

const ArchiveHomePage = lazy(() => import('../../pages/archive/ArchiveHomePage'))
const ArchivesPage = lazy(() => import('../../pages/archive/ArchivesPage'))
const WritingsPage = lazy(() => import('../../pages/archive/WritingsPage'))
const RitualsPage = lazy(() => import('../../pages/archive/RitualsPage'))
const CorrespondencePage = lazy(() => import('../../pages/archive/CorrespondencePage'))
const ShepherdsPage = lazy(() => import('../../pages/archive/ShepherdsPage'))
const LightbearersPage = lazy(() => import('../../pages/archive/LightbearersPage'))
const ExposedPage = lazy(() => import('../../pages/archive/ExposedPage'))
const MirrorRoomPage = lazy(() => import('../../pages/archive/MirrorRoomPage'))
const MembershipPage = lazy(() => import('../../pages/archive/MembershipPage'))
const WayOutPage = lazy(() => import('../../pages/archive/WayOutPage'))
const ExaminationPage = lazy(() => import('../../pages/archive/ExaminationPage'))
const DaylightPage = lazy(() => import('../../pages/archive/DaylightPage'))
const KeptPage = lazy(() => import('../../pages/archive/KeptPage'))
const ArchiveNotFoundPage = lazy(() => import('../../pages/archive/ArchiveNotFoundPage'))

export default function ArchiveRoutes() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<ArchiveLayout />}>
          <Route index element={<ArchiveHomePage />} />
          <Route path="archives" element={<ArchivesPage />} />
          <Route path="writings" element={<WritingsPage />} />
          <Route path="rituals" element={<RitualsPage />} />
          <Route path="correspondence" element={<CorrespondencePage />} />
          <Route path="shepherds" element={<ShepherdsPage />} />
          <Route path="lightbearers" element={<LightbearersPage />} />
          <Route path="exposed" element={<ExposedPage />} />
          <Route path="mirror-room" element={<MirrorRoomPage />} />
          <Route path="membership" element={<MembershipPage />} />
          <Route path="way-out" element={<WayOutPage />} />
          <Route path="examination" element={<ExaminationPage />} />
          <Route path="daylight" element={<DaylightPage />} />
          <Route path="kept" element={<KeptPage />} />
          <Route path="*" element={<ArchiveNotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
