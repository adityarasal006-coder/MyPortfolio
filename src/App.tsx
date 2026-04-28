import { useState } from 'react'
import Scene from './components/Scene/Scene'
import Loader from './components/Loader/Loader'
import Cursor from './components/Cursor/Cursor'
import { useScrollProgress, lenis } from './hooks/useScrollProgress'
import { personalInfo, achievements, certifications } from './data/projects'

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false)
  const scrollProgress = useScrollProgress()

  // 7 highly specific thresholds mapping directly to the 1000vh Spline physics
  const showHero = scrollProgress < 0.10
  const showAbout = scrollProgress >= 0.10 && scrollProgress < 0.25
  const showArsenal = scrollProgress >= 0.25 && scrollProgress < 0.40
  const showAchievements = scrollProgress >= 0.40 && scrollProgress < 0.55
  const showCertifications = scrollProgress >= 0.55 && scrollProgress < 0.70
  const showWork = scrollProgress >= 0.70 && scrollProgress < 0.85
  const showContact = scrollProgress >= 0.85

  return (
    <>
      <Cursor />
      {!isLoaded && <Loader onComplete={() => setIsLoaded(true)} />}

      {isLoaded && (
        <>
          <Scene scrollProgress={scrollProgress} />
          
          {/* F1 / GAMING TELEMETRY HUD NAVIGATION */}
          <div className="telemetry-hud">
             <div className="hud-line"></div>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(0, { duration: 1.5 })}><span>01</span> HERO_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 1.5, { duration: 1.5 })}><span>02</span> PROFILE_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 3.0, { duration: 1.5 })}><span>03</span> ARSENAL_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 4.5, { duration: 1.5 })}><span>04</span> RECORDS_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 6.0, { duration: 1.5 })}><span>05</span> CERTS_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 7.5, { duration: 1.5 })}><span>06</span> WORK_</button>
             <button className="hud-btn" onClick={() => lenis?.scrollTo(window.innerHeight * 9.0, { duration: 1.5 })}><span>07</span> NETWORK_</button>
             <div className="hud-ticker">SYS.ON // RPM: 18000 // PWR: MAX</div>
          </div>

          <div className="scroll-proxy">
            <div className="ui-layer">
            
              {/* SECTION 1: HERO */}
              <div className={"html-overlay " + (showHero ? 'active' : '')} style={{ marginTop: '10vh' }}>
                 <span className="label-mono">COMPUTER SCIENCE STUDENT · BUILDER · CREATOR</span>
                 <div className="glitch" data-text="ADITYA" style={{ color: 'var(--text-primary)' }}>ADITYA</div>
                 <div className="glitch" data-text="RASAL.">RASAL.</div>
                 <p className="body-text" style={{ marginTop: '24px' }}>Blending logic with creativity — building digital experiences.</p>
                 
                 <div style={{ marginTop: '40px' }}>
                     <button className="btn-primary">VIEW WORK &rarr;</button>
                     <button className="btn-secondary">GET IN TOUCH</button>
                 </div>
                 
                 <div className="label-mono" style={{ position: 'absolute', bottom: '40px' }}>
                     18.5° N · 73.8° E · PUNE, INDIA
                 </div>
              </div>

              {/* SECTION 2: ABOUT / WORKFLOW */}
              <div className={"html-overlay f1-panel " + (showAbout ? 'active' : '')} style={{ marginTop: '5vh', maxWidth: '800px', maxHeight: '80vh', overflowY: 'auto', left: '10%' }}>
                 <div className="panel-edge"></div>
                 <span className="section-num" style={{ color: 'var(--f1-red)' }}>02 / ABOUT PROFILE</span>
                 <h2 className="section-title" style={{ fontSize: '48px', color: 'var(--text-primary)' }}>ADITYA VINOD RASAL</h2>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                   {/* Description */}
                   <div className="data-block">
                     <div className="data-label">DESCRIPTION_</div>
                     <p className="body-text">
                       Passionate Computer Science student blending logic with creativity, building digital experiences while exploring the depth of technology and imagination. A learner who believes in consistent growth and meaningful creation.
                     </p>
                   </div>
                   
                   {/* Tech Stack */}
                   <div className="data-block">
                     <div className="data-label" style={{ color: 'var(--neon-blue)' }}>TECH STACK & SKILLS_</div>
                     <div className="pill-grid">
                        <span className="pill-item">HTML</span>
                        <span className="pill-item">CSS</span>
                        <span className="pill-item">C</span>
                        <span className="pill-item">C++</span>
                        <span className="pill-item">JAVA</span>
                        <span className="pill-item">BLENDER</span>
                        <span className="pill-item">UNREAL ENGINE</span>
                     </div>
                   </div>

                   {/* Specialization & Working Style */}
                   <div className="data-block focus-block">
                     <div className="data-label" style={{ color: 'var(--f1-red)' }}>WORKFLOW ENVIRONMENT & SPECIALIZATION_</div>
                     <p className="body-text">
                       Focused on development and creative building with a disciplined and immersive workflow. Performs best in a calm, distraction-free environment with soft music in the background. Prefers working in natural sunlight with proper lighting, a comfortable AC setting, and uninterrupted internet connectivity. A dedicated workspace with charging ports is essential, often accompanied by a cup of espresso, americano, or cold brew—fueling long, focused sessions of productivity.
                     </p>
                   </div>

                   {/* Hobbies */}
                   <div className="data-block">
                     <div className="data-label">HOBBIES_</div>
                     <p className="body-text">
                       Writing poems in Hindi and Marathi, playing guitar, reading books, exploring creativity through art and expression.
                     </p>
                   </div>
                 </div>
              </div>

              {/* SECTION 3: ARSENAL */}
              <div className={"html-overlay " + (showArsenal ? 'active' : '')} style={{ top: '50%', transform: 'translateY(-50%)', maxWidth: '100vw', padding: '0', border: 'none', background: 'transparent' }}>
                 <div style={{ padding: '0 40px' }}>
                     <span className="section-num">03 / ARSENAL</span>
                     <h2 className="section-title">TOOLS OF THE TRADE</h2>
                 </div>
                 <div className="marquee-container">
                    <div className="marquee-content">
                        <span>HTML</span> <span>CSS</span> <span>C</span> <span>C++</span> <span>JAVA</span> <span>BLENDER</span> <span>UNREAL ENGINE</span>
                        <span>HTML</span> <span>CSS</span> <span>C</span> <span>C++</span> <span>JAVA</span> <span>BLENDER</span> <span>UNREAL ENGINE</span>
                    </div>
                 </div>
              </div>

              {/* SECTION 4: ACHIEVEMENTS (NEW) */}
              <div className={"html-overlay f1-panel " + (showAchievements ? 'active' : '')} style={{ top: '10vh', right: '10%', left: 'auto', maxWidth: '700px', maxHeight: '80vh', overflowY: 'auto', borderRight: 'none', borderLeft: '4px solid var(--f1-red)', paddingLeft: '60px', paddingRight: '40px', clipPath: 'polygon(30px 0, 100% 0, 100% 100%, 0 100%, 0 30px)' }}>
                 <div className="panel-edge" style={{ left: 0, right: 'auto' }}></div>
                 <span className="section-num" style={{ color: 'var(--neon-pink)', textAlign: 'right' }}>04 / BATTLE RECORDS</span>
                 <h2 className="section-title" style={{ fontSize: '48px', color: 'var(--text-primary)', textAlign: 'right' }}>ACHIEVEMENTS</h2>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
                    {achievements.map((ach) => (
                      <div key={ach.id} className="data-block" style={{ borderLeft: 'none', borderRight: `2px solid var(--neon-pink)`, paddingLeft: 0, paddingRight: '24px', textAlign: 'right', background: 'rgba(255,68,170,0.05)' }}>
                        <div style={{ fontSize: '24px' }}>{ach.icon}</div>
                        <div className="data-label" style={{ color: 'var(--neon-pink)', marginTop: '8px' }}>[{ach.type.toUpperCase()}] {ach.title}</div>
                        <p className="body-text" style={{ fontSize: '14px' }}>{ach.description}</p>
                      </div>
                    ))}
                 </div>
              </div>

              {/* SECTION 5: CERTIFICATIONS (NEW) */}
              <div className={"html-overlay " + (showCertifications ? 'active' : '')} style={{ top: '15vh', left: '10%', maxWidth: '600px', background: 'var(--color-bg-deep)' }}>
                 <span className="section-num" style={{ color: 'var(--neon-amber)' }}>05 / VERIFIED PROTOCOLS</span>
                 <h2 className="section-title" style={{ fontSize: '40px', color: 'var(--text-primary)' }}>CERTIFICATIONS</h2>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '32px' }}>
                    {certifications.map((cert) => (
                      <div key={cert.id} style={{ display: 'flex', gap: '16px', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '16px' }}>
                        <div style={{ fontSize: '32px' }}>{cert.icon}</div>
                        <div>
                           <div className="label-mono" style={{ color: 'var(--neon-amber)' }}>{cert.issuer} // {cert.date}</div>
                           <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', letterSpacing: '0.05em' }}>{cert.title}</div>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>

              {/* SECTION 6: WORK (Empty HTML layer, relies on massive 3D Screens underneath) */}
              <div className={"html-overlay " + (showWork ? 'active' : '')} style={{ bottom: '40px', right: '40px', left: 'auto', top: 'auto', background: 'transparent', border: 'none', textAlign: 'right' }}>
                  <span className="section-num" style={{ color: 'var(--neon-pink)' }}>06 / WORK</span>
                  <p className="label-mono">HOVER FLOATING CANVASES IN 3D SPACE TO REVIEW DATA</p>
              </div>

              {/* SECTION 7: POETRY INTERLUDE + NETWORK */}
              <div className={"html-overlay " + (showContact ? 'active' : '')} style={{ marginTop: '8vh', maxWidth: '750px' }}>
                 <span className="section-num">07 / NETWORK</span>
                 
                 <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>
                   <div style={{ flex: 1 }}>
                     <div className="glitch" data-text="CONNECT." style={{ fontSize: 'clamp(40px, 6vw, 64px)' }}>CONNECT.</div>
                     
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '32px' }}>
                       <div>
                         <span className="label-mono">EMAIL_</span><br/>
                         <a href="mailto:adityarasal006@gmail.com" style={{ color: 'var(--neon-green)', fontSize: '20px', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>adityarasal006@gmail.com</a>
                       </div>
                       
                       <div>
                         <span className="label-mono">GITHUB (MAIN)_</span><br/>
                         <a href="https://github.com/adityarasal006-coder" target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', fontSize: '20px', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>github.com/adityarasal006-coder</a>
                       </div>

                       <div>
                         <span className="label-mono">GITHUB (LIVE PROJECTS)_</span><br/>
                         <a href="https://github.com/adityarasal006-coder" target="_blank" rel="noreferrer" style={{ color: 'var(--neon-blue)', fontSize: '20px', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>github.com/adityarasal006-coder</a>
                       </div>
                       
                       <div>
                         <span className="label-mono">LINKEDIN_</span><br/>
                         <a href="https://www.linkedin.com/in/aditya-rasal-942b5535a/" target="_blank" rel="noreferrer" style={{ color: 'var(--neon-pink)', fontSize: '20px', textDecoration: 'none', fontFamily: 'var(--font-display)', letterSpacing: '0.05em' }}>linkedin.com/in/aditya-rasal-942b5535a/</a>
                       </div>
                     </div>
                   </div>

                   {/* Visual Image requested by User */}
                   <div style={{ flex: 1, border: '1px solid var(--neon-green)', padding: '8px', background: 'rgba(0,255,136,0.05)' }}>
                     <img 
                       src="/@fs/C:/Users/ASUS/.gemini/antigravity/brain/3eb26e21-865d-4608-9fee-161fb215a6be/ghost_of_tsushima_3d_render_1777347808312.png" 
                       alt="3D Project Visualization" 
                       style={{ width: '100%', display: 'block', filter: 'contrast(1.2) grayscale(0.2)' }}
                       onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop'; }}
                     />
                     <div className="label-mono" style={{ textAlign: 'center', marginTop: '12px', color: 'var(--neon-green)' }}>[ DATA ARCHIVE ]</div>
                   </div>
                 </div>
              </div>

            </div>
          </div>
        </>
      )}
    </>
  )
}
