import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'
import CookieBanner from '../components/CookieBanner/CookieBanner'
import { GlitchProvider } from '../features/glitch/GlitchContext'
import { useConsoleLayer } from '../features/console/useConsoleLayer'
import { useLightChoir } from '../features/archive/audio/useLightChoir'
import { useTabCallTitle } from '../features/tabTitle/useTabCallTitle'

export default function Layout() {
  useTabCallTitle()
  useConsoleLayer('light')
  useLightChoir()
  return (
    <GlitchProvider>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
    </GlitchProvider>
  )
}
