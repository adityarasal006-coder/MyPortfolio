import { useState, useCallback, useEffect, Suspense } from 'react'
import { useScrollProgress } from './hooks/useScrollProgress'
import Scene from './components/Scene/Scene'
import Loader from './components/Loader/Loader'
import Nav from './components/UI/Nav'
import CustomCursor from './components/UI/CustomCursor'
import HeroSection from './components/UI/HeroSection'
import AboutSection from './components/UI/AboutSection'
import ArsenalSection from './components/UI/ArsenalSection'
import WorkSection from './components/UI/WorkSection'
import PoetrySection from './components/UI/PoetrySection'
import ContactSection from './components/UI/ContactSection'
import SectionIndicator from './components/UI/SectionIndicator'

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { progress, activeSection } = useScrollProgress()

  const handleLoaderComplete = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const sectionIds = ['hero', 'about', 'arsenal', 'projects', 'poetry', 'contact']

  const handleNavigate = useCallback((sectionIndex: number) => {
    const el = document.getElementById(sectionIds[sectionIndex])
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (anchor) {
        e.preventDefault()
        const id = anchor.getAttribute('href')?.slice(1)
        if (id) {
          const el = document.getElementById(id)
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />

      {isLoaded && (
        <>
          <CustomCursor />

          <Suspense fallback={null}>
            <Scene progress={progress} />
          </Suspense>

          <Nav activeSection={activeSection} onNavigate={handleNavigate} />
          <SectionIndicator activeSection={activeSection} onNavigate={handleNavigate} />

          <div className="scroll-container">
            <HeroSection />
            <AboutSection />
            <ArsenalSection />
            <WorkSection />
            <PoetrySection />
            <ContactSection />

            <footer className="footer-strip">
              <span className="footer-text">Aditya Vinod Rasal © 2025</span>
              <span className="footer-text">Built with <span>logic</span> + creativity</span>
              <span className="footer-text">v2.0 · Pune, India</span>
            </footer>
          </div>
        </>
      )}
    </>
  )
}
