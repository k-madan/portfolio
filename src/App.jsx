import { useCallback, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Nav, Cursor, CommandPalette, RouteFx, Footer } from './components/chrome'
import { ToastProvider, LightboxProvider } from './components/ui'
import Home from './pages/Home'
import Work from './pages/Work'
import CaseStudy from './pages/CaseStudy'
import Designs from './pages/Designs'
import About from './pages/About'
import Resume from './pages/Resume'

export default function App() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || 'light')
  const [cmd, setCmd] = useState(false)
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const n = t === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = n
      localStorage.setItem('theme', n)
      return n
    })
  }, [])
  return (
    <ToastProvider>
      <LightboxProvider>
        <a href="#main" className="skip">Skip to content</a>
        <Cursor />
        <RouteFx />
        <Nav theme={theme} toggleTheme={toggleTheme} openCmd={() => setCmd(true)} />
        <CommandPalette open={cmd} setOpen={setCmd} toggleTheme={toggleTheme} />
        <main id="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="/designs" element={<Designs />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </LightboxProvider>
    </ToastProvider>
  )
}
