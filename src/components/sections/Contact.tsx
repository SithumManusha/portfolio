import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export function Contact() {
  const { handleCardMouseMove, handleCardMouseLeave, showToast, handleContactSubmit, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Contact Section */}
      <motion.section className="contact" id="contact"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-header-editorial">
          <span className="section-eyebrow">// GET IN TOUCH</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Have an internship opportunity, project collaboration, or engineering discussion? Feel free to reach out directly.</p>
          <div className="section-accent-bar"></div>
        </div>
        
        <div className="contact-container">
          <div className="contact-info">
            {/* 1-Click Interactive Copy Email Card */}
            <div 
              className="contact-card glass-card copy-email-card"
              onClick={() => {
                navigator.clipboard.writeText('appuhamysithum@gmail.com');
                showToast('Email copied to clipboard! Ready to paste ✉️', 'success');
              }}
              style={{ cursor: 'pointer' }}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon"><i className="fa-solid fa-copy"></i></div>
              <div className="contact-details" style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                  <h4>Email Me</h4>
                  <span className="copy-badge-pill"><i className="fa-regular fa-clipboard"></i> 1-Click Copy</span>
                </div>
                <p style={{ fontFamily: 'ui-monospace, monospace', color: 'var(--primary-color)', fontWeight: 600, fontSize: '0.92rem' }}>
                  appuhamysithum@gmail.com
                </p>
              </div>
            </div>
            {/* Direct WhatsApp Chat Card */}
            <div 
              className="contact-card glass-card whatsapp-chat-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon" style={{ color: '#25d366', background: 'rgba(37, 211, 102, 0.12)', border: '1px solid rgba(37, 211, 102, 0.25)' }}>
                <i className="fa-brands fa-whatsapp"></i>
              </div>
              <div className="contact-details" style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
                  <h4>WhatsApp Chat</h4>
                  <span className="gmt-status-badge">
                    <span className="gmt-status-dot"></span> Available
                  </span>
                </div>
                <p style={{ margin: '3px 0 10px 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Instant messaging &amp; opportunity discussions
                </p>
                <a 
                  href="https://wa.me/94775520570?text=Hi%20Sithum%2C%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn whatsapp-btn-pulse"
                  style={{
                    padding: '6px 14px',
                    fontSize: '0.82rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    borderRadius: '8px',
                    textDecoration: 'none'
                  }}
                >
                  <i className="fa-brands fa-whatsapp"></i> Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Location & Timezone Card */}
            <div 
              className="contact-card glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon"><i className="fa-solid fa-location-dot"></i></div>
              <div className="contact-details" style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                  <h4>Location &amp; Timezone</h4>
                  <span className="gmt-status-badge">
                    <span className="gmt-status-dot"></span> GMT +5:30 (Sri Lanka)
                  </span>
                </div>
                <p style={{ margin: '3px 0 0 0', fontWeight: 600, color: 'var(--text-primary)' }}>Moratuwa, Sri Lanka</p>
                <p style={{ margin: '2px 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Open for On-site, Hybrid or Remote Software Engineering &amp; Full Stack Developer Internships
                </p>
              </div>
            </div>

            {/* Phone Call Card */}
            <div 
              className="contact-card glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon"><i className="fa-solid fa-phone"></i></div>
              <div className="contact-details">
                <h4>Call Me</h4>
                <p><a href="tel:+94775520570" onClick={() => showToast('Launching dialer... 📞', 'info')}>+94 77 552 0570</a></p>
              </div>
            </div>

            {/* Social Links Card */}
            <div 
              className="contact-card glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="contact-icon"><i className="fa-solid fa-share-nodes"></i></div>
              <div className="contact-details">
                <h4>Online Profiles</h4>
                <div className="social-links" style={{ marginTop: '6px' }}>
                  <a href="https://linkedin.com/in/sithum-manusha" target="_blank" rel="noopener noreferrer" className="social-btn linkedin" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                  <a href="https://github.com/SithumManusha" target="_blank" rel="noopener noreferrer" className="social-btn github" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                  <a href="https://medium.com/@sithummanusha" target="_blank" rel="noopener noreferrer" className="social-btn medium" aria-label="Medium"><i className="fa-brands fa-medium"></i></a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-wrapper glass-card">
            <form className="contact-form" id="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" name="name" id="name" className="form-control" placeholder="Enter your name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input type="email" name="email" id="email" className="form-control" placeholder="name@email.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea name="message" id="message" className="form-control" placeholder="Hi, let's connect..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </>
  );
}
