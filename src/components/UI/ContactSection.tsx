import { useState, useEffect, useRef } from 'react'
import { personalInfo } from '../../data/projects'

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function ContactSection() {
  const [hintText, setHintText] = useState('CLICK TO COPY')
  const [hintCopied, setHintCopied] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email).then(() => {
      setHintText('COPIED TO CLIPBOARD ✓')
      setHintCopied(true)
      setTimeout(() => {
        setHintText('CLICK TO COPY')
        setHintCopied(false)
      }, 2500)
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal')
            reveals.forEach((el, i) => {
              setTimeout(() => el.classList.add('visible'), i * 150)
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
    <section className="contact-section section" id="contact" ref={sectionRef}>
      <div className="section-marker pink reveal">06 / Contact</div>

      <h2
        className="section-title contact-title glitch reveal"
        data-text="LET'S BUILD SOMETHING."
      >
        LET'S BUILD SOMETHING.
      </h2>

      <p className="contact-subtitle reveal">
        Open to collaborations, internships, and interesting conversations about creative technology.
      </p>

      <div className="contact-email-block reveal">
        <button className="contact-email-text" onClick={handleCopy}>
          {personalInfo.email}
        </button>
        <div className={`contact-email-hint ${hintCopied ? 'copied' : ''}`}>
          {hintText}
        </div>
      </div>

      <div className="contact-links reveal">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link-btn github"
        >
          → GitHub <ArrowIcon />
        </a>
        <a
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link-btn linkedin"
        >
          → LinkedIn <ArrowIcon />
        </a>
      </div>
    </section>
  )
}
