import { FormEvent, ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  Download,
  FileCode2,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Network,
  Phone,
  Send,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';

type Project = {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  technologies: string[];
  icon: typeof BrainCircuit;
  accent: 'blue' | 'violet' | 'cyan';
  highlights: string[];
};

type SkillGroup = {
  label: string;
  icon: typeof Code2;
  skills: string[];
};

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const projects: Project[] = [
  {
    number: '01',
    title: 'Agricultural Multi-Factor Risk Prediction and Crop Advisory System',
    shortTitle: 'AMR Prediction & Crop Advisory',
    description:
      'A machine learning web application that predicts agricultural risk from environmental and crop-related parameters, then provides crop recommendations and price comparisons.',
    technologies: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'NumPy', 'Random Forest'],
    icon: BarChart3,
    accent: 'blue',
    highlights: ['1,500 training records', 'Four risk levels', 'Crop recommendations'],
  },
  {
    number: '02',
    title: 'PDF-to-Flashcard Generator',
    shortTitle: 'PDF-to-Flashcard Generator',
    description:
      'An intelligent study tool that transforms PDF documents into interactive flashcards through NLP, pretrained question-generation models, and rule-based extraction.',
    technologies: ['Python', 'Flask', 'PyMuPDF', 'spaCy', 'Transformers', 'PyTorch'],
    icon: FileText,
    accent: 'violet',
    highlights: ['NLP-powered workflow', 'Duplicate removal', 'JSON export'],
  },
  {
    number: '03',
    title: 'ApplyTrack – Job Application Tracking System',
    shortTitle: 'ApplyTrack',
    description:
      'A full-stack application for organizing job applications, tracking statuses, scheduling interviews, and monitoring progress through an interactive dashboard.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT'],
    icon: Network,
    accent: 'cyan',
    highlights: ['Secure authentication', 'RESTful APIs', 'Search and filtering'],
  },
];

const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    icon: Code2,
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Web development',
    icon: Terminal,
    skills: ['React.js', 'Node.js', 'Express.js', 'Flask', 'HTML', 'CSS'],
  },
  {
    label: 'AI & machine learning',
    icon: BrainCircuit,
    skills: ['Machine Learning', 'Scikit-learn', 'PyTorch', 'NLP', 'spaCy', 'Hugging Face Transformers'],
  },
  {
    label: 'Data & foundations',
    icon: Database,
    skills: ['MongoDB', 'Pandas', 'NumPy', 'Data Structures & Algorithms', 'OOP', 'DBMS'],
  },
  {
    label: 'Tools',
    icon: FileCode2,
    skills: ['Git', 'GitHub'],
  },
];

const certifications = [
  'Java Essentials 1',
  'Java Essentials 2',
  'AI Foundations',
  'Data Science Essentials',
  'Data Analytics Essentials',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: { ...fadeUp.visible, transition: { duration: 0.7, delay, ease: 'easeOut' as const } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon;

  return (
    <Reveal delay={index * 0.08} className="project-card-wrap">
      <article className={`project-card accent-${project.accent}`}>
        <div className="project-preview" aria-hidden="true">
          <div className="preview-toolbar">
            <span />
            <span />
            <span />
            <b>project-preview</b>
            <div className="preview-dots" />
          </div>
          <div className="preview-content">
            <div className="preview-icon"><Icon size={26} strokeWidth={1.5} /></div>
            <div className="preview-lines">
              <i />
              <i />
              <i />
            </div>
            <div className="preview-orbit orbit-one" />
            <div className="preview-orbit orbit-two" />
          </div>
          <span className="preview-label">Project preview</span>
        </div>
        <div className="project-content">
          <div className="project-kicker">
            <span>{project.number}</span>
            <span>Featured project</span>
          </div>
          <h3>{project.shortTitle}</h3>
          <p>{project.description}</p>
          <div className="project-highlights">
            {project.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
          </div>
          <div className="project-footer">
            <div className="tech-list">
              {project.technologies.slice(0, 4).map((technology) => <span key={technology}>{technology}</span>)}
              {project.technologies.length > 4 && <span>+{project.technologies.length - 4}</span>}
            </div>
            <span className="project-link disabled-link" aria-label="Project link not provided in resume">
              <Github size={16} />
              <span>Link unavailable</span>
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '');
    const email = String(formData.get('email') ?? '');
    const message = String(formData.get('message') ?? '');
    const subject = `Portfolio enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:dasiyasaswini25@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFormSent(true);
    event.currentTarget.reset();
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="Dasi Yasaswini home">
            <span className="brand-mark">DY</span>
            <span className="brand-name">Dasi Yasaswini<span>.</span></span>
          </a>
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let&apos;s connect <ArrowUpRight size={15} /></a>
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="container hero-grid">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
              <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Computer Science undergraduate</p>
              <h1>Building thoughtful <span>software</span> for real-world problems.</h1>
              <p className="hero-description">I&apos;m Dasi Yasaswini, a developer exploring the space where clean interfaces, intelligent systems, and practical problem-solving meet.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View my projects <ArrowDownRight size={17} /></a>
                <a className="button button-ghost" href={`${import.meta.env.BASE_URL}yasaswini_resume1.pdf`} download>Download resume <Download size={17} /></a>
              </div>
              <div className="hero-meta">
                <span><MapPin size={15} /> Location not listed</span>
                <span className="meta-divider" />
                <span>Open to opportunities</span>
              </div>
              <div className="social-links hero-social-links" aria-label="Social profiles">
                <a className="social-link" href="https://www.linkedin.com/in/yasaswini2511/" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile"><Linkedin size={17} /></a>
                <a className="social-link" href="https://github.com/yasaswini251125" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile"><Github size={17} /></a>
              </div>
            </motion.div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.85, delay: 0.15, ease: 'easeOut' }}>
              <div className="visual-grid" />
              <div className="portrait-ring ring-outer" />
              <div className="portrait-ring ring-inner" />
              <div className="portrait-placeholder">
                <span className="portrait-initials">DY</span>
                <span className="portrait-caption">profile placeholder</span>
              </div>
              <div className="floating-note note-top"><Sparkles size={15} /><span>Curious by default</span></div>
              <div className="floating-note note-bottom"><Code2 size={15} /><span>Learn · Build · Iterate</span></div>
              <div className="visual-number">01<span>/06</span></div>
            </motion.div>
          </div>
          <div className="container hero-stats">
            <div><strong>03</strong><span>Selected projects</span></div>
            <div><strong>8.21<span className="stat-unit">/10</span></strong><span>Current CGPA</span></div>
            <div><strong>2023<span className="stat-arrow">→</span>27</strong><span>B.Tech timeline</span></div>
          </div>
        </section>

        <section id="about" className="section-pad section-line">
          <div className="container about-grid">
            <Reveal>
              <SectionHeading eyebrow="01 / About me" title="A builder with a learning mindset." copy="I care about making technology useful, understandable, and grounded in the people who use it." />
            </Reveal>
            <Reveal delay={0.1} className="about-story">
              <p className="lead-copy">I&apos;m a Computer Science undergraduate at Mahatma Gandhi Institute of Technology, focused on growing through practical software development and meaningful problem-solving.</p>
              <p>My work spans full-stack web applications and machine learning projects—from a job application tracker to tools that support agricultural decision-making and more effective studying.</p>
              <p>I&apos;m looking for opportunities where I can contribute with curiosity, strong fundamentals, and a willingness to learn new technologies while creating real-world impact.</p>
              <div className="signature-line"><span /> <span>Always learning, always building.</span></div>
            </Reveal>
          </div>
        </section>

        <section id="education" className="section-pad section-line">
          <div className="container">
            <Reveal><SectionHeading eyebrow="02 / Education" title="The foundation behind the work." copy="A strong grounding in computer science, with room to keep asking better questions." /></Reveal>
            <Reveal delay={0.1} className="education-timeline">
              <div className="timeline-marker"><GraduationCap size={19} /></div>
              <div className="education-card">
                <div className="education-topline"><span>2023 — 2027</span><span className="live-pill"><i /> In progress</span></div>
                <h3>Bachelor of Technology in Computer Science and Engineering</h3>
                <p className="institution">Mahatma Gandhi Institute of Technology <span>(JNTUH Autonomous)</span></p>
                <div className="education-bottom"><span>Current CGPA</span><strong>8.21<span>/10</span></strong></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="skills" className="section-pad section-line skills-section">
          <div className="container">
            <Reveal><SectionHeading eyebrow="03 / Skills" title="Tools for turning ideas into systems." copy="A growing toolkit across software development, machine learning, data, and the fundamentals underneath it all." /></Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;
                return <Reveal key={group.label} delay={index * 0.06} className="skill-group">
                  <div className="skill-icon"><Icon size={19} /></div>
                  <h3>{group.label}</h3>
                  <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                </Reveal>;
              })}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad section-line projects-section">
          <div className="container">
            <Reveal className="projects-heading-row">
              <SectionHeading eyebrow="04 / Selected work" title="Projects with a purpose." copy="A few ways I&apos;ve used code to explore ideas, solve problems, and make complex workflows feel simpler." />
              <a href="#contact" className="text-link">Have a project in mind <ArrowUpRight size={16} /></a>
            </Reveal>
            <div className="projects-list">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
          </div>
        </section>

        <section id="certifications" className="section-pad section-line">
          <div className="container certification-grid">
            <Reveal><SectionHeading eyebrow="05 / Certifications" title="Keep learning, keep sharpening." copy="Cisco certifications that complement my academic foundation and project work." /></Reveal>
            <div className="certification-list">
              {certifications.map((certification, index) => <Reveal key={certification} delay={index * 0.05} className="certification-card"><span className="cert-number">0{index + 1}</span><span className="cert-seal"><CheckCircle2 size={17} /></span><div><strong>{certification}</strong><span>Cisco certification</span></div><ArrowUpRight className="cert-arrow" size={17} /></Reveal>)}
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="container contact-grid">
            <Reveal className="contact-copy">
              <p className="eyebrow">06 / Get in touch</p>
              <h2>Let&apos;s make something <span>meaningful.</span></h2>
              <p>Whether you&apos;re building a product, solving an interesting problem, or looking for a curious developer to join your team, I&apos;d love to hear from you.</p>
              <div className="contact-links">
                <a href="mailto:dasiyasaswini25@gmail.com"><span className="contact-link-icon"><Mail size={18} /></span><span><small>Email</small><strong>dasiyasaswini25@gmail.com</strong></span><ArrowUpRight size={16} /></a>
                <a href="tel:+919391329567"><span className="contact-link-icon"><Phone size={18} /></span><span><small>Phone</small><strong>+91 93913 29567</strong></span><ArrowUpRight size={16} /></a>
                <a className="contact-link" href="https://www.linkedin.com/in/yasaswini2511/" target="_blank" rel="noopener noreferrer"><span className="contact-link-icon"><Linkedin size={18} /></span><span><small>LinkedIn</small><strong>linkedin.com/in/yasaswini2511</strong></span><ArrowUpRight size={16} /></a>
                <a className="contact-link" href="https://github.com/yasaswini251125" target="_blank" rel="noopener noreferrer"><span className="contact-link-icon"><Github size={18} /></span><span><small>GitHub</small><strong>github.com/yasaswini251125</strong></span><ArrowUpRight size={16} /></a>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="contact-form-card">
              <div className="form-heading"><span className="form-icon"><MessageCircle size={19} /></span><div><h3>Send a message</h3><p>Start a conversation directly from here.</p></div></div>
              <form onSubmit={handleContactSubmit}>
                <label htmlFor="name">Your name<input id="name" name="name" type="text" placeholder="e.g. Priya Sharma" required /></label>
                <label htmlFor="email">Email address<input id="email" name="email" type="email" placeholder="you@company.com" required /></label>
                <label htmlFor="message">Your message<textarea id="message" name="message" placeholder="Tell me a little about what you&apos;re working on..." rows={4} required /></label>
                <button className="button button-primary form-submit" type="submit">Open email draft <Send size={16} /></button>
                {formSent && <p className="form-status"><CheckCircle2 size={15} /> Your email app is ready with this message.</p>}
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand" href="#top"><span className="brand-mark">DY</span><span className="brand-name">Dasi Yasaswini<span>.</span></span></a>
          <p>Designed & built with intention.</p>
          <div className="footer-socials" aria-label="Social profiles">
            <a className="footer-social-link" href="https://www.linkedin.com/in/yasaswini2511/" target="_blank" rel="noopener noreferrer" aria-label="Open LinkedIn profile"><Linkedin size={16} /></a>
            <a className="footer-social-link" href="https://github.com/yasaswini251125" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile"><Github size={16} /></a>
          </div>
          <a className="back-top" href="#top">Back to top <ChevronDown size={15} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
