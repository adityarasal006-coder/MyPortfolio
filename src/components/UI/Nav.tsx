interface NavProps {
  activeSection: number
  onNavigate: (section: number) => void
}

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'arsenal', label: 'Arsenal' },
  { id: 'projects', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

export default function Nav({ activeSection, onNavigate }: NavProps) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => onNavigate(0)}>
        <span className="nav-logo-text">AR</span>
      </div>
      <ul className="nav-links">
        {sections.map((section, i) => (
          <li key={section.id}>
            <a
              onClick={(e) => { e.preventDefault(); onNavigate(i) }}
              className={activeSection === i ? 'active' : ''}
            >
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
