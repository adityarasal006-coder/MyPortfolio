import { personalInfo } from '../../data/projects'

export default function Nav() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="at-hud-right">
      <div className="at-pill-container">
        <button onClick={() => handleScroll('projects')} className="at-pill-btn">WORK</button>
        <svg fill="currentColor" width="40" height="12" viewBox="0 0 100 20" xmlns="http://www.w3.org/2000/svg" className="at-pill-wave">
          <path d="M0,10 Q25,0 50,10 T100,10" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2"/>
        </svg>
        <button onClick={() => handleScroll('contact')} className="at-pill-btn">CONTACT</button>
      </div>
      
      <div className="at-sub-pill">
        <span className="at-arrow">&lt;&lt;</span>
        <span className="at-sub-text">1. ORIGIN - A</span>
        <span className="at-arrow">&gt;&gt;</span>
      </div>
    </nav>
  )
}
