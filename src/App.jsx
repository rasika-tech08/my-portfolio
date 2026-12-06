
import { useState, useEffect } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom'

import './App.css'
import About from './About'
import Skills from './Skills'
import Projects from './Projects'
import Contact from './Contact'

function App() {
  const [darkMode, setDarkMode] = useState(true)
  const [showTop, setShowTop] = useState(false)

  const skills = [
    'HTML', 'CSS', 'JavaScript', 'React',
    'Java', 'Python', 'SQL', 'Git & GitHub',
    'Responsive Web Design', 'UI Development'
  ]

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 350)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <BrowserRouter>
      <div className={`portfolio ${darkMode ? 'dark' : 'light'}`}>

        <nav className="navbar">
          <Link to="/" className="brand">RASIKA<span>.</span></Link>

          <div className="nav-links">
            <a href="/#home">Home</a>
            <a href="/#about">About</a>
            <a href="/#skills">Skills</a>
            <a href="/#projects">Projects</a>
            <a href="/#contact">Contact</a>
          </div>

          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀ Light' : '☾ Dark'}
          </button>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              <>
                <section className="home" id="home">
                  <div className="home-content">
                    <div className="hero-tag">
                      <span className="status-dot"></span>
                      AVAILABLE FOR LEARNING & COLLABORATION
                    </div>

                    <p className="intro">HELLO, I'M</p>
                    <h1>Rasika <span>S.</span></h1>
                    <h2>ECE Student <span>|</span> Aspiring Developer</h2>

                    <p className="hero-description">
                      Exploring technology, developing creative solutions
                      and building meaningful digital experiences through
                      web development, programming and AI.
                    </p>

                    <div className="hero-buttons">
                      <a href="#projects" className="btn primary-btn">
                        Explore Projects ↗
                      </a>
                      <a href="/resume.pdf" className="btn secondary-btn" download>
                        Download Resume ↓
                      </a>
                    </div>

                    <div className="social-links">
                      <a href="https://github.com/rasika-tech08"
                        target="_blank" rel="noreferrer">GitHub ↗</a>
                      <a href="https://www.linkedin.com/in/rasika-s-9085a541a/"
                        target="_blank" rel="noreferrer">LinkedIn ↗</a>
                      <a href="mailto:rasikashanmugam2@gmail.com">
                        Email ↗
                      </a>
                    </div>
                  </div>

                  <div className="hero-visual">
                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>
                    <div className="profile-frame">
                      <img
                        src="/profile.jpeg"
                        alt="Rasika S"
                        className="profile-photo"
                      />
                    </div>
                    <div className="floating-label label-one">React</div>
                    <div className="floating-label label-two">ECE × Tech</div>
                    <div className="floating-label label-three">AI Explorer</div>
                  </div>
                </section>

                <div className="tech-strip">
                  <span>BUILD</span>
                  <span>◆</span>
                  <span>CREATE</span>
                  <span>◆</span>
                  <span>INNOVATE</span>
                  <span>◆</span>
                  <span>LEARN</span>
                </div>

                <About />
                <Skills skills={skills} />
                <Projects />
                <Contact />
              </>
            }
          />

          <Route
            path="/projects"
            element={<Projects />}
          />

          <Route
            path="*"
            element={
              <section className="not-found">
                <h1>404</h1>
                <p>Page not found</p>
                <Link to="/" className="btn primary-btn">Back Home</Link>
              </section>
            }
          />
        </Routes>

        <footer className="footer">
          <p>Designed & Built by <span>Rasika S.</span></p>
          <p>© {new Date().getFullYear()} All Rights Reserved.</p>
        </footer>

        {showTop && (
          <button
            className="top-button"
            onClick={() => window.scrollTo({
              top: 0,
              behavior: 'smooth'
            })}
            aria-label="Back to top"
          >
            ↑
          </button>
        )}
      </div>
    </BrowserRouter>
  )
}

export default App
