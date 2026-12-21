import { useState } from 'react'

// Links verified from Tisha's uploaded resume.
const LINKS = {
  github: 'https://github.com/tishapatel',
  linkedin: 'https://www.linkedin.com/in/tisha-patel-8b87273b7/',
  email: 'tishapatel188@gmail.com',
  resume: '/resume.pdf',
}

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>

function CodeWindow() {
  return <div className="code-wrap" aria-label="Decorative code illustration">
    <div className="code-window">
      <div className="window-top"><span className="window-dots"><i /><i /><i /></span><span>portfolio.jsx</span><span className="code-icon">&lt;/&gt;</span></div>
      <div className="code-content" aria-hidden="true">
        <div><span>1</span><code><b>const</b> Tisha = {'{'}</code></div>
        <div><span>2</span><code> &nbsp; role: <em>"Frontend Developer"</em>,</code></div>
        <div><span>3</span><code> &nbsp; interests: [<em>"UI/UX"</em>, <em>"Design"</em>, <em>"Dev"</em>],</code></div>
        <div><span>4</span><code> &nbsp; goal: <em>"Build meaningful digital experiences"</em></code></div>
        <div><span>5</span><code>{'};'}</code></div>
      </div>
    </div>
  </div>
}

function LanguagePreview() {
  return <div className="language-scene" aria-label="Conceptual design preview of Romance Language Identification project">
    <div className="mini-laptop">
      <div className="mini-screen">
        <div className="mini-title">Romance Language Identification</div>
        <div className="mini-panels">
          <div className="mini-entry"><div>Enter text to identify the language</div><div className="mini-fake-button">Predict Language</div></div>
          <div className="mini-result"><strong>Prediction</strong><span>French</span><small>French <b>91%</b></small><div className="mini-progress"><i /></div><small>Spanish <b>6%</b></small><small>Italian <b>2%</b></small></div>
        </div>
      </div><div className="mini-base" />
    </div>
    <span className="concept-note">Design illustration · not a live demo</span>
  </div>
}

function ChatPreview() {
  return <div className="planned-scene" aria-label="Illustration of the Web Chat Server university project">
    <div className="mock-browser"><div className="mock-dots">● ● ● <span className="chat-label">Web Chat</span></div><div className="chat-messages"><div className="chat-bubble">Welcome to the chat!</div><div className="chat-bubble mine">Hello!</div><div className="chat-bubble">Room: General</div></div></div>
    <span className="concept-note">Illustration · not a real screenshot</span>
  </div>
}

const skillGroups = [
  { title: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML & CSS', 'SQL'] },
  { title: 'Tools & Technologies', items: ['Git', 'WebSockets', 'Raspberry Pi'] },
  { title: 'What I Work With', items: ['Responsive Design', 'APIs', 'Software Testing', 'OOP', 'Data Structures', 'UI/UX Principles'] }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return <div className="site-shell" id="top">
    <header className="header container">
      <a className="wordmark" href="#top" onClick={closeMenu}>Tisha Patel</a>
      <button className="mobile-menu-button" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? '✕' : '☰'}</button>
      <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a><a href="#work" onClick={closeMenu}>Work</a><a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
    </header>

    <main>
      <section className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> COMPUTER SCIENCE · DESIGN · DEVELOPMENT</div>
          <h1 id="hero-title">Hi, I’m <span className="underlined">Tisha.</span></h1>
          <h2>Frontend Development <span>&amp;</span> UI/UX Design</h2>
          <p>I’m a fourth-year Computer Science student at Ontario Tech University with experience building software applications and working on technical projects. My interests are in frontend development, software engineering, and UI/UX design. I focus on writing functional code, understanding how systems work, and creating clear, accessible user experiences.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore My Work <Arrow /></a><a className="button secondary" href={LINKS.resume} target="_blank" rel="noreferrer">My Resume <Arrow diagonal /></a></div>
        </div>
        <CodeWindow />
      </section>

      <section id="work" className="projects container" aria-labelledby="projects-title">
        <div className="section-bar"><span id="projects-title">FEATURED PROJECTS</span><span className="bar-line" /></div>
        <div className="projects-grid">
          <a className="project-card project-card-link" href="#language-details" aria-label="Read about the Romance Language Identification project">
            <LanguagePreview />
            <div className="project-info"><span className="project-kicker">UNIVERSITY PROJECT</span><h3>Romance Language Identification</h3><p>A machine learning project that classifies Romance language text, including work on data integrity checks and model-selection testing.</p><div className="chips"><span>Python</span><span>Machine Learning</span><span>Testing</span></div><span className="project-link" aria-hidden="true"><Arrow diagonal /></span></div>
          </a>
          <a className="project-card project-card-link" href="#chat-details" aria-label="Read about the Web Chat Server project">
            <ChatPreview />
            <div className="project-info"><span className="project-kicker">UNIVERSITY PROJECT</span><h3>Web Chat Server</h3><p>Built a Java-based real-time chat application using WebSockets with multiple chat rooms, session handling, and dynamic room switching.</p><div className="chips"><span>Java</span><span>WebSockets</span><span>HTML / CSS</span><span>JavaScript</span></div><span className="project-link" aria-hidden="true"><Arrow diagonal /></span></div>
          </a>
        </div>
        <div className="project-details" aria-label="Project descriptions">
          <article id="language-details" className="case-study">
            <span className="project-kicker">PROJECT DETAILS</span>
            <h3>Romance Language Identification</h3>
            <p>In this team-based machine learning project, we worked on identifying Romance languages from text. My contributions included automated data integrity tests covering dataset IDs, language distributions, data splits, and prediction files, as well as testing aspects of model-selection consistency.</p>
            <p className="case-study-note">Project code is not publicly linked here. Only repositories approved for sharing will be added.</p>
            <a className="text-link" href="#work">Back to featured projects ↑</a>
          </article>
          <article id="chat-details" className="case-study">
            <span className="project-kicker">PROJECT DETAILS</span>
            <h3>Web Chat Server</h3>
            <p>Built a Java web chat application using WebSockets, HTML, CSS, and JavaScript. The project supported real-time messaging in multiple chat rooms, session management, and switching between rooms while keeping messages routed to the correct users.</p>
            <p className="case-study-note">A live demo or source repository can be linked here when available and appropriate to share.</p>
            <a className="text-link" href="#work">Back to featured projects ↑</a>
          </article>
        </div>
      </section>

      <section className="details container" aria-label="About and skills">
        <div className="about" id="about"><span className="small-kicker">GET TO KNOW ME</span><h2>About Me</h2><p>Hi! I’m Tisha Patel, a fourth-year Computer Science student at Ontario Tech University, graduating in April 2027. I’m interested in frontend development, software development, and UI/UX design. I love learning new things and finding ways to combine creativity with technology.</p><p>I’ve worked on university programming projects and participated in a Riipen Level UP cohort. I’m excited to keep building my skills and creating work I can be proud of.</p><a className="text-link" href="#contact">Let's connect <Arrow /></a></div>
        <div className="skills"><h2>Technical Skills</h2><div className="skill-groups">{skillGroups.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span className="skill-tag" key={item}>{item}</span>)}</div></div>)}</div></div>
      </section>

      <section className="contact-section" id="contact"><div className="container contact-inner"><span className="small-kicker">SAY HELLO</span><h2>Let's <em>connect.</em></h2><p>I'm looking forward to learning, collaborating, and exploring opportunities in tech.</p><div className="contact-links"><a href={`mailto:${LINKS.email}`}>Email Me <Arrow diagonal /></a><a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div><small>Find me on GitHub or LinkedIn, or send me an email.</small></div></section>
    </main>
    <footer className="container footer"><span>© {new Date().getFullYear()} Tisha Patel</span><a href="#top">Back to top ↑</a></footer>
  </div>
}

export default App
