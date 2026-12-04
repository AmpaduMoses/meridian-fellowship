import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/fonts.css'
import './index.css'
import App from './App.tsx'
import { applyGameRules, handleResetParam } from './features/state/gameState'

// /?reset=1 starts the whole site over; then make sure the saved state is consistent.
handleResetParam()
applyGameRules()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
