import { usePortfolio } from '../../context/PortfolioContext';

export function Footer() {
  const { theme, scrollProgress, showBackToTop, handleBackToTop } = usePortfolio();
  return (
    <>
      {/* Floating Back-to-Top Button */}
      {scrollProgress > 10 && (
        <button
          onClick={handleBackToTop}
          id="back-to-top"
          aria-label="Back to Top"
          style={{
            position: 'fixed', bottom: '32px', right: '32px', zIndex: 999,
            width: '48px', height: '48px', borderRadius: '50%',
            background: 'var(--ink)', color: 'var(--ink-contrast)',
            border: 'none', cursor: 'pointer', fontSize: '1.1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'none',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
        >
          <i className="fa-solid fa-arrow-up"></i>
        </button>
      )}

      {/* Footer Section */}
      <footer className="footer" style={{ 
        position: 'relative', 
        padding: '42px 0 32px 0', 
        marginTop: '70px',
        background: theme === 'light' ? 'var(--bg-primary)' : 'var(--bg-primary)',
        borderTop: theme === 'light' ? '1px solid var(--card-border)' : '1px solid var(--card-border)',
        textAlign: 'center'
      }}>
        {/* Subtle Top Accent Highlight Line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60%',
          maxWidth: '450px',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(var(--primary-rgb), 0.5), transparent)'
        }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
          
          {/* GitHub and LinkedIn Logos with Distinct Vibrant Accent Colors */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
            <a 
              href="https://linkedin.com/in/sithum-manusha" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LinkedIn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: theme === 'light' ? 'rgba(10, 102, 194, 0.12)' : 'rgba(10, 102, 194, 0.2)',
                border: '1px solid rgba(10, 102, 194, 0.45)',
                color: theme === 'light' ? '#0a66c2' : '#38bdf8',
                fontSize: '1.2rem',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 10px rgba(10, 102, 194, 0.25)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)';
                e.currentTarget.style.background = '#0a66c2';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(10, 102, 194, 0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = theme === 'light' ? 'rgba(10, 102, 194, 0.12)' : 'rgba(10, 102, 194, 0.2)';
                e.currentTarget.style.color = theme === 'light' ? '#0a66c2' : '#38bdf8';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(10, 102, 194, 0.25)';
              }}
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>

            <a 
              href="https://github.com/SithumManusha" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.12)' : 'rgba(var(--primary-rgb), 0.2)',
                border: '1px solid rgba(var(--primary-rgb), 0.45)',
                color: 'var(--primary-color)',
                fontSize: '1.2rem',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 10px rgba(var(--primary-rgb), 0.25)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)';
                e.currentTarget.style.background = '#10b981';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = theme === 'light' ? 'rgba(var(--primary-rgb), 0.12)' : 'rgba(var(--primary-rgb), 0.2)';
                e.currentTarget.style.color = theme === 'light' ? '#059669' : '#34d399';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(var(--primary-rgb), 0.25)';
              }}
            >
              <i className="fa-brands fa-github"></i>
            </a>

            <a 
              href="https://medium.com/@sithummanusha" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Medium"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                background: theme === 'light' ? 'rgba(0, 171, 108, 0.12)' : 'rgba(0, 171, 108, 0.2)',
                border: '1px solid rgba(0, 171, 108, 0.45)',
                color: theme === 'light' ? '#00ab6c' : '#34d399',
                fontSize: '1.2rem',
                transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: '0 2px 10px rgba(0, 171, 108, 0.25)'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)';
                e.currentTarget.style.background = '#00ab6c';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 171, 108, 0.5)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.background = theme === 'light' ? 'rgba(0, 171, 108, 0.12)' : 'rgba(0, 171, 108, 0.2)';
                e.currentTarget.style.color = theme === 'light' ? '#00ab6c' : '#34d399';
                e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 171, 108, 0.25)';
              }}
            >
              <i className="fa-brands fa-medium"></i>
            </a>
          </div>

          {/* Copyright Line with Highlighted Name */}
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            &copy; {new Date().getFullYear()} <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }}>Sithum Manusha</strong>. All Rights Reserved.
          </p>

        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        id="back-to-top" 
        className={showBackToTop ? 'show' : ''} 
        aria-label="Back to top"
        onClick={handleBackToTop}
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </>
  );
}
