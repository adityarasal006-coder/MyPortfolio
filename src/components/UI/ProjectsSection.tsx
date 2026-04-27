import { useEffect, useRef } from 'react'
import { projects } from '../../data/projects'

const ArrowIcon = () => (
  <svg viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const reveals = entry.target.querySelectorAll('.reveal')
          if (entry.isIntersecting) {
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
    <section className="projects-section section" id="projects" ref={sectionRef}>
      <div className="projects-header reveal">
        <div className="projects-label">02 — Selected Work</div>
        <h2 className="projects-title">Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <a
            key={project.id}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card reveal"
            style={{ textDecoration: 'none', animationDelay: `${i * 0.1}s` }}
          >
            <div className="project-card-image">
              <div className="project-card-image-placeholder" style={{ color: project.color }}>
                0{project.id}
              </div>
            </div>
            <div className="project-card-content">
              <div className="project-card-number">Project 0{project.id}</div>
              <h3 className="project-card-title">{project.title}</h3>
              <p className="project-card-desc">{project.description}</p>
              <div className="project-card-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-pill">{tech}</span>
                ))}
              </div>
              <div className="project-card-link" style={{ color: project.color }}>
                View Project <ArrowIcon />
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
