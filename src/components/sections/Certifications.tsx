import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Pager, usePageSize } from '../features/Pager';
import { usePortfolio } from '../../context/PortfolioContext';

export function Certifications() {
  const { setPreviewCert, certFilter, setCertFilter, handleCardMouseMove, handleCardMouseLeave, filteredCerts, sectionVariants } = usePortfolio();
  const pageSize = usePageSize(3, 2);
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(filteredCerts.length / pageSize);
  useEffect(() => { setPage(0); }, [certFilter, pageSize]);
  const visibleCerts = filteredCerts.slice(page * pageSize, page * pageSize + pageSize);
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
              Course certificates in software testing, cloud, security and AI, plus short courses from the University of Moratuwa.
            </p>
          </div>

        </div>
        
        {/* Certificate Category Filters */}
        <div className="cert-filters">
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'all' ? 'active' : ''}`}
            onClick={() => setCertFilter('all')}
          >
            <i className="fa-solid fa-layer-group"></i> All Credentials
            <span className="filter-count">7</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'qa' ? 'active' : ''}`}
            onClick={() => setCertFilter('qa')}
          >
            <i className="fa-solid fa-vial-circle-check"></i> QA & Testing
            <span className="filter-count">2</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'cloud' ? 'active' : ''}`}
            onClick={() => setCertFilter('cloud')}
          >
            <i className="fa-solid fa-cloud"></i> Cloud & Security
            <span className="filter-count">2</span>
          </button>
          <button 
            type="button"
            className={`cert-filter-btn ${certFilter === 'dev-ai' ? 'active' : ''}`}
            onClick={() => setCertFilter('dev-ai')}
          >
            <i className="fa-solid fa-laptop-code"></i> Engineering & AI
            <span className="filter-count">3</span>
          </button>
        </div>

        <div className="certs-grid certs-grid-all">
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

        <Pager page={page} pageCount={pageCount} total={filteredCerts.length} pageSize={pageSize} onChange={setPage} label="certificates" />

      </motion.section>
    </>
  );
}
