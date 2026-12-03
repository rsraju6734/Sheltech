import { MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { ToastProvider } from './components/Toast'
import { About } from './pages/About'
import { Career } from './pages/Career'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { Landowner } from './pages/Landowner'
import { Media } from './pages/Media'
import { NotFound } from './pages/NotFound'
import { ProjectPage } from './pages/Project'
import { Projects } from './pages/Projects'
import { Sapphire } from './pages/Sapphire'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <motion.main
      id="main"
      key={location.pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="flex-1"
      tabIndex={-1}
    >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route
            path="residential"
            element={<Projects division="Residential" title="Homes planned around daylight." intro="Towers, podium gardens and the Sapphire Series. All project information in this concept is demonstration content." />}
          />
          <Route
            path="commercial"
            element={<Projects division="Commercial" title="Workplaces that hold the street." intro="Office buildings and mixed-use frontages, designed for long-term ownership. All project information in this concept is demonstration content." />}
          />
          <Route path="sapphire" element={<Sapphire />} />
          <Route path="landowner" element={<Landowner />} />
          <Route path="media" element={<Media />} />
          <Route path="career" element={<Career />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
      </Routes>
    </motion.main>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ToastProvider>
          <ScrollToTop />
          <a
            href="#main"
            className="sr-only z-[100] rounded-full bg-navy px-5 py-2.5 text-bone focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <div className="flex min-h-svh flex-col">
            <Header />
            <Pages />
            <Footer />
          </div>
        </ToastProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}
