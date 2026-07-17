import { useEffect } from 'react';
import './App.css';

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <span className="nav-logo">UM</span>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">Unnati Mishra</h1>
          <h2 className="hero-title">Computer Science & Engineering Student</h2>
          <h3 className="hero-subtitle">Specializing in AI/ML & Full-Stack Development</h3>
          <p className="hero-bio">
            I build intelligent, scalable web applications and deep learning pipelines. Currently focusing on transforming complex data into seamless user experiences.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToProjects}>
              View My Work
            </button>
            <a className="btn btn-secondary" href="#" download>
              Download Resume
            </a>
          </div>
          <div className="hero-socials">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="mailto:unnatim2312308@gmail.com" aria-label="Email">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            </a>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p>
              I am a passionate developer currently pursuing my B.Tech at the Pranveer Singh Institute of Technology, Kanpur (Batch of 2027). My academic journey is fueled by a fascination with how Artificial Intelligence can be integrated into everyday software solutions. Whether it's processing multimodal datasets or optimizing backend REST APIs, I thrive on writing clean, efficient code and solving architectural challenges across the full software development lifecycle.
            </p>
          </div>
        </div>
      </section>

      <section className="skills" id="skills">
        <div className="section-container">
          <h2 className="section-title">Technical Toolbox</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Languages</h3>
              <div className="skill-tags">
                <span>C++</span>
                <span>Python</span>
                <span>JavaScript</span>
                <span>SQL</span>
              </div>
            </div>
            <div className="skill-card">
              <h3>Frameworks & Libraries</h3>
              <div className="skill-tags">
                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>Flask</span>
              </div>
            </div>
            <div className="skill-card">
              <h3>Databases & Cloud</h3>
              <div className="skill-tags">
                <span>MongoDB</span>
                <span>MongoDB Atlas</span>
                <span>Relational Databases</span>
              </div>
            </div>
            <div className="skill-card">
              <h3>Tools & Frameworks</h3>
              <div className="skill-tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
                <span>RESTful APIs</span>
              </div>
            </div>
            <div className="skill-card">
              <h3>Core Competencies</h3>
              <div className="skill-tags">
                <span>Data Structures & Algorithms</span>
                <span>Object-Oriented Programming</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="section-container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-header">
                <span className="project-badge">AI + Web</span>
                <h3 className="project-title">🎙️ Multimodal Depression Severity Estimation</h3>
              </div>
              <div className="project-stack">
                <span>Python</span>
                <span>Flask</span>
                <span>MFCCs</span>
                <span>BERT Embeddings</span>
                <span>Deep Learning</span>
              </div>
              <ul className="project-points">
                <li>Designing and implementing a multimodal deep learning pipeline combining speech and text data for real-time analysis.</li>
                <li>Extracting audio features using Mel-frequency cepstral coefficients (MFCCs) and processing text via BERT layers to optimize accuracy.</li>
                <li>Building a robust Flask API to enable seamless backend-to-frontend integration.</li>
              </ul>
            </div>

            <div className="project-card">
              <div className="project-header">
                <span className="project-badge">Full-Stack</span>
                <h3 className="project-title">♻️ Surplus Food Redistribution Platform</h3>
              </div>
              <div className="project-stack">
                <span>MongoDB</span>
                <span>Express.js</span>
                <span>React.js</span>
                <span>Node.js</span>
              </div>
              <ul className="project-points">
                <li>Engineered a full-stack MERN web application connecting businesses with NGOs to optimize resource distribution.</li>
                <li>Implemented secure user authentication and dynamic CRUD mechanics for food listing tracking.</li>
                <li>Designed an intuitive, responsive React interface to optimize the donor experience.</li>
              </ul>
            </div>

            <div className="project-card">
              <div className="project-header">
                <span className="project-badge">Full-Stack</span>
                <h3 className="project-title">🏥 Healthcare Appointment Management System</h3>
              </div>
              <div className="project-stack">
                <span>React.js</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB Atlas</span>
              </div>
              <ul className="project-points">
                <li>Developed a multi-tier web scheduling platform facilitating seamless interactions between patients and medical professionals.</li>
                <li>Engineered RESTful APIs to reliably handle doctor availability data and appointment bookings.</li>
                <li>Conducted rigorous testing and debugging across environments to minimize API latency.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="achievements" id="achievements">
        <div className="section-container">
          <h2 className="section-title">Achievements & Certifications</h2>
          <div className="achievements-content">
            <ul className="achievements-list">
              <li>
                <strong>Hackathon Innovator:</strong> Developed and pitched a functional web prototype at the Microsoft Reskill-supported Open Innovation Hackathon.
              </li>
              <li>
                <strong>Continuous Learning:</strong> Certified in Web Development (Internshala) and specialized Python pathways via Infosys Springboard.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-container">
          <p className="footer-tagline">Let's build something intelligent together.</p>
          <a href="mailto:unnatim2312308@gmail.com" className="footer-email">unnatim2312308@gmail.com</a>
          <p className="footer-copy">Made with 💻 using React.js. © 2026 Unnati Mishra.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
