import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX
      mousePos.current.y = e.clientY
      dot.style.left = e.clientX + 'px'
      dot.style.top = e.clientY + 'px'
    }

    const animate = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.1
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.1
      ring.style.left = ringPos.current.x + 'px'
      ring.style.top = ringPos.current.y + 'px'
      requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove)
    const raf = requestAnimationFrame(animate)

    // Add hover class to interactive elements
    const addHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, [data-cursor], .project-entry, .skill-cluster, .hobby-tag, .tech-pill, .marquee-item')
      interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
          dot.classList.add('hovering')
          ring.classList.add('hovering')
        })
        el.addEventListener('mouseleave', () => {
          dot.classList.remove('hovering')
          ring.classList.remove('hovering')
        })
      })
    }

    // Run initially and re-run on DOM changes
    addHoverListeners()
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
