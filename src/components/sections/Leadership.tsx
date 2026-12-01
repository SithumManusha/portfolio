import { motion } from 'framer-motion';
import { leadershipActivities } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

export function Leadership() {
  const { theme, leadershipStartIndex, setLeadershipStartIndex, handleCardMouseMove, handleCardMouseLeave, maxLeadershipStart, visibleLeadership, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Leadership & Extracurricular Activities Section */}
      <motion.section 
        className="leadership-section" 
        id="leadership"
        variants={sectionVariants} 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.1 }}
        style={{
          position: 'relative',
          padding: '90px 24px 80px',
          backgroundImage: theme === 'light'
            ? 'linear-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.035) 1px, transparent 1px)'
            : 'linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      >
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'flex-end', 
          flexWrap: 'wrap', 
          gap: '20px', 
          marginBottom: '28px', 
          maxWidth: '1200px', 
          margin: '0 auto 28px auto' 
        }}>
          <div>
            <span className="section-eyebrow" style={{ marginBottom: '8px' }}>// 05 &bull; COMMUNITY &amp; SERVICE</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Leadership &amp; Extracurricular Activities</h2>
            <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '640px' }}>
              University organizing committees, volunteer initiatives, faculty media, and youth legal advocacy forums.
            </p>
          </div>

          {/* Carousel Slider Controls if items > 3 */}
          {leadershipActivities.length > 3 && (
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
                {String(leadershipStartIndex + 1).padStart(2, '0')} - {String(Math.min(leadershipStartIndex + 3, leadershipActivities.length)).padStart(2, '0')} / {String(leadershipActivities.length).padStart(2, '0')}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  type="button"
                  aria-label="Previous leadership activities"
                  onClick={() => setLeadershipStartIndex(prev => (prev > 0 ? prev - 1 : maxLeadershipStart))}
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
                  aria-label="Next leadership activities"
                  onClick={() => setLeadershipStartIndex(prev => (prev < maxLeadershipStart ? prev + 1 : 0))}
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
                    e.currentTarget.style.transform = 'scale(1.06)';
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

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '24px',
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {visibleLeadership.map(org => (
            <motion.div 
              key={org.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ 
                padding: '28px 24px',
                display: 'flex', 
                flexDirection: 'column',
                borderRadius: '18px',
                border: theme === 'light' ? '1px solid var(--card-border)' : '1px solid var(--card-border)',
                background: theme === 'light' ? '#ffffff' : 'var(--surface-raised)',
                position: 'relative',
                boxShadow: theme === 'light' 
                  ? '0 8px 24px rgba(var(--primary-rgb), 0.04)' 
                  : '0 10px 30px rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(16px)'
              }}
            >
              {/* Card Header: Icon Box + Organization Name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '22px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: theme === 'light' ? 'var(--bg-secondary)' : 'var(--surface-raised)',
                  border: theme === 'light' ? '1px solid var(--card-border)' : '1px solid var(--card-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: theme === 'light' ? 'var(--primary-color)' : 'var(--primary-color)',
                  fontSize: '1.1rem',
                  flexShrink: 0
                }}>
                  <i className={org.icon}></i>
                </div>
                <h3 style={{
                  margin: 0,
                  fontSize: '1.12rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.3px'
                }}>
                  {org.name}
                </h3>
              </div>

              {/* Vertical Timeline */}
              <div style={{ position: 'relative', paddingLeft: '24px', flex: 1 }}>
                {/* Connecting Line */}
                <div style={{
                  position: 'absolute',
                  left: '4px',
                  top: '10px',
                  bottom: org.roles.length > 1 ? '16px' : '10px',
                  width: '2px',
                  background: theme === 'light' ? 'var(--card-border)' : 'var(--card-border)'
                }} />

                {org.roles.map((r, rIdx) => (
                  <div key={rIdx} style={{ position: 'relative', marginBottom: rIdx === org.roles.length - 1 ? '0' : '20px' }}>
                    {/* Dot */}
                    <div style={{
                      position: 'absolute',
                      left: '-24px',
                      top: '5px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: r.active ? '#10b981' : (theme === 'light' ? '#cbd5e1' : '#52525b'),
                      boxShadow: r.active ? '0 0 10px rgba(16, 185, 129, 0.8)' : 'none',
                      border: r.active ? 'none' : '2px solid var(--card-bg)',
                      animation: r.active ? 'pulseGlow 2.5s infinite ease-in-out' : 'none'
                    }} />

                    {/* Role Title */}
                    <h4 style={{
                      margin: '0 0 4px 0',
                      fontSize: '0.98rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)'
                    }}>
                      {r.title}
                    </h4>

                    {/* Period / Term */}
                    <div style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      fontFamily: 'ui-monospace, monospace',
                      textTransform: 'uppercase',
                      color: theme === 'light' ? '#64748b' : '#71717a',
                      marginBottom: r.desc ? '6px' : '0'
                    }}>
                      {r.period}
                    </div>

                    {/* Description */}
                    {r.desc && (
                      <p style={{
                        margin: 0,
                        fontSize: '0.82rem',
                        lineHeight: 1.55,
                        color: 'var(--text-secondary)'
                      }}>
                        {r.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Event Volunteering / Initiatives Sub-Section */}
              {org.volunteering && (
                <div style={{
                  marginTop: '20px',
                  paddingTop: '16px',
                  borderTop: theme === 'light' ? '1px dashed var(--card-border)' : '1px dashed var(--card-border)'
                }}>
                  <div style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--primary-color)',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginBottom: '12px'
                  }}>
                    <i className="fa-regular fa-calendar"></i> {org.volunteering.title}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {org.volunteering.items.map((item, itemIdx) => (
                      <span key={itemIdx} style={{
                        fontSize: '0.74rem',
                        fontWeight: 500,
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: theme === 'light' ? 'var(--bg-secondary)' : 'var(--surface-raised)',
                        border: theme === 'light' ? '1px solid var(--card-border)' : '1px solid var(--card-border)',
                        color: theme === 'light' ? '#334155' : '#cbd5e1',
                        letterSpacing: '0.2px',
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>
    </>
  );
}
