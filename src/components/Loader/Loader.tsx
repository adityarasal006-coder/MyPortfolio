import { useEffect, useState } from 'react'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Simulate complex asset loading via interval
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            onComplete()
          }, 800) // The glitch out delay
          return 100
        }
        return p + Math.floor(Math.random() * 15)
      })
    }, 150)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: '#050508', zIndex: 9999,
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      fontFamily: '"Space Grotesk", monospace', color: '#00ff88'
    }}>
      <div style={{ marginBottom: '40px', fontSize: '24px', letterSpacing: '0.5em', textTransform: 'uppercase' }}>
        <span className="glitch" data-text="SYSTEM_INIT" style={{ fontSize: '24px' }}>SYSTEM_INIT</span>
      </div>
      
      <div style={{ width: '300px', height: '2px', background: 'rgba(0,255,136,0.2)', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, height: '100%',
          width: Math.min(progress, 100) + '%',
          background: '#00ff88', transition: 'width 0.2s',
          boxShadow: '0 0 10px rgba(0,255,136,0.8)'
        }} />
      </div>
      
      <div style={{ marginTop: '20px', fontSize: '10px', letterSpacing: '0.2em', color: '#888899' }}>
        LOADING ASSETS... {Math.min(progress, 100)}%
      </div>
    </div>
  )
}
