import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import PrayerPage from './pages/PrayerPage'
import { JudgeProvider } from './features/judge/JudgeProvider'
import ArchiveErrorBoundary from './components/ErrorBoundary/ArchiveErrorBoundary'
import { DoorChannelMount } from './features/doorChannel/DoorChannelMount'
import { SoundProvider } from './features/archive/audio/SoundContext'
import { TitleLock } from './features/tabTitle/TitleLock'
import { ScrollToTop } from './features/navigation/ScrollToTop'
import { GameRules } from './features/state/GameRules'

const ArchiveRoutes = lazy(() => import('./features/archive/ArchiveRoutes'))
const RevealPage = lazy(() => import('./features/transformation/RevealPage'))

function App() {
  return (
    <SoundProvider>
    <JudgeProvider>
    <DoorChannelMount />
    <TitleLock />
    <ScrollToTop />
    <GameRules />
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="join" element={<JoinPage />} />
        <Route path="prayer" element={<PrayerPage />} />
      </Route>
      <Route
        path="reveal"
        element={
          <Suspense fallback={null}>
            <RevealPage />
          </Suspense>
        }
      />
      <Route
        path="antimeridian/*"
        element={
          <Suspense fallback={null}>
            <ArchiveErrorBoundary>
              <ArchiveRoutes />
            </ArchiveErrorBoundary>
          </Suspense>
        }
      />
    </Routes>
    </JudgeProvider>
    </SoundProvider>
  )
}

export default App
