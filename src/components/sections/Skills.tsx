import { GitHubTelemetry } from '../features/GitHubTelemetry';
import { motion } from 'framer-motion';
import { marqueeSkillsRow1, marqueeSkillsRow2, skillsCategories, skillsMetrics } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

export function Skills() {
  const { skillsStartIndex, setSkillsStartIndex, maxSkillsStart, visibleSkills, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Technical Stack Section */}
      <motion.section className="skills" id="skills"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-header-editorial" style={{ marginBottom: '24px' }}>
          <span className="section-eyebrow" style={{ marginBottom: '8px' }}>// 02 &bull; TECHNICAL CAPABILITIES</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Technical Stack &amp; Skills</h2>
          <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '680px' }}>
            Production-grade technologies across full-stack development, distributed backend APIs, and automated test pipelines.
          </p>
        </div>

        {/* Skills Summary Metrics Bar */}
        <div className="skills-metrics-grid">
          {skillsMetrics.map((metric, idx) => (
            <div key={idx} className="skills-metric-card glass-card">
              <div className="skills-metric-icon">
                <i className={metric.icon}></i>
              </div>
              <div>
                <div className="skills-metric-num">{metric.num}</div>
                <div className="skills-metric-label">{metric.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{metric.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Live GitHub proof-of-work */}
        <GitHubTelemetry />

        {/* Infinite Dual-Direction Tech Marquee */}
        <div className="infinite-marquee-wrapper">
          {/* Row 1 - Scrolling Left */}
          <div className="marquee-track-container">
            <div className="marquee-track-left">
              {[...marqueeSkillsRow1, ...marqueeSkillsRow1].map((skill, idx) => (
                <div key={`m1-${idx}`} className="marquee-pill">
                  <span className="marquee-pill-dot" style={{ background: skill.color }}></span>
                  <span>{skill.name}</span>
                  <span className="marquee-pill-tag">{skill.tag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 - Scrolling Right */}
          <div className="marquee-track-container">
            <div className="marquee-track-right">
              {[...marqueeSkillsRow2, ...marqueeSkillsRow2].map((skill, idx) => (
                <div key={`m2-${idx}`} className="marquee-pill">
                  <span className="marquee-pill-dot" style={{ background: skill.color }}></span>
                  <span>{skill.name}</span>
                  <span className="marquee-pill-tag">{skill.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Deep-Dive Skill Domains Header & Carousel Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px', margin: '28px 0 16px 0' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.3px' }}>
              Deep-Dive Skill Domains
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
              Explore comprehensive tooling, frameworks, and database proficiencies
            </p>
          </div>

          {/* Carousel Slider Controls if items > 3 */}
          {skillsCategories.length > 3 && (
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
                {String(skillsStartIndex + 1).padStart(2, '0')} - {String(Math.min(skillsStartIndex + 3, skillsCategories.length)).padStart(2, '0')} / {String(skillsCategories.length).padStart(2, '0')}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  type="button"
                  aria-label="Previous skill categories"
                  onClick={() => setSkillsStartIndex(prev => (prev > 0 ? prev - 1 : maxSkillsStart))}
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
                  aria-label="Next skill categories"
                  onClick={() => setSkillsStartIndex(prev => (prev < maxSkillsStart ? prev + 1 : 0))}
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
        
        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {visibleSkills.map(category => (
            <motion.div 
              key={category.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="tech-category-box"
            >
              <div className="tech-category-header">
                <div className="tech-category-icon-box">
                  <i className={category.icon}></i>
                </div>
                <h3 className="tech-category-title">{category.title}</h3>
              </div>
              <div className="tech-pills-row">
                {category.skills.map(skill => (
                  <span key={skill.name} className="tech-pill-badge">
                    <i className={skill.icon} style={{ color: skill.color || 'var(--primary-color)' }}></i> {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination Dots Indicator if > 3 */}
        {skillsCategories.length > 3 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '28px' }}>
            {Array.from({ length: maxSkillsStart + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Jump to skill set ${idx + 1}`}
                onClick={() => setSkillsStartIndex(idx)}
                style={{
                  width: skillsStartIndex === idx ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  background: skillsStartIndex === idx ? 'var(--primary-color)' : 'var(--card-border)',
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
