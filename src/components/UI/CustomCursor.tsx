import { useState, useEffect } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [linkHovered, setLinkHovered] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName.toLowerCase() === 'button' || target.tagName.toLowerCase() === 'a') {
        setLinkHovered(true)
      } else {
        setLinkHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [])

  return (
    <div className="custom-cursor">
      <div 
        className="cursor-dot" 
        style={{ left: \`\${position.x}px\`, top: \`\${position.y}px\` }} 
      />
      <div 
        className="cursor-ring" 
        style={{ 
          left: \`\${position.x}px\`, 
          top: \`\${position.y}px\`,
          width: linkHovered ? '64px' : '32px',
          height: linkHovered ? '64px' : '32px',
          borderColor: linkHovered ? 'var(--neon-green)' : 'var(--neon-red)'
        }} 
      />
    </div>
  )
}
