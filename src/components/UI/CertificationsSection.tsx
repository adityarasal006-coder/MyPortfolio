import { useEffect, useRef } from 'react'
import { certifications } from '../../data/projects'

export default function CertificationsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.cert-card')
            cards.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), 150 + i * 150)
            })
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="certs-section section" id="certifications" ref={sectionRef}>
      <div className="section-header reveal">
        <div className="section-marker gold">05 / Certifications</div>
        <h2 className="section-title">Battle Trophies</h2>
        <p className="section-subtitle">Earned through discipline, verified by institutions.</p>
      </div>

      <div className="certs-grid">
        {certifications.map((cert) => (
          <div key={cert.id} className="cert-card">
            <div className="cert-card-glow" />
            <div className="cert-icon">{cert.icon}</div>
            <h3 className="cert-title">{cert.title}</h3>
            <div className="cert-issuer">{cert.issuer}</div>
            <div className="cert-date">{cert.date}</div>
            <div className="cert-badge">VERIFIED</div>
          </div>
        ))}
      </div>
    </section>
  )
}
