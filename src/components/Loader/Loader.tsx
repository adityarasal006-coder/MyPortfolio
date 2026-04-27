import { useState, useEffect } from 'react'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  const name = 'ADITYA VINOD RASAL'

  useEffect(() => {
    // Check if loader already shown this session
    if (sessionStorage.getItem('loaderShown') === 'true') {
      setLoaded(true)
      onComplete()
      return
    }

    let current = 0
    const interval = setInterval(() => {
      current += Math.random() * 6 + 1.5
      if (current >= 100) {
        current = 100
        clearInterval(interval)
        setTimeout(() => {
          setLoaded(true)
          sessionStorage.setItem('loaderShown', 'true')
          setTimeout(onComplete, 900)
        }, 500)
      }
      setProgress(Math.floor(current))
    }, 60)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className={`loader-screen ${loaded ? 'loaded' : ''}`}>
      <div className="loader-monogram">AR</div>
      <div className="loader-line" />
      <div className="loader-name">
        {name.split('').map((char, i) => (
          <span
            key={i}
            style={{ animationDelay: `${1.2 + i * 0.045}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
      <div className="loader-bar-container">
        <div className="loader-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="loader-percentage">INITIALIZING {progress}%</div>
      <div className="loader-subtitle">Building the world...</div>
    </div>
  )
}
