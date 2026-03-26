import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';

type StatKey = 'projects' | 'certifications' | 'skills' | 'dedication';

type Stats = Record<StatKey, number>;

interface Education {
  degree: string;
  specialization: string;
  college: string;
  years: string;
  cgpa: string;
  highSchool: string;
  highSchoolYear: string;
}

interface Project {
  id: number;
  icon?: string;
  title: string;
  description: string;
  tags: string[];
}

interface Certification {
  title: string;
  issuer: string;
}

interface Skills {
  programming: string[];
  aiml: string[];
  communication: string[];
  editing: string[];
}

interface Portfolio {
  name: string;
  title: string;
  about: string;
  stats: Stats;
  education: Education;
  projects: Project[];
  skills: Skills;
  certifications: Certification[];
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
}

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const roles = ['CS Student', 'AI Researcher', 'ML Developer', 'Computer Scientist', 'Problem Solver'];

const projectIconById: Record<number, string> = {
  1: 'fa-home',
  2: 'fa-eye',
  3: 'fa-shield'
};

const defaultData: Portfolio = {
  name: 'Roshini K',
  title: 'AIML 3rd Year Student',
  about:
    'Motivated and adaptable Computer Science student specializing in AI & Machine Learning. Passionate about building innovative solutions using deep learning, computer vision, and intelligent systems. Strong problem-solving skills with a focus on real-world applications.',
  stats: {
    projects: 3,
    certifications: 5,
    skills: 7,
    dedication: 100
  },
  education: {
    degree: 'B.E. Computer Science & Engineering',
    specialization: 'AI & Machine Learning',
    college: 'K.S. Rangasamy College of Technology, Tiruchengode',
    years: '2023 – 2027 (Expected)',
    cgpa: '7.6 / 10',
    highSchool: 'Government Girls Higher Secondary School, Namakkal',
    highSchoolYear: 'March 2023'
  },
  projects: [
    {
      id: 1,
      icon: 'fa-home',
      title: 'Luminest – AI-Powered Home Planning Platform',
      description:
        'Smart home design web application where users upload room images to get AI-based suggestions for color schemes, furniture arrangements, and lighting optimization. Integrated budget management and nearby shop finder using Google Maps API.',
      tags: ['HTML', 'CSS', 'JavaScript', 'REST API', 'Google Maps']
    },
    {
      id: 2,
      icon: 'fa-eye',
      title: 'RetinaAIGuard: AR-Powered Diabetic Retinopathy Detection',
      description:
        'AI-based system to detect diabetic retinopathy using advanced image processing. Applied edge detection algorithms and deep learning for identifying retinal abnormalities. Enabled AR-based visualization for enhanced diagnosis understanding.',
      tags: ['Deep Learning', 'Computer Vision', 'Image Processing', 'AR', 'Python']
    },
    {
      id: 3,
      icon: 'fa-shield',
      title: 'Safeguard AI – Vision-Based Harassment Detection',
      description:
        'Vision-based harassment detection system using AI and computer vision. Implemented real-time monitoring algorithms to enhance public safety. Designed for deployment in surveillance systems and public spaces.',
      tags: ['AI/ML', 'Computer Vision', 'Real-time', 'Python', 'Public Safety']
    }
  ],
  skills: {
    programming: ['Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    aiml: ['Machine Learning Algorithms', 'Deep Learning', 'Computer Vision', 'Neural Networks', 'Image Processing'],
    communication: ['English', 'Tamil', 'Adaptability', 'Team Collaboration', 'Leadership'],
    editing: ['Photo Editing', 'Video Editing', 'MS Office', 'Document Design']
  },
  certifications: [
    { title: 'Google Cloud Generative AI Virtual Internship', issuer: 'AICTE & Eduskills' },
    { title: 'Infosys - Java Certification', issuer: 'Infosys' },
    { title: 'Infosys - Python Certification', issuer: 'Infosys' },
    { title: 'MATLAB Certification', issuer: 'MathWorks' },
    { title: 'Oracle AI Foundations Associate', issuer: 'Oracle' },
    { title: 'Oracle DevOps Professional', issuer: 'Oracle' },
    { title: "Hope's Tapestry - Published Contribution", issuer: 'Publication' },
    { title: 'ICT Hackathon 2025', issuer: 'Hackathon' },
    { title: 'Srinivasa Ramanujan Mathematical Competition', issuer: 'ISTE' }
  ],
  email: 'roshinik@example.com',
  phone: '+91 9876 543 210',
  linkedin: 'https://linkedin.com/in/roshinik',
  github: 'https://github.com/roshinik'
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [portfolio, setPortfolio] = useState<Portfolio>(defaultData);
  const [counters, setCounters] = useState<Stats>({ projects: 0, certifications: 0, skills: 0, dedication: 0 });
  const [formStatus, setFormStatus] = useState('');
  const [formClass, setFormClass] = useState('');
  const [formData, setFormData] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' });

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to fetch portfolio'))))
      .then((data: Partial<Portfolio>) => {
        setPortfolio((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {
        // Keep fallback data if API is unavailable
      });
  }, []);

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId: number;

    const type = () => {
      const word = roles[wordIndex];
      charIndex = deleting ? charIndex - 1 : charIndex + 1;
      setTypedText(word.slice(0, charIndex));

      let speed = deleting ? 50 : 95;
      if (!deleting && charIndex === word.length) {
        speed = 1100;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % roles.length;
        speed = 220;
      }

      timerId = window.setTimeout(type, speed);
    };

    timerId = window.setTimeout(type, 400);
    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const target = portfolio.stats || defaultData.stats;
    let raf = 0;
    const start = performance.now();
    const duration = 1400;

    const animate = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setCounters({
        projects: Math.floor(progress * target.projects),
        certifications: Math.floor(progress * target.certifications),
        skills: Math.floor(progress * target.skills),
        dedication: Math.floor(progress * target.dedication)
      });
      if (progress < 1) {
        raf = window.requestAnimationFrame(animate);
      }
    };

    raf = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(raf);
  }, [portfolio.stats]);

  const navItems = useMemo(
    () => [
      ['home', 'Home'],
      ['objective', 'Objective'],
      ['education', 'Education'],
      ['projects', 'Projects'],
      ['skills', 'Skills'],
      ['certifications', 'Certifications'],
      ['contact', 'Contact']
    ],
    []
  );

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setFormStatus('Sending...');
    setFormClass('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setFormStatus("Message sent successfully! I'll get back to you soon.");
      setFormClass('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setFormStatus('Failed to send message. Please try again.');
      setFormClass('error');
    }
  };

  return (
    <>
      <div className="bg-orb orb-a" aria-hidden="true" />
      <div className="bg-orb orb-b" aria-hidden="true" />
      <div className="bg-orb orb-c" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#home">
          RK
        </a>
        <button
          className={`menu-btn ${menuOpen ? 'active' : ''}`}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section id="home" className="hero reveal">
          <div className="hero-content">
            <p className="eyebrow">Welcome to my portfolio</p>
            <h1 className="gradient-text">{portfolio.name}</h1>
            <p className="subtitle">
              {portfolio.title} <span id="type-text">{typedText}</span>
            </p>
            <p className="intro">{portfolio.about}</p>
            <div className="hero-ctas">
              <a className="cta cta-primary" href="#projects">
                Explore My Work
              </a>
              <a className="cta cta-secondary" href="#contact">
                Let's Connect
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="floating-card card-1">
              <i className="fas fa-graduation-cap" />
              <p>CGPA {portfolio.education?.cgpa?.split('/')[0]?.trim() || '7.6'}</p>
            </div>
            <div className="floating-card card-2">
              <i className="fas fa-robot" />
              <p>AI/ML</p>
            </div>
            <div className="floating-card card-3">
              <i className="fas fa-lightbulb" />
              <p>Innovation</p>
            </div>
          </div>
        </section>

        <section id="objective" className="panel reveal">
          <h2>Career Objective</h2>
          <div className="objective-grid">
            <article className="objective-card">
              <h3>Professional Summary</h3>
              <p>
                Motivated and adaptable Computer Science student specializing in AI & ML, seeking to apply strong
                technical and problem-solving skills in software development and intelligent systems.
              </p>
            </article>
            <article className="objective-card">
              <h3>Core Strengths</h3>
              <ul className="strength-list">
                <li>Adaptability in fast-changing technical environments</li>
                <li>Strong analytical and problem-solving approach</li>
                <li>Collaborative teamwork with leadership mindset</li>
                <li>Focused on building impactful real-world AI solutions</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="stats" className="stats reveal panel">
          <div className="stat-box">
            <h3 className="stat-number">{counters.projects}</h3>
            <p>Major Projects</p>
          </div>
          <div className="stat-box">
            <h3 className="stat-number">{counters.certifications}</h3>
            <p>Certifications</p>
          </div>
          <div className="stat-box">
            <h3 className="stat-number">{counters.skills}</h3>
            <p>Skill Groups</p>
          </div>
          <div className="stat-box">
            <h3 className="stat-number">{counters.dedication}</h3>
            <p>% Dedication</p>
          </div>
        </section>

        <section id="education" className="panel reveal">
          <h2>Education</h2>
          <div className="education-grid">
            <div className="education-card">
              <div className="edu-icon">
                <i className="fas fa-graduation-cap" />
              </div>
              <h3>{portfolio.education?.degree}</h3>
              <p className="edu-major">Specialization: {portfolio.education?.specialization}</p>
              <p className="edu-details">{portfolio.education?.college}</p>
              <p className="edu-year">{portfolio.education?.years}</p>
              <p className="edu-cgpa">CGPA: {portfolio.education?.cgpa}</p>
            </div>
            <div className="education-card">
              <div className="edu-icon">
                <i className="fas fa-book" />
              </div>
              <h3>Higher Secondary School Graduation</h3>
              <p className="edu-details">{portfolio.education?.highSchool}</p>
              <p className="edu-year">Completed: {portfolio.education?.highSchoolYear}</p>
            </div>
          </div>
        </section>

        <section id="projects" className="panel reveal">
          <h2>Research & Projects</h2>
          <div className="projects-grid">
            {portfolio.projects?.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-header">
                  <i className={`fas ${project.icon || projectIconById[project.id] || 'fa-code'}`} />
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags?.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="panel reveal">
          <h2>Technical Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h4>Programming Languages</h4>
              <div className="skill-list">
                {portfolio.skills?.programming?.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-card">
              <h4>AI & Machine Learning</h4>
              <div className="skill-list">
                {portfolio.skills?.aiml?.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-card">
              <h4>Communication & Soft Skills</h4>
              <div className="skill-list">
                {portfolio.skills?.communication?.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="skill-card">
              <h4>Editing & Design</h4>
              <div className="skill-list">
                {portfolio.skills?.editing?.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="certifications" className="panel reveal">
          <h2>Certifications & Achievements</h2>
          <div className="certifications-grid">
            {portfolio.certifications?.map((cert) => (
              <article key={cert.title} className="cert-card">
                <div className="cert-icon">
                  <i className="fas fa-award" />
                </div>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="panel reveal">
          <h2>Let's Connect</h2>
          <div className="contact-container">
            <div className="contact-info">
              <p>
                I'm always interested in exploring AI/ML opportunities, collaborations, and challenges. Let's build
                something innovative together.
              </p>
              <div className="contact-methods">
                <a href={`mailto:${portfolio.email}`} className="contact-link">
                  <i className="fas fa-envelope" /> Email
                </a>
                <a href={`tel:${portfolio.phone?.replace(/\s+/g, '')}`} className="contact-link">
                  <i className="fas fa-phone" /> Phone
                </a>
                <a href={portfolio.linkedin} target="_blank" rel="noreferrer" className="contact-link">
                  <i className="fab fa-linkedin" /> LinkedIn
                </a>
                <a href={portfolio.github} target="_blank" rel="noreferrer" className="contact-link">
                  <i className="fab fa-github" /> GitHub
                </a>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="cta cta-primary">
                Send Message
              </button>
              <p className={`form-status ${formClass}`}>{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <p>© 2026 {portfolio.name} | AI & Machine Learning Enthusiast</p>
          <div className="social-links">
            <a href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin" />
            </a>
            <a href={portfolio.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <i className="fab fa-github" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
