import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Globe2,
  Mail,
  Menu,
  Moon,
  Network,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import './styles.css';

const profile = {
  name: 'Navoda',
  role: 'Computer Engineering Undergraduate',
  email: 'thiliniperera2004@gmail.com',
  github: 'https://github.com/navodap',
  linkedin: 'https://www.linkedin.com/in/navoda2004',
  resume: '/cv.pdf',
};

const rotatingRoles = [
  'Full-Stack Developer',
  'AI & Machine Learning Enthusiast',
  'Database Systems Builder',
  'Embedded Systems Explorer',
];

const projects = [
  {
    number: '01',
    title: 'GoTravel',
    subtitle: 'Travel Planner wchich connects service providers with Travelers',
    summary:
      'A full-stack tourism platform made as the 2yp with a group that connects travelers, local service providers , and administrators through one responsive digital experience .',
    impact:
      'Designed a complete workflow covering Service discovery, bookings, partner operations,trip planning, authentication, and administration.',
    stack: ['HTML', 'CSS', 'Js', 'Supabase'],
    icon: Globe2,
    gradient: 'project-gradient-one',
    highlights: ['Tourist booking journey', 'Partner dashboard', 'Trip planner', 'Admin approvals'],
    github: 'https://github.com/hsg-official/GoTravel',
    demo: '#',
    image: "/images/tourismhub.jpeg",
  },
  {
    number: '02',
    title: 'Forensic Medical DBMS',
    subtitle: 'Secure Case & Report Management',
    summary:
      'A role-based information system for managing clinical cases, autopsy cases, patient records, medical reports, and audit-sensitive workflows.',
    impact:
      'Translated real-world forensic medical requirements into structured forms, database entities, security goals, and controlled user workflows.',
    stack: ['HTML', 'CSS', 'Supabase', 'Js', 'Database Design'],
    icon: ShieldCheck,
    gradient: 'project-gradient-two',
    highlights: ['Clinical & autopsy cases', 'Role-based access', 'Medical reports', 'Audit awareness'],
    github: 'https://github.com/navodap/MedLogs',
    demo: '#',
  },
  
    
  {
    number: '03',
    title: '8-Bit Processor',
    subtitle: 'Custom CPU Architecture in Verilog',
    summary:
      'A custom 8-bit processor featuring an ALU, register file, control logic, instruction memory, data memory, branching, and load/store operations.',
    impact:
      'Implemented and verified processor behaviour using simulation waveforms and instruction-level tests.',
    stack: ['Verilog', 'CPU Design', 'Digital Logic', 'Icarus Verilog'],
    icon: Cpu,
    gradient: 'project-gradient-four',
    highlights: ['Custom instruction set', 'ALU & registers', 'Memory operations', 'Waveform verification'],
    
  },
];

const skillGroups = [
  {
    title: 'Frontend Engineering',
    icon: Code2,
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive UI', 'Component Design'],
  },
  {
    title: 'Backend & Databases',
    icon: Database,
    items: ['Node.js', 'Express', 'MySQL', 'REST APIs', 'Database Modelling', 'Supabase'],
  },
  {
    title: 'AI & Computing',
    icon: BrainCircuit,
    items: ['Python', 'Machine Learning', 'Neural Networks', 'Data Analysis', 'Grid Search'],
  },
  {
    title: 'Hardware & Tools',
    icon: Cpu,
    items: ['Verilog', 'Embedded Concepts', 'Git', 'GitHub', 'Postman', 'Linux Basics'],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 20 });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % rotatingRoles.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  const year = useMemo(() => new Date().getFullYear(), []);

  const handleMouseMove = (event) => {
    setSpotlight({
      x: (event.clientX / window.innerWidth) * 100,
      y: (event.clientY / window.innerHeight) * 100,
    });
  };

  const closeMenu = () => setMenuOpen(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="app-shell" onMouseMove={handleMouseMove}>
      <div
        className="mouse-light"
        style={{ left: `${spotlight.x}%`, top: `${spotlight.y}%` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span>Navoda.dev</span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['home', 'about', 'projects', 'skills', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} onClick={closeMenu}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button"
            onClick={() => setDarkMode((current) => !current)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className="menu-button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={16} /> Building meaningful technology</div>
            <h1>
              I turn ideas into
              <span className="gradient-text"> intelligent digital systems.</span>
            </h1>
            <p className="hero-description">
              I’m <strong>{profile.name}</strong>, a Computer Engineering undergraduate focused on full-stack applications,
              database systems, artificial intelligence, and embedded technologies.
            </p>
            <div className="role-switcher" aria-live="polite">
              <span className="role-label">Currently:</span>
              <span className="role-text" key={roleIndex}>{rotatingRoles[roleIndex]}</span>
            </div>
            <div className="hero-actions">
              <a className="button primary-button" href="#projects">
                Explore projects <ArrowRight size={18} />
              </a>
              <a className="button ghost-button" href={profile.resume}>
                <Download size={18} /> Download CV
              </a>
            </div>
            <div className="social-row">
              <a href={profile.github} aria-label="GitHub"><span className="social-text-icon">GH</span></a>
              <a href={profile.linkedin} aria-label="LinkedIn"><span className="social-text-icon">in</span></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Developer dashboard illustration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="code-window floating-card">
              <div className="window-topbar">
                <span /> <span /> <span />
                <small>portfolio.tsx</small>
              </div>
              <div className="code-lines">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p>&nbsp;&nbsp;name: <span className="code-green">'Navoda'</span>,</p>
                <p>&nbsp;&nbsp;focus: [</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Full Stack'</span>,</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'AI / ML'</span>,</p>
                <p>&nbsp;&nbsp;&nbsp;&nbsp;<span className="code-green">'Embedded'</span></p>
                <p>&nbsp;&nbsp;],</p>
                <p>&nbsp;&nbsp;status: <span className="code-blue">'Building'</span></p>
                <p>{'};'}</p>
              </div>
            </div>
            <div className="mini-stat stat-one">
              <Cpu size={22} />
              <div><strong>4+</strong><span>Engineering areas</span></div>
            </div>
            <div className="mini-stat stat-two">
              <Terminal size={22} />
              <div><strong>Build</strong><span>Learn. Test. Improve.</span></div>
            </div>
          </div>
        </section>

        <section className="metrics section-shell" aria-label="Portfolio highlights">
          <div><strong>04</strong><span>Featured projects</span></div>
          <div><strong>10+</strong><span>Technologies used</span></div>
          <div><strong>Full-stack</strong><span>End-to-end thinking</span></div>
          <div><strong>Engineering</strong><span>Software + hardware</span></div>
        </section>

        <section id="about" className="section-shell content-section about-section">
          <div className="section-heading">
            <span className="section-kicker">About me</span>
            <h2>I don’t only write code. I design complete systems.</h2>
          </div>
          <div className="about-grid">
            <div className="about-card large-card">
              <p>
                I enjoy transforming technical ideas into practical applications. My work combines frontend and backend
                development, database modelling, AI experiments, digital logic, and embedded-system thinking.
              </p>
              <p>
                Through academic and team projects, I have gained experience in requirements analysis, interface design,
                implementation, testing, debugging, Git-based collaboration, technical documentation, and project demonstrations.
              </p>
              <div className="about-points">
                {['Problem-first thinking', 'Clean and responsive interfaces', 'Secure data workflows', 'Continuous learning'].map((item) => (
                  <span key={item}><CheckCircle2 size={17} /> {item}</span>
                ))}
              </div>
            </div>
            <div className="terminal-card">
              <div className="terminal-header">
                <div className="terminal-dots"><span /><span /><span /></div>
                <small>navoda@portfolio:~</small>
              </div>
              <div className="terminal-body">
                <p><span>$</span> whoami</p>
                <p className="terminal-output">Computer Engineering Undergraduate</p>
                <p><span>$</span> interests</p>
                <p className="terminal-output">Full Stack · AI/ML · Databases · Embedded</p>
                <p><span>$</span> current_status</p>
                <p className="terminal-output typing-line">Building useful technology...</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-shell content-section projects-section">
          <div className="section-heading split-heading">
            <div>
              <span className="section-kicker">Selected work</span>
              <h2>Projects that show how I think and build.</h2>
            </div>
            <p>Each project combines technical implementation with system design, user needs, and real-world workflows.</p>
          </div>

          <div className="project-list">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.title}>
                  <div className={`project-preview ${project.gradient}`}>
                    <div className="project-number">{project.number}</div>
                    <div className="project-icon"><Icon size={36} /></div>
                    <div className="browser-frame">
                      <div className="browser-bar"><span /><span /><span /></div>
                      <div className="browser-content">
                        <div className="browser-sidebar" />
                        <div className="browser-main">
                          <div className="ui-line wide" />
                          <div className="ui-line" />
                          <div className="ui-grid"><span /><span /><span /></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="project-content">
                    <span className="project-subtitle">{project.subtitle}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <p className="project-impact">{project.impact}</p>
                    <div className="highlight-grid">
                      {project.highlights.map((item) => <span key={item}><ChevronRight size={15} />{item}</span>)}
                    </div>
                    <div className="tag-row">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-links">
                      <a href={project.github}><GitBranch size={18} /> Source code</a>
                      <a href={project.demo}><ExternalLink size={18} /> Live demo</a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="skills" className="section-shell content-section skills-section">
          <div className="section-heading">
            <span className="section-kicker">Technical toolkit</span>
            <h2>Technologies I use to move from idea to implementation.</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-icon"><Icon size={24} /></div>
                  <h3>{group.title}</h3>
                  <div className="skill-pills">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {['REACT', 'NODE.JS', 'MYSQL', 'PYTHON', 'VERILOG', 'GIT', 'AI/ML', 'REST APIs', 'EMBEDDED', 'REACT', 'NODE.JS', 'MYSQL', 'PYTHON', 'VERILOG'].map((item, index) => (
                <span key={`${item}-${index}`}>{item}<i>✦</i></span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell content-section beyond-section">
          <div className="beyond-card">
            <span className="section-kicker">Beyond code</span>
            <h2>Strong software starts with clear thinking.</h2>
            <div className="beyond-grid">
              {[
                ['01', 'System Design', 'Structuring complete workflows, roles, features, and data relationships.'],
                ['02', 'Technical Communication', 'Explaining designs, documenting progress, and presenting project decisions clearly.'],
                ['03', 'Team Collaboration', 'Using Git, coordinating feature ownership, and supporting integration across modules.'],
                ['04', 'Testing & Debugging', 'Investigating problems carefully and validating behaviour using practical tests.'],
              ].map(([number, title, text]) => (
                <div key={title}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell content-section contact-section">
          <div className="contact-panel">
            <div className="contact-copy">
              <span className="section-kicker">Let’s connect</span>
              <h2>Have an opportunity, project, or idea worth building?</h2>
              <p>
                I’m interested in internships, collaborative projects, software development, AI, databases, embedded systems,
                and innovative engineering work.
              </p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                <Mail size={20} /> {profile.email}
              </a>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" placeholder="Your name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" placeholder="you@example.com" required />
                </label>
              </div>
              <label>
                Subject
                <input type="text" name="subject" placeholder="Project collaboration" required />
              </label>
              <label>
                Message
                <textarea name="message" rows="5" placeholder="Tell me about your idea..." required />
              </label>
              <button className="button primary-button form-button" type="submit">
                {submitted ? <><CheckCircle2 size={18} /> Message ready</> : <><Send size={18} /> Send message</>}
              </button>
              <small>Connect this form to EmailJS or your preferred backend before deployment.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div>
          <a className="brand" href="#home"><span className="brand-mark">A</span><span>Anushka.dev</span></a>
          <p>Designed and built with React.</p>
        </div>
        <div className="footer-links">
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
        <span>© {2026} Navoda</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
