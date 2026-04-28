import { useEffect, useRef } from 'react'
import { achievements } from '../../data/projects'

const typeColors: Record<string, string> = {
  combat: '#ff2a2a',
  legendary: '#ffcc66',
  mythic: '#cc44ff',
  epic: '#4488ff',
}

const typeLabels: Record<string, string> = {
  combat: 'COMBAT',
  legendary: 'LEGENDARY',
  mythic: 'MYTHIC',
  epic: 'EPIC',
}

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.ach-item')
            items.forEach((el, i) => {
              setTimeout(() => el.classList.add('unlocked'), 200 + i * 200)
            })
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 100)
            })
          }
        })
      },
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="ach-section section" id="achievements" ref={sectionRef}>
      <div className="section-header reveal">
        <div className="section-marker red">06 / Achievements</div>
        <h2 className="section-title">Achievement Unlocked</h2>
        <p className="section-subtitle">Every milestone is a boss fight won.</p>
      </div>

      <div className="ach-grid">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className={`ach-item type-${ach.type}`}
            style={{ '--ach-color': typeColors[ach.type] } as React.CSSProperties}
          >
            <div className="ach-item-glow" />
            <div className="ach-icon">{ach.icon}</div>
            <div className="ach-content">
              <h3 className="ach-title">{ach.title}</h3>
              <p className="ach-desc">{ach.description}</p>
            </div>
            <div className="ach-type" style={{ color: typeColors[ach.type] }}>
              {typeLabels[ach.type]}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
