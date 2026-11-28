import { Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import HomePage from './pages/HomePage'
import JoinPage from './pages/JoinPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="join" element={<JoinPage />} />
      </Route>
    </Routes>
  )
}

export default App
