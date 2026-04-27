import { useState, useEffect, useCallback, useRef } from 'react'

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState(0)
  const rafRef = useRef<number>(0)

  const handleScroll = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const p = Math.min(Math.max(scrollTop / docHeight, 0), 1)
      setProgress(p)

      // 6 sections: hero, about, arsenal, projects, poetry, contact
      const sectionIndex = Math.min(Math.floor(p * 6), 5)
      setActiveSection(sectionIndex)
    })
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [handleScroll])

  return { progress, activeSection }
}
