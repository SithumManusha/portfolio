import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export function Certifications() {
  const { setPreviewCert, certFilter, setCertFilter, certStartIndex, setCertStartIndex, handleCardMouseMove, handleCardMouseLeave, filteredCerts, maxCertStart, visibleCerts, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Certifications Section */}
      <motion.section className="certifications" id="certifications"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '24px' }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '8px' }}>// 03 &bull; VERIFIED CREDENTIALS</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Certifications</h2>
            <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '640px' }}>
              Verified professional credentials, cloud specializations, and university coursework demonstrating practical technical proficiency.
            </p>
          </div>

          {/* Carousel Slider Controls if items > 3 */}
          {filteredCerts.length > 3 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexShrink: 0 }}>
              <span style={{ 
                fontFamily: 'ui-monospace, monospace', 
                fontSize: '0.86rem', 
                fontWeight: 700, 
                color: 'var(--text-secondary)',
                letterSpacing: '0.06em',
                background: 'var(--card-bg)',
                padding: '6px 14px',
                borderRadius: '20px',
                border: '1px solid var(--card-border)'
              }}>
                {String(certStartIndex + 1).padStart(2, '0')} - {String(Math.min(certStartIndex + 3, filteredCerts.length)).padStart(2, '0')} / {String(filteredCerts.length).padStart(2, '0')}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  type="button"
                  aria-label="Previous certificates"
                  onClick={() => setCertStartIndex(prev => (prev > 0 ? prev - 1 : maxCertStart))}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--card-bg)',
                    border: '1px solid var(--card-border)',
                    color: 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--primary-color)';
                    e.currentTarget.style.color = 'var(--primary-color)';
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--card-border)';
                    e.currentTarget.style.color = 'var(--text-primary)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  <i className="fa-solid fa-chevron-left" style={{ fontSize: '0.85rem' }}></i>
                </button>
                <button 
                  type="button"
                  aria-label="Next certificates"
                  onClick={() => setCertStartIndex(prev => (prev < maxCertStart ? prev + 1 : 0))}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--ink)',
                    border: 'none',
                    color: 'var(--ink-contrast)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.25s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    boxShadow: 'none'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(1.08)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <i className="fa-solid fa-chevron-right" style={{ fontSize: '0.85rem' }}></i>
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* Certificate Category Filters */}
        <div className="cert-filters">
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'all' ? 'active' : ''}`}
            onClick={() => { setCertFilter('all'); setCertStartIndex(0); }}
          >
            <i className="fa-solid fa-layer-group"></i> All Credentials
            <span className="filter-count">7</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'qa' ? 'active' : ''}`}
            onClick={() => { setCertFilter('qa'); setCertStartIndex(0); }}
          >
            <i className="fa-solid fa-vial-circle-check"></i> QA & Testing
            <span className="filter-count">2</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'cloud' ? 'active' : ''}`}
            onClick={() => { setCertFilter('cloud'); setCertStartIndex(0); }}
          >
            <i className="fa-solid fa-cloud"></i> Cloud & Security
            <span className="filter-count">2</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'dev-ai' ? 'active' : ''}`}
            onClick={() => { setCertFilter('dev-ai'); setCertStartIndex(0); }}
          >
            <i className="fa-solid fa-laptop-code"></i> Engineering & AI
            <span className="filter-count">3</span>
          </button>
        </div>

        <div className="certs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', width: '100%', marginTop: '16px' }}>
          {visibleCerts.map(cert => (
            <motion.div 
              key={cert.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="cert-card glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
            >
              <div className="cert-badge"><i className={`fa-solid fa-${cert.badge}`}></i></div>
              <div className="cert-info">
                <div className="cert-issuer-wrap">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-category-badge">{cert.categoryLabel}</span>
                </div>
                {cert.department && (
                  <div className="cert-dept">{cert.department}</div>
                )}
                <h3 className="cert-title">{cert.title}</h3>
                <div className="cert-meta-row">
                  <span className="cert-meta-item">
                    <i className="fa-regular fa-calendar" style={{ color: 'var(--primary-color)' }}></i> {cert.date}
                  </span>
                  <span className="cert-meta-item">
                    <i className="fa-solid fa-fingerprint" style={{ color: 'var(--primary-color)' }}></i> {cert.credId}
                  </span>
                </div>
                <p className="cert-desc">{cert.desc}</p>
                
                <div className="cert-tags">
                  {cert.skills.map(skill => (
                    <span key={skill} className="cert-tag">{skill}</span>
                  ))}
                </div>

                <div className="cert-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="btn btn-primary"
                    style={{
                      padding: '6px 14px',
                      fontSize: '0.82rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      borderRadius: '8px',
                      cursor: 'pointer'
                    }}
                  >
                    <i className="fa-solid fa-eye"></i> Quick Preview
                  </button>
                  <a href={cert.file} target="_blank" rel="noopener noreferrer" className="cert-verify-link">
                    PDF <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                  {cert.verifyUrl ? (
                    <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="cert-verify-ext" title="Verify directly on university portal">
                      Verify on UoM <i className="fa-solid fa-shield-check"></i>
                    </a>
                  ) : (
                    <span className="cert-verify-ext" style={{ cursor: 'default' }}>
                      <i className="fa-solid fa-shield-check" style={{ color: 'var(--primary-color)' }}></i> Verified
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots Indicator if > 3 */}
        {filteredCerts.length > 3 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '28px' }}>
            {Array.from({ length: maxCertStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Jump to certificate set ${idx + 1}`}
                onClick={() => setCertStartIndex(idx)}
                style={{
                  width: certStartIndex === idx ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  background: certStartIndex === idx ? 'var(--primary-color)' : 'var(--card-border)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                  padding: 0
                }}
              />
            ))}
          </div>
        )}
      </motion.section>
    </>
  );
}
