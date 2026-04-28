import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export let lenis: Lenis | null = null

export function useSmoothScroll() {
  const velocityRef = useRef(0)

  useEffect(() => {
    lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Swiss UI standard
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenis.on('scroll', (e: any) => {
      velocityRef.current = e.velocity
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

  return { getVelocity: () => velocityRef.current }
}
