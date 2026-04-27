import { useEffect, useRef } from 'react'

export default function PoetrySection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const verses = entry.target.querySelectorAll('.poetry-verse')
            verses.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), 400 + i * 800)
            })
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 200)
            })
          }
        })
      },
      { threshold: 0.3 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="poetry-section section" id="poetry" ref={sectionRef}>
      <div className="section-marker purple reveal">05 / कविता</div>

      <h2 className="poetry-devanagari-title reveal">
        कोड और कविता
      </h2>

      <p className="poetry-verse">
        जहाँ कोड की पंक्तियाँ समाप्त होती हैं,
      </p>
      <p className="poetry-verse">
        वहाँ एक कविता की शुरुआत होती है।
      </p>
      <p className="poetry-verse">
        स्क्रीन की रोशनी में छिपा है एक सपना,
      </p>
      <p className="poetry-verse">
        जो कभी कोड बनता है, कभी अपना।
      </p>

      <div className="poetry-attribution reveal">
        — Aditya Rasal
      </div>

      {/* Guitar silhouette SVG */}
      <svg className="poetry-guitar-silhouette" viewBox="0 0 100 250" fill="currentColor">
        <ellipse cx="50" cy="180" rx="35" ry="50" opacity="0.3"/>
        <ellipse cx="50" cy="100" rx="25" ry="35" opacity="0.2"/>
        <rect x="47" y="10" width="6" height="100" opacity="0.15"/>
        <rect x="44" y="5" width="12" height="15" rx="0" opacity="0.1"/>
      </svg>
    </section>
  )
}
