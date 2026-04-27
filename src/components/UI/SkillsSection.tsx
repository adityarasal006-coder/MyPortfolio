import { useEffect, useRef } from 'react'
import { skillClusters } from '../../data/projects'

const DevIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <path d="M16 18L8 24L16 30" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M32 18L40 24L32 30" stroke="#00ff88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M28 14L20 34" stroke="#00ff88" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const DesignIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="12" stroke="#ff44aa" strokeWidth="2"/>
    <circle cx="24" cy="24" r="4" fill="#ff44aa"/>
    <path d="M24 8V12M24 36V40M8 24H12M36 24H40" stroke="#ff44aa" strokeWidth="2" strokeLinecap="round"/>
  </svg>
)

const ToolsIcon = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <rect x="10" y="14" width="28" height="20" rx="2" stroke="#4488ff" strokeWidth="2"/>
    <path d="M10 20H38" stroke="#4488ff" strokeWidth="2"/>
    <circle cx="15" cy="17" r="1.5" fill="#4488ff"/>
    <circle cx="20" cy="17" r="1.5" fill="#4488ff"/>
    <circle cx="25" cy="17" r="1.5" fill="#4488ff"/>
  </svg>
)

const icons = {
  dev: <DevIcon />,
  design: <DesignIcon />,
  tools: <ToolsIcon />,
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150)
            })
            // Animate skill bars
            const bars = entry.target.querySelectorAll('.skill-item-bar-fill') as NodeListOf<HTMLElement>
            bars.forEach((bar, i) => {
              setTimeout(() => {
                bar.style.width = bar.dataset.level + '%'
              }, 400 + i * 80)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="skills-section section" id="skills" ref={sectionRef}>
      <div className="skills-header reveal">
        <div className="skills-label">03 — Capabilities</div>
        <h2 className="skills-title">Skills</h2>
      </div>

      <div className="skills-clusters">
        {skillClusters.map((cluster) => (
          <div key={cluster.type} className={`skill-cluster ${cluster.type} reveal`}>
            <div className="skill-cluster-icon">{icons[cluster.type]}</div>
            <h3 className="skill-cluster-title">{cluster.title}</h3>
            <p className="skill-cluster-subtitle">{cluster.subtitle}</p>
            <div className="skill-list">
              {cluster.skills.map((skill) => (
                <div key={skill.name} className="skill-item">
                  <span className="skill-item-name">{skill.name}</span>
                  <div className="skill-item-bar">
                    <div
                      className="skill-item-bar-fill"
                      data-level={skill.level}
                      style={{ width: '0%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
