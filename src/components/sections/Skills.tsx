import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { marqueeSkillsRow1, marqueeSkillsRow2, projectsData, skillsCategories, skillsMetrics } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';
import { projectsUsing } from '../../lib/skillMatch';

/** Base skills that sit under every web project rather than being tagged on one. */
const FOUNDATION = new Set(['JavaScript', 'HTML5', 'CSS3', 'SQL']);

export function Skills() {
  const { sectionVariants, setActiveProjectId } = usePortfolio();
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const usage = useMemo(() => {
    const map = new Map<string, typeof projectsData>();
    skillsCategories.forEach(c => c.skills.forEach(s => map.set(s.name, projectsUsing(s.name, projectsData))));
    return map;
  }, []);
  const activeProjects = activeSkill ? usage.get(activeSkill) ?? [] : [];
  return (
    <>
      {/* Technical Stack Section */}
      <motion.section className="skills" id="skills"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
      >
        <div className="section-header-editorial" style={{ marginBottom: '24px' }}>
          <span className="section-eyebrow" style={{ marginBottom: '8px' }}>// TECHNICAL CAPABILITIES</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Technical Stack &amp; Skills</h2>
          <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '680px' }}>
            Technologies I have used to build and test full-stack apps, backend APIs, and automated test pipelines.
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

        {/* GitHub repositories */}
        <div className="gh-repos-link">
          <a href="https://github.com/SithumManusha?tab=repositories" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <i className="fa-brands fa-github"></i> View repositories <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>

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

        {/* Deep-Dive Skill Domains: every category visible at once */}
        <div style={{ margin: '28px 0 16px 0' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.3px' }}>
            Deep-Dive Skill Domains
          </h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
            Hover or tap a skill to see which of my projects use it
          </p>
        </div>

        <div className="skills-grid skills-grid-all">
          {skillsCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
              className="tech-category-box"
            >
              <div className="tech-category-header">
                <div className="tech-category-icon-box">
                  <i className={category.icon}></i>
                </div>
                <h3 className="tech-category-title">{category.title}</h3>
              </div>
              <div className="tech-pills-row">
                {category.skills.map(skill => {
                  const count = usage.get(skill.name)?.length ?? 0;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`tech-pill-badge skill-link ${activeSkill === skill.name ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveSkill(skill.name)}
                      onFocus={() => setActiveSkill(skill.name)}
                      onClick={() => setActiveSkill(skill.name)}
                      aria-pressed={activeSkill === skill.name}
                    >
                      <i className={skill.icon} style={{ color: skill.color || 'var(--primary-color)' }}></i> {skill.name}
                      {count > 0 && <span className="skill-count">{count}</span>}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <div className={`skill-usage ${activeSkill ? 'is-open' : ''}`} aria-live="polite">
          {activeSkill ? (
            <>
              <span className="skill-usage-label">
                <b>{activeSkill}</b> {activeProjects.length ? `is used in ${activeProjects.length} project${activeProjects.length > 1 ? 's' : ''}:` : FOUNDATION.has(activeSkill) ? 'is the base under all of my web projects.' : 'is not tagged on a featured project here.'}
              </span>
              <span className="skill-usage-list">
                {activeProjects.map(p => (
                  <button key={p.id} type="button" className="skill-usage-chip" onClick={() => setActiveProjectId(p.detailsId)}>
                    {p.title} <i className="fa-solid fa-arrow-right" />
                  </button>
                ))}
              </span>
            </>
          ) : (
            <span className="skill-usage-label">Pick a skill above to see where it shows up.</span>
          )}
        </div>
      </motion.section>
    </>
  );
}
