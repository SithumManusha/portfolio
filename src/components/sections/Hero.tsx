import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { FestiveGreeting } from '../features/Festive';

export function Hero() {
  const { handleDownloadCV, setIsCvPreviewOpen } = usePortfolio();
  return (
    <>
      {/* Hero Section */}
      <motion.section className="hero" id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        <div className="hero-content">
          <FestiveGreeting />
          {/* Availability Status Badge with Pulsing Radar Ping */}
          <div className="hero-status-pill">
            <span className="radar-ping-wrapper">
              <span className="radar-ping-ring"></span>
              <span className="radar-ping-dot"></span>
            </span>
            Available for a 6-month SE internship from late Jan 2027
          </div>

          <h1 className="hero-title">Hi, I'm <span className="gradient-text">Sithum Manusha</span></h1>
          <h2 className="hero-subtitle" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>
            3rd-Year BSc (Hons) IT &amp; Management Student | University of Moratuwa
          </h2>
          <p className="hero-description" style={{ marginBottom: '28px', lineHeight: 1.7, maxWidth: '820px', width: '100%' }}>
            Third-year IT &amp; Management undergraduate at the University of Moratuwa with hands-on experience in full-stack web engineering using <strong style={{ color: 'var(--text-primary)' }}>React, Next.js, TypeScript, Java Spring Boot, and Python (FastAPI)</strong>. Experienced in building offline-first retail applications, microservices backends, and RESTful APIs with automated testing and relational database design. Seeking a Software Engineering Internship to deliver clean, reliable code in a collaborative engineering team.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <i className="fa-solid fa-arrow-down"></i>
            </a>
            <a 
              href="/Sithum_Manusha_SE_CV.pdf" 
              download="Sithum_Manusha_SE_CV.pdf" 
              className="btn btn-secondary" 
              onClick={handleDownloadCV}
            >
              Download CV <i className="fa-solid fa-download"></i>
            </a>
            <div className="hero-icon-links" aria-label="More links">
              <button type="button" className="hero-icon-btn" onClick={() => setIsCvPreviewOpen(true)} aria-label="Preview CV" title="Preview CV">
                <i className="fa-regular fa-eye"></i>
              </button>
              <a href="https://linkedin.com/in/sithum-manusha" target="_blank" rel="noopener noreferrer" className="hero-icon-btn" aria-label="LinkedIn profile" title="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/SithumManusha" target="_blank" rel="noopener noreferrer" className="hero-icon-btn" aria-label="GitHub profile" title="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-img-wrapper" style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
          <div className="hero-img-container" style={{ marginLeft: 'auto', marginRight: 0 }}>
            <img fetchPriority="high" src="/sithum_full.webp" width={681} height={1024} alt="Sithum Manusha" style={{ objectPosition: 'center 12%', width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="hero-bg-shapes">
            <div className="shape shape-1"></div>
            <div className="shape shape-2"></div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
