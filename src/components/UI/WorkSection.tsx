import { useEffect, useRef } from 'react'
import { projects } from '../../data/projects'

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function WorkSection() {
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
      { threshold: 0.08 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="work-section section" id="projects" ref={sectionRef}>
      <div className="work-header reveal">
        <div className="section-marker blue">04 / Work</div>
        <h2 className="section-title work-title">Things I've Built</h2>
      </div>

      {projects.map((project, i) => (
        <div key={project.id} className="project-entry reveal">
          <div className="project-entry-number">0{project.id}</div>

          <div>
            <h3 className="project-entry-name">{project.title}</h3>
            <div className="project-tags">
              {project.stack.map((tech) => (
                <span key={tech} className="tech-pill">{tech}</span>
              ))}
            </div>
            <p className="project-entry-desc">{project.description}</p>
            <div className="project-entry-links">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ padding: '10px 20px', fontSize: '11px' }}
              >
                View Project <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="project-media">
            <div className="project-media-inner">
              <div className="project-media-placeholder" style={{ color: project.color }}>
                0{project.id}
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="work-footer-link reveal">
        <a href="https://github.com/adityarasal006-coder" target="_blank" rel="noopener noreferrer">
          → All Projects at GitHub.com/adityarasal006-coder
        </a>
      </div>
    </section>
  )
}
