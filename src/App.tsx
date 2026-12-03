import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'
import { SoundProvider } from './features/archive/audio/SoundContext'

const ArchiveRoutes = lazy(() => import('./features/archive/ArchiveRoutes'))
const RevealPage = lazy(() => import('./features/transformation/RevealPage'))

function App() {
  return (
    <SoundProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="join" element={<JoinPage />} />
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
            <ArchiveRoutes />
          </Suspense>
        }
      />
    </Routes>
    </SoundProvider>
  )
}

export default App
