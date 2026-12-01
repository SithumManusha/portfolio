import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export function Education() {
  const { handleCardMouseMove, handleCardMouseLeave, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Education Section */}
      <motion.section className="education" id="education"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}
      >
        <div className="section-header-editorial">
          <span className="section-eyebrow">// 01 &bull; ACADEMIC FOUNDATIONS</span>
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">My academic foundations and degrees currently in progress.</p>
          <div className="section-accent-bar"></div>
        </div>
        
        <div className="edu-grid">
          {/* UOM Card */}
          <div 
            className="edu-card glass-card uom-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className="edu-head">
              <div className="edu-logo">
                <img loading="lazy" decoding="async" src="/uom_logo.webp" alt="University of Moratuwa Logo" />
              </div>
              <div className="edu-head-copy">
                <span className="edu-kicker">3rd-Year Undergraduate Degree &bull; University of Moratuwa</span>
                <h3 className="edu-degree">B.Sc. (Hons) in Information Technology &amp; Management</h3>
                <p className="edu-org">University of Moratuwa (UOM)</p>
              </div>
            </div>
            <div className="edu-meta">
              <span>2024 - Present (3rd Year)</span>
              <span>CGPA: 3.23 / 4.0</span>
            </div>
          </div>

          {/* OUSL Card */}
          <div 
            className="edu-card glass-card ousl-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className="edu-head">
              <div className="edu-logo">
                <img loading="lazy" decoding="async" src="/ousl_logo.webp" alt="Open University of Sri Lanka Logo" />
              </div>
              <div className="edu-head-copy">
                <span className="edu-kicker">Undergraduate Law Degree</span>
                <h3 className="edu-degree">Bachelor of Laws Honours Degree Programme (LL.B.)</h3>
                <p className="edu-org">Open University of Sri Lanka (OUSL)</p>
              </div>
            </div>
            <div className="edu-meta">
              <span>2025 - Present</span>
            </div>
          </div>

          {/* Vaz College Card */}
          <div 
            className="edu-card glass-card school-card"
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            <div className="edu-head">
              <div className="edu-logo">
                <img loading="lazy" decoding="async" src="/vaz_logo.ico" alt="St. Joseph's Vaz College Logo" />
              </div>
              <div className="edu-head-copy">
                <span className="edu-kicker">Secondary &amp; High School Education</span>
                <h3 className="edu-degree">G.C.E. Advanced Level &amp; Ordinary Level</h3>
                <p className="edu-org">St. Joseph's Vaz College, Wennappuwa</p>
              </div>
            </div>
            <div className="edu-meta">
              <span>2009 - 2022</span>
              <span>A/L (2 A's &amp; 1 B) &bull; O/L (8 A's &amp; 1 B)</span>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
}
