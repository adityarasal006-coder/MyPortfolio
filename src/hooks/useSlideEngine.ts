import { useState, useEffect, useCallback, useRef } from 'react'

export const TOTAL_SLIDES = 8 // Hero, About, Arsenal, Work, Certifications, Achievements, Poetry, Contact

export function useSlideEngine() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionProgress, setTransitionProgress] = useState(0)
  
  const frameRef = useRef(0)
  const isLocked = useRef(false)

  const triggerSlideTransition = useCallback((nextSlide: number) => {
    if (isLocked.current || nextSlide < 0 || nextSlide >= TOTAL_SLIDES || nextSlide === activeSlide) return

    isLocked.current = true
    setIsTransitioning(true)
    setActiveSlide(nextSlide)

    // The Active Theory Liquid/Glitch VFX Transition lasts ~1.2 seconds!
    const duration = 1200
    const startTime = performance.now()

    const animateTransition = (time: number) => {
      const elapsed = time - startTime
      const progress = Math.min(elapsed / duration, 1.0)
      
      // Send 0 -> 1 -> 0 peak data for the WebGL shader to explode then calm down
      // using a sine wave curve for the water peak
      const peakWarp = Math.sin(progress * Math.PI)
      setTransitionProgress(peakWarp)

      if (progress < 1.0) {
        frameRef.current = requestAnimationFrame(animateTransition)
      } else {
        setIsTransitioning(false)
        setTransitionProgress(0)
        
        // Cooldown before allowing next scroll so the user doesn't blast through slides
        setTimeout(() => {
          isLocked.current = false
        }, 500)
      }
    }

    frameRef.current = requestAnimationFrame(animateTransition)
  }, [activeSlide])

  useEffect(() => {
    let wheelDelta = 0
    let lastWheelTime = Date.now()

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now()
      // Reset accumulator if it's been a while (clean stops)
      if (now - lastWheelTime > 150) wheelDelta = 0
      lastWheelTime = now

      wheelDelta += e.deltaY

      if (!isLocked.current) {
        if (wheelDelta > 100) {
          triggerSlideTransition(activeSlide + 1)
          wheelDelta = 0
        } else if (wheelDelta < -100) {
          triggerSlideTransition(activeSlide - 1)
          wheelDelta = 0
        }
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [activeSlide, triggerSlideTransition])

  return { activeSlide, isTransitioning, transitionProgress, triggerSlideTransition }
}
