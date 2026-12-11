import { usePortfolio } from '../../context/PortfolioContext';
import { shortcutLabel } from '../../lib/platform';

export function Navbar() {
  const { theme, scrollProgress, navbarScrolled, setIsCommandPaletteOpen, activeSection, isMobileMenuOpen, setIsMobileMenuOpen, toggleTheme, openTerminal } = usePortfolio();
  const keys = shortcutLabel();
  return (
    <>
      {/* Scroll Progress Indicator */}
      <div id="scroll-prog" style={{ width: `${scrollProgress}%` }}></div>

      {/* Navigation Bar */}
      <nav className={`navbar ${navbarScrolled ? 'scrolled' : ''}`} id="navbar">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
            <i className="fa-solid fa-terminal"></i> SM
          </a>
          <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`} id="nav-links">
            <li>
              <a 
                href="#home" 
                className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                href="#education" 
                className={`nav-link ${activeSection === 'education' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Education
              </a>
            </li>
            <li>
              <a 
                href="#skills" 
                className={`nav-link ${activeSection === 'skills' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Skills
              </a>
            </li>
            <li>
              <a 
                href="#certifications" 
                className={`nav-link ${activeSection === 'certifications' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Certifications
              </a>
            </li>
            <li>
              <a 
                href="#projects" 
                className={`nav-link ${activeSection === 'projects' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Projects
              </a>
            </li>
            <li>
              <a 
                href="#leadership" 
                className={`nav-link ${activeSection === 'leadership' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Leadership
              </a>
            </li>
            <li>
              <a 
                href="#contact" 
                className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className="cmd-k-btn" 
              onClick={() => setIsCommandPaletteOpen(true)}
              title={`Search projects, sections and actions (${keys})`}
              aria-label={`Open command menu (${keys})`}
            >
              <i className="fa-solid fa-magnifying-glass" style={{ fontSize: '0.78rem' }}></i>
              <span className="cmd-k-label">Search</span>
              <kbd>{keys}</kbd>
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={openTerminal}
              title="Terminal mode"
              aria-label="Open terminal mode"
            >
              <i className="fa-solid fa-terminal"></i>
            </button>
            <button 
              className="theme-toggle" 
              id="theme-toggle" 
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggleTheme}
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>
            <a href="#contact" className="nav-talk-btn">
              Let's Talk <i className="fa-solid fa-arrow-up-right"></i>
            </a>
            <div 
              className="nav-toggle" 
              id="nav-toggle" 
              onClick={() => setIsMobileMenuOpen(prev => !prev)}
            >
              <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
