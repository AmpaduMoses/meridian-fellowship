import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'

const ArchiveRoutes = lazy(() => import('./features/archive/ArchiveRoutes'))

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="join" element={<JoinPage />} />
      </Route>
      <Route
        path="antimeridian/*"
        element={
          <Suspense fallback={null}>
            <ArchiveRoutes />
          </Suspense>
        }
      />
    </Routes>
  )
}

export default App
