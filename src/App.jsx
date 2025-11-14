import React, { useState, useEffect } from 'react';

// --- Icon Imports (SVGs as Components) ---
// These are self-contained and don't require any CSS classes.

const Github = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-1.5 6-6.5a5.5 5.5 0 0 0-1.5-4A5.2 5.2 0 0 0 18 2H6a5.2 5.2 0 0 0-1 2.5A5.5 5.5 0 0 0 3.5 8c0 5 3 6.5 6 6.5a4.8 4.8 0 0 0-1 3.5v4"/>
  </svg>
);

const Linkedin = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const Mail = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const Menu = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12"/>
    <line x1="4" x2="20" y1="6" y2="6"/>
    <line x1="4" x2="20" y1="18" y2="18"/>
  </svg>
);

const X = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" x2="6" y1="6" y2="18"/>
    <line x1="6" x2="18" y1="6" y2="18"/>
  </svg>
);


// --- Data from Resume ---

const projectsData = [
  {
    title: "MyHealthPal",
    description: "Dual AI mental health platform with BERT for therapy and Claude Sonnet for diagnosis. Features a voice-enabled interface and geolocation for provider discovery.",
    stack: ["React", "Node.js", "Python", "FastAPI", "BERT", "MongoDB", "OpenRouter API"],
    github: "https://github.com/Saima2288"
  },
  {
    title: "YourCode",
    description: "Full-stack Online Judge with JWT authentication and role-based access. Features a sandboxed code execution engine using Docker.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Docker", "AWS"],
    github: "https://github.com/Saima2288"
  },
  {
    title: "SaiCare",
    description: "Secure MERN-based healthcare portal with JWT authentication, role-based access, and appointment scheduling via scalable RESTful APIs.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/Saima2288"
  }
];

const achievementsData = [
  "Solved over 500+ coding questions on platforms like Leetcode, GFG, TUF",
  "Semifinalist, Adobe India Hackathon (National Level Hackathon)",
  "1st Runner-Up, English Debate Competition under PDW",
  "1st Runner-Up, Hindi Debate Competition under PDW"
];

const skillsData = {
  languages: ["C++", "Python", "Java", "JavaScript", "SQL", "HTML/CSS"],
  web: ["React.js", "Node.js", "Express.js", "FastAPI"],
  cloud: ["MongoDB", "MySQL", "AWS", "Docker"],
  tools: ["Git", "GitHub", "VS Code", "Postman"]
};

// --- Reusable Components ---

const SkillPill = ({ children }) => (
  <span className="skill-pill">
    {children}
  </span>
);

const ProjectCard = ({ title, description, stack, github }) => (
  <div className="project-card">
    <div className="project-content">
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>
      <div className="project-stack">
        {stack.map((tech) => (
          <SkillPill key={tech}>{tech}</SkillPill>
        ))}
      </div>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        View on GitHub <Github className="icon" />
      </a>
    </div>
  </div>
);

const AchievementCard = ({ text }) => (
  <li className="achievement-card">
    <p>{text}</p>
  </li>
);

// --- Page Components ---

const Home = ({ setCurrentPage }) => (
  <div className="home-section">
    <div className="container">
      <h1>
        Hello, I'm <span className="text-purple">Saima Mehndi</span>
      </h1>
      <p className="subtitle">
        Full Stack MERN Developer with a passion for NLP and Fine-Tuning.
      </p>
      <button
        onClick={() => setCurrentPage('projects')}
        className="btn-primary"
      >
        View My Work
      </button>
    </div>
  </div>
);

const About = () => (
  <div className="about-section">
    <div className="container">
      <h2 className="section-title">
        About <span className="text-purple">Me</span>
      </h2>
      <div className="about-grid">
        <div className="about-bio card">
          <h3 className="card-title">Who I Am</h3>
          <p>
            I'm a passionate and results-driven Full Stack Developer, currently pursuing my B.Tech in Electronics and Communication Engineering at MNNIT Allahabad.
          </p>
          <p>
            My core expertise lies in the MERN stack (MongoDB, Express.js, React, Node.js), but I have a strong enthusiasm for the intersection of web development and artificial intelligence.
          </p>
          <p>
            This led me to explore NLP and model fine-tuning, culminating in projects like "MyHealthPal," where I fine-tuned a BERT model for sentiment analysis. I thrive on building complex, scalable, and impactful applications from the ground up.
          </p>
        </div>

        <div className="about-skills card">
          <h3 className="card-title">Core Technical Skills</h3>
          <div className="skills-container">
            <div>
              <h4 className="skill-category-title">Languages</h4>
              <div className="pills-container">
                {skillsData.languages.map(skill => <SkillPill key={skill}>{skill}</SkillPill>)}
              </div>
            </div>
            <div>
              <h4 className="skill-category-title">Web & Frameworks</h4>
              <div className="pills-container">
                {skillsData.web.map(skill => <SkillPill key={skill}>{skill}</SkillPill>)}
              </div>
            </div>
            <div>
              <h4 className="skill-category-title">Cloud, Databases & DevOps</h4>
              <div className="pills-container">
                {skillsData.cloud.map(skill => <SkillPill key={skill}>{skill}</SkillPill>)}
              </div>
            </div>
            <div>
              <h4 className="skill-category-title">Tools</h4>
              <div className="pills-container">
                {skillsData.tools.map(skill => <SkillPill key={skill}>{skill}</SkillPill>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <div className="projects-section">
    <div className="container">
      <h2 className="section-title">
        My <span className="text-purple">Projects</span>
      </h2>
      <div className="project-grid">
        {projectsData.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </div>
  </div>
);

const Achievements = () => (
  <div className="achievements-section">
    <div className="container">
      <h2 className="section-title">
        My <span className="text-purple">Achievements</span>
      </h2>
      <div className="achievements-list-container">
        <ul className="achievements-list">
          {achievementsData.map((text, index) => (
            <AchievementCard key={index} text={text} />
          ))}
        </ul>
      </div>
    </div>
  </div>
);

// --- Layout Components ---

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = ['Home', 'About', 'Projects', 'Achievements'];

  const NavLink = ({ page }) => {
    const isActive = currentPage === page.toLowerCase();
    return (
      <button
        onClick={() => {
          setCurrentPage(page.toLowerCase());
          setIsMenuOpen(false);
        }}
        className={`nav-link ${isActive ? 'active' : ''}`}
      >
        {page}
      </button>
    );
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        
        <div className="nav-logo">
          <button onClick={() => setCurrentPage('home')}>
            Saima<span className="text-purple">.</span>
          </button>
        </div>

        <div className="nav-links-desktop">
          {navItems.map(item => <NavLink key={item} page={item} />)}
        </div>

        <div className="hamburger-menu">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="hamburger-btn"
          >
            {isMenuOpen ? <X width={24} height={24} /> : <Menu width={24} height={24} />}
          </button>
        </div>
      </div>

      <div className={`nav-links-mobile-wrapper ${isMenuOpen ? 'open' : ''}`}>
        <div className="container">
            <div className="nav-links-mobile-content">
                {navItems.map(item => <NavLink key={item} page={item} />)}
            </div>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="social-links">
        <a href="https://github.com/Saima2288" target="_blank" rel="noopener noreferrer">
          <Github width={24} height={24} />
        </a>
        <a href="https://linkedin.com/in/saima-mehdi-b28663221" target="_blank" rel="noopener noreferrer">
          <Linkedin width={24} height={24} />
        </a>
        <a href="mailto:saimamehndi2288@gmail.com">
          <Mail width={24} height={24} />
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} Saima Mehndi. All rights reserved.</p>
    </div>
  </footer>
);

// --- Styles Component ---
const AppStyles = () => (
  <style>{`
    /* --- Global Styles & Variables --- */
    :root {
      --color-bg: #0D0D1A; /* Very dark purple-black */
      --color-bg-light: #1A1A2E; /* Dark purple */
      --color-bg-accent: #2A2A4A; /* Lighter purple */
      --color-text: #F0F0F5; /* Light grey/white */
      --color-text-dark: #C0C0D0; /* Grey */
      --color-primary: #A78BFA; /* Light purple (from text-purple-400) */
      --color-primary-deep: #7C3AED; /* Deep purple (from bg-purple-600) */
      --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
      --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      --border-radius: 8px;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      background-color: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-sans);
      line-height: 1.6;
    }

    /*
      FIX: This is the main change to center the entire page.
      The app-wrapper is now a "box" centered on the screen.
    */
    .app-wrapper {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      width: 100%;
      /*
      max-width: 1100px;  <--- REMOVED
      margin: 0 auto;      <--- REMOVED
      box-shadow: 0 0 40px rgba(124, 58, 237, 0.15);  <--- REMOVED
      */
    }
    
    /* This remains the same. The container class is still needed 
       to provide the padding (gutters) on the left and right.
    */
    .container {
      width: 100%;
      /* max-width is now handled by app-wrapper, but we keep the padding */
      max-width: 1100px; /* <--- ADDED BACK */
      margin: 0 auto;     /* <--- ADDED BACK */
      padding-left: 2rem;
      padding-right: 2rem;
    }

    main {
      flex-grow: 1;
      width: 100%; 
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: 3rem;
    }

    .text-purple {
      color: var(--color-primary);
    }

    .btn-primary {
      margin-top: 2rem;
      padding: 0.75rem 2rem;
      background-color: var(--color-primary-deep);
      color: var(--color-text);
      font-size: 1.1rem;
      font-weight: 600;
      border: none;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-lg);
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      background-color: var(--color-primary);
      transform: scale(1.05);
    }

    .card {
      background-color: var(--color-bg-light);
      padding: 2rem;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-xl);
    }

    .card-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--color-primary);
      margin-bottom: 1rem;
    }

    /* --- Page-specific Animations --- */
    .page-content-enter {
      animation: fadeIn 0.4s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* --- Navbar --- */
    .navbar {
      background-color: rgba(13, 13, 26, 0.8);
      backdrop-filter: blur(10px);
      position: sticky;
      top: 0;
      z-index: 50;
      box-shadow: 0 4px 10px rgba(76, 29, 149, 0.1);
      border-bottom: 1px solid var(--color-bg-light);
      width: 100%; /* It will be 100% of its parent, the app-wrapper */
    }

    .nav-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
      height: 5rem; /* 80px */
      /* .container class provides padding */
    }

    .nav-logo button {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-text);
      background: none;
      border: none;
      cursor: pointer;
    }

    .nav-links-desktop {
      display: none; /* Hidden on mobile */
    }

    .nav-link {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem 0.75rem;
      border-radius: var(--border-radius);
      font-size: 1rem;
      font-weight: 500;
      color: var(--color-text-dark);
      transition: all 0.3s ease;
      width: 100%; 
      text-align: left;
    }
    
    @media (min-width: 768px) {
        .nav-link {
            width: auto;
            text-align: center;
        }
    }

    .nav-link:hover {
      background-color: var(--color-bg-light);
      color: var(--color-text);
    }

    .nav-link.active {
      color: var(--color-primary);
    }

    .hamburger-menu {
      display: block; /* Shown on mobile */
    }

    .hamburger-btn {
      background: none;
      border: none;
      color: var(--color-text-dark);
      cursor: pointer;
    }
    
    .hamburger-btn:hover {
      color: var(--color-text);
    }

    .nav-links-mobile-wrapper {
      background-color: var(--color-bg-light);
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease-out;
      /* This will also be constrained by the app-wrapper's width */
    }
    
    .nav-links-mobile-wrapper.open {
        max-height: 500px;
    }
    
    .nav-links-mobile-content {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding-top: 0.5rem;
        padding-bottom: 1rem;
        /* .container provides the padding */
    }

    /* --- Home Section --- */
    .home-section {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      min-height: calc(100vh - 5rem); 
      width: 100%; /* <--- ADDED for consistency */
      /* .container class provides padding */
    }

    .home-section h1 {
      font-size: 3.5rem;
      font-weight: 800;
      color: var(--color-text);
    }

    .home-section .subtitle {
      font-size: 1.5rem;
      color: var(--color-text-dark);
      margin-top: 1rem;
      max-width: 600px;
    }

    /* --- About Section --- */
    .about-section {
      padding: 4rem 0;
      width: 100%;
    }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .about-bio p {
      margin-bottom: 1rem;
      color: var(--color-text-dark);
      line-height: 1.7;
    }

    .skills-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .skill-category-title {
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--color-text);
      margin-bottom: 0.75rem;
    }
    
    .pills-container {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .skill-pill {
      display: inline-block;
      background-color: var(--color-bg-accent);
      color: var(--color-primary);
      font-size: 0.875rem;
      font-weight: 500;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
    }

    /* --- Projects Section --- */
    .projects-section {
      padding: 4rem 0;
      width: 100%;
    }

    .project-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .project-card {
      background-color: var(--color-bg-light);
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      transition: all 0.3s ease-in-out;
    }

    .project-card:hover {
      transform: scale(1.03);
      box-shadow: 0 0 20px rgba(167, 139, 250, 0.2);
    }
    
    .project-content {
      padding: 1.5rem;
    }

    .project-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      color: var(--color-primary);
    }

    .project-description {
      color: var(--color-text-dark);
      margin-bottom: 1rem;
      min-height: 4.5em;
    }

    .project-stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .github-link {
      display: inline-flex;
      align-items: center;
      color: var(--color-text);
      font-weight: 600;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .github-link:hover {
      color: var(--color-primary);
    }

    .github-link .icon {
      width: 1.25rem;
      height: 1.25rem;
      margin-left: 0.5rem;
    }

    /* --- Achievements Section --- */
    .achievements-section {
      padding: 4rem 0;
      width: 100%;
    }

    .achievements-list-container {
      max-width: 800px;
      margin: 0 auto;
    }

    .achievements-.list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .achievement-card {
      background-color: var(--color-bg-light);
      padding: 1rem 1.5rem;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-md);
      color: var(--color-text-dark);
    }

    /* --- Footer --- */
    .footer {
      background-color: var(--color-bg-light);
      border-top: 1px solid var(--color-bg-accent);
      padding: 2rem 0;
      margin-top: 4rem;
      text-align: center;
      color: var(--color-text-dark);
      width: 100%;
    }

    .social-links {
      display: flex;
      justify-content: center;
      gap: 1.5rem;
      margin-bottom: 1rem;
    }

    .social-links a {
      color: var(--color-text-dark);
      transition: color 0.3s ease;
    }

    .social-links a:hover {
      color: var(--color-primary);
    }

    /* --- Responsive Media Queries --- */
    @media (min-width: 768px) {
      .hamburger-menu {
        display: none;
      }
      
      .nav-links-desktop {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .nav-links-mobile-wrapper {
        display: none;
      }

      .home-section h1 {
        font-size: 4.5rem;
      }
      
      .home-section .subtitle {
        font-size: 1.75rem;
      }

      .about-grid {
        grid-template-columns: 1fr 1fr;
      }

      .project-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (min-width: 1024px) {
      .project-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

  `}</style>
);


// --- Main App Component ---
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [animationKey, setAnimationKey] = useState(0);

  // This effect adds a simple fade-in animation when the page changes
  useEffect(() => {
    // By changing the key, we force React to re-render the div
    setAnimationKey(prevKey => prevKey + 1);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'achievements':
        return <Achievements />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper">
      <AppStyles /> {/* This injects all the CSS */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        <div key={animationKey} className="page-content-enter">
          {renderPage()}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}