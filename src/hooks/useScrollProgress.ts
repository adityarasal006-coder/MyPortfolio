import { useState, useEffect } from 'react'
import Lenis from 'lenis'

export let lenis: Lenis | null = null

export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenis.on('scroll', (e: any) => {
      // e.progress is beautifully exactly 0.0 to 1.0 representing top to bottom of window scroll!
      setProgress(e.progress)
    })

    const raf = (time: number) => {
      lenis?.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis?.destroy()
      lenis = null
    }
  }, [])

  return progress
}
