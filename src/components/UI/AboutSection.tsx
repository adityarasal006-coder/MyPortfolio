import { personalInfo } from '../../data/projects'

export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="section-marker reveal">02 / Identity Record</div>
      <h2 className="section-title reveal">The Architect</h2>
      
      <div className="grid-2">
        <div className="about-text-content">
          <p className="about-bio reveal">{personalInfo.bio}</p>
          <p className="about-bio reveal">{personalInfo.workStyle}</p>
        </div>
        
        <div className="rpg-stats-container">
          {Object.entries(personalInfo.stats).map(([key, value], i) => (
            <div className="rpg-stat reveal" key={key} style={{ transitionDelay: \`\${i * 0.15}s\` }}>
              <span className="rpg-label">{key.toUpperCase()}</span>
              <div className="rpg-bar">
                <div className="rpg-fill" style={{ width: \`\${value}%\` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
