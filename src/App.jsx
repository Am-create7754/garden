import { MotionConfig } from 'framer-motion'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import MobileActionBar from './components/MobileActionBar.jsx'
import { EstimateProvider } from './context/EstimateContext.jsx'
import Home from './pages/Home.jsx'
import Credits from './pages/Credits.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <EstimateProvider>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-lime focus:px-4 focus:py-3 focus:font-bold focus:text-forest-ink"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
        <MobileActionBar />
      </EstimateProvider>
    </MotionConfig>
  )
}
