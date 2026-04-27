import { useEffect, useRef } from 'react'
import { personalInfo } from '../../data/projects'

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 120)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-section section" id="about" ref={sectionRef}>
      <div className="about-grid">
        <div>
          <div className="reveal">
            <div className="section-marker green">02 / About</div>
            <h2 className="section-title about-title">The Builder Behind<br />The Code</h2>
          </div>

          <p className="about-bio reveal reveal-d1">{personalInfo.bio}</p>
          <p className="about-bio reveal reveal-d2">{personalInfo.workStyle}</p>

          <div className="about-detail-grid reveal reveal-d3">
            <div className="about-detail">
              <span className="about-detail-label">Location</span>
              <span className="about-detail-value">{personalInfo.location}</span>
            </div>
            <div className="about-detail">
              <span className="about-detail-label">Focus</span>
              <span className="about-detail-value">{personalInfo.focus}</span>
            </div>
          </div>

          <div className="workspace-card reveal reveal-d4">
            <div className="workspace-card-header">Environment · Workflow</div>
            <div className="workspace-row"><span className="workspace-emoji">☕</span> Espresso · Americano · Cold Brew — the fuel</div>
            <div className="workspace-row"><span className="workspace-emoji">🎵</span> Soft music always in the background</div>
            <div className="workspace-row"><span className="workspace-emoji">☀️</span> Natural sunlight · proper lighting</div>
            <div className="workspace-row"><span className="workspace-emoji">❄️</span> Comfortable AC · calm atmosphere</div>
            <div className="workspace-row"><span className="workspace-emoji">⚡</span> Dedicated workspace · uninterrupted internet</div>
          </div>

          <div className="hobby-section reveal reveal-d5">
            <div className="hobby-section-label">Beyond Code</div>
            <div className="hobby-tags">
              {personalInfo.hobbies.map((h) => (
                <span key={h} className="hobby-tag">{h}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="about-visual reveal reveal-d2">
          <div className="about-visual-frame">
            <div className="about-visual-initials">AR</div>
          </div>
        </div>
      </div>
    </section>
  )
}
