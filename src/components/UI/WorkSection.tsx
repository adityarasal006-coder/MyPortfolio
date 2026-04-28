import { projects } from '../../data/projects'

export default function WorkSection() {
  return (
    <section className="section" id="projects">
      <div className="section-marker reveal">03 / Combat Logs</div>
      <h2 className="section-title reveal">The Archives</h2>
      
      <div className="projects-grid">
        {projects.map((project, i) => (
          <div className="project-card reveal" key={project.id} style={{ transitionDelay: \`\${i * 0.15}s\` }}>
            <div className="project-number">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="project-details">
              <h3 className="project-title" style={{ color: project.color }}>{project.title}</h3>
              <p className="about-bio" style={{ maxWidth: '600px' }}>{project.description}</p>
              
              <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
                {project.stack.map(tech => (
                  <span key={tech} className="project-tech">[{tech.toUpperCase()}]</span>
                ))}
              </div>
              
              <a href={project.link} target="_blank" rel="noopener noreferrer" 
                 style={{ 
                   display: 'inline-block', marginTop: '32px', fontFamily: 'var(--font-mono)',
                   fontSize: '12px', letterSpacing: '0.2em', color: project.color, textDecoration: 'none',
                   borderBottom: \`1px solid \${project.color}\`, paddingBottom: '4px'
                 }}>
                [ INITIATE SECURE LINK ]
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
