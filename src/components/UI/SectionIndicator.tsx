interface SectionIndicatorProps {
  activeSection: number
  onNavigate: (section: number) => void
}

const labels = ['Home', 'About', 'Arsenal', 'Work', 'Certs', 'Achieve', 'Poetry', 'Contact']

export default function SectionIndicator({ activeSection, onNavigate }: SectionIndicatorProps) {
  return (
    <div className="section-indicator">
      {labels.map((label, i) => (
        <div
          key={label}
          className={`section-dot ${activeSection === i ? 'active' : ''}`}
          data-label={label}
          onClick={() => onNavigate(i)}
        />
      ))}
    </div>
  )
}
