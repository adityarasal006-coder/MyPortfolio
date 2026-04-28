import { personalInfo } from '../../data/projects'

export default function HeroSection() {
  return (
    <section className="section" id="hero">
      <div className="at-hero-container">
        
        {/* Massive Edge-Bound Text */}
        <div className="at-massive-text-block reveal">
          <div className="at-massive-line outline">MYTHIC</div>
          <div className="at-massive-line filled">DIGITAL</div>
          <div className="at-massive-line outline">ENGINE</div>
        </div>

        {/* Small Edge-Bound Floating Info */}
        <div className="at-floating-info reveal" style={{ transitionDelay: '0.4s' }}>
          <p className="at-mono-para">
            ESTABLISHED 2026
          </p>
          <p className="at-mono-para">
            WE BLEND LOGIC, ART & TECHNOLOGY AS A
            PASSIONATE CREATIVE DEVELOPER
          </p>
          <p className="at-mono-para">
            OUR INDUSTRY-LEADING WEB TOOLSET
            CONSISTENTLY DELIVERS JAW-DROPPING
            WORK THROUGH QUALITY & PERFORMANCE
          </p>
        </div>
        
      </div>
    </section>
  )
}
