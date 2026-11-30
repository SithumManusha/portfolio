import { ProjectQuickJump } from '../features/ProjectQuickJump';
import { motion, AnimatePresence } from 'framer-motion';
import { TiltCard } from '../TiltCard';
import { projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

export function Projects() {
  const { theme, setActiveProjectId, projectSlideIndex, setProjectSlideIndex, isPlayingQaVideo, setIsPlayingQaVideo, sectionVariants } = usePortfolio();
  return (
    <>
      {/* Featured Projects Section */}
      <motion.section className="projects" id="projects"
        variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
        style={{ maxWidth: '1280px', margin: '0 auto', padding: '90px 24px 80px' }}
      >
        {/* Header with Title and Slide Navigation Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: '36px'
        }}>
          <div>
            <span className="section-eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
              // 04 &bull; FEATURED ENGINEERING WORK
            </span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>
              Featured Projects
            </h2>
            <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
            <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '640px' }}>
              Production-grade systems and enterprise applications built with offline-first synchronization, ACID database persistence, and automated test coverage.
            </p>
          </div>

          {/* Slide Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{
              fontFamily: 'monospace',
              fontSize: '0.95rem',
              fontWeight: 700,
              color: 'var(--text-secondary)',
              letterSpacing: '1px'
            }}>
              {String(projectSlideIndex + 1).padStart(2, '0')} / {String(projectsData.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => {
                setProjectSlideIndex(prev => (prev - 1 + projectsData.length) % projectsData.length);
                setIsPlayingQaVideo(false);
              }}
              aria-label="Previous Project"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: theme === 'light' ? '1px solid #cbd5e1' : '1px solid var(--line-strong)',
                background: theme === 'light' ? '#ffffff' : 'var(--surface)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: theme === 'light' ? '0 2px 8px rgba(0,0,0,0.06)' : '0 4px 12px rgba(0,0,0,0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-color)';
                e.currentTarget.style.transform = 'translateX(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = theme === 'light' ? '#cbd5e1' : 'var(--line-strong)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
            <button
              onClick={() => {
                setProjectSlideIndex(prev => (prev + 1) % projectsData.length);
                setIsPlayingQaVideo(false);
              }}
              aria-label="Next Project"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: theme === 'light' ? '1px solid #cbd5e1' : '1px solid var(--line-strong)',
                background: theme === 'light' ? '#ffffff' : 'var(--surface)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                boxShadow: theme === 'light' ? '0 2px 8px rgba(0,0,0,0.06)' : '0 4px 12px rgba(0,0,0,0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-color)';
                e.currentTarget.style.transform = 'translateX(2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = theme === 'light' ? '#cbd5e1' : 'var(--line-strong)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* Quick-jump bar: all 7 systems visible at once */}
        <ProjectQuickJump />

        {/* Active Featured Project Card (Carousel Slide with 3D Tilt Physics) */}
        <AnimatePresence mode="wait">
          {(() => {
            const currentProj = projectsData[projectSlideIndex];
            return (
              <TiltCard
                key={currentProj.id}
                tiltMaxAngle={4}
                scale={1.008}
                glowColor={theme === 'light' ? 'rgba(var(--primary-rgb), 0.12)' : 'rgba(var(--primary-rgb), 0.22)'}
                style={{ width: '100%', borderRadius: '20px' }}
              >
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="project-card glass-card"
                style={{
                  borderRadius: '20px',
                  border: theme === 'light' ? '1px solid var(--card-border)' : '1px solid var(--card-border)',
                  background: theme === 'light' ? '#ffffff' : '#111726',
                  overflow: 'hidden',
                  boxShadow: theme === 'light' ? '0 12px 35px rgba(0,0,0,0.06)' : '0 18px 45px rgba(0,0,0,0.45)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  minHeight: '440px'
                }}
              >
                {/* Left Column: macOS Browser Mockup Frame & 3D Isometric View */}
                <div style={{
                  position: 'relative',
                  background: theme === 'light' ? '#0f172a' : '#080c14',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRight: theme === 'light' ? '1px solid #e2e8f0' : '1px solid #1e293b'
                }}>
                  {/* macOS Browser Window Header */}
                  <div className="browser-mockup-header">
                    <div className="browser-mockup-dots">
                      <span className="browser-dot browser-dot-red"></span>
                      <span className="browser-dot browser-dot-yellow"></span>
                      <span className="browser-dot browser-dot-green"></span>
                    </div>
                    <div className="browser-mockup-url-bar">
                      <i className="fa-solid fa-lock" style={{ fontSize: '0.62rem', color: '#10b981' }}></i>
                      <span>
                        {currentProj.id === 'ryzera' ? 'pos-system-pos-web-app.vercel.app' :
                         currentProj.id === 'ledgerly' ? 'ledgerly-nine-rust.vercel.app' :
                         currentProj.id === 'careerflow' ? 'careerflow-pink.vercel.app' :
                         currentProj.id === 'pulse-ai' ? 'pulse-ai-blog-engine.azurewebsites.net' :
                         currentProj.id === 'swiftdrop' ? 'github.com/RJSoori/SwiftDrop' :
                         currentProj.id === 'automation-qa' ? 'github.com/SithumManusha/AutomationExercise-Playwright-TS' :
                         'github.com/SithumManusha/robotic-sorting-system'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: theme === 'light' ? '#94a3b8' : '#64748b', fontSize: '0.72rem' }}>
                      <i className="fa-solid fa-shield-halved" title="SSL Secured"></i>
                      <i className="fa-solid fa-arrow-rotate-right" title="Live Sync Active"></i>
                    </div>
                  </div>

                  {/* Top Live Engineering Badge */}
                  <div style={{
                    position: 'absolute',
                    top: '52px',
                    left: '16px',
                    zIndex: 3,
                    background: 'rgba(10, 15, 30, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: '20px',
                    padding: '4px 12px',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: '#f8fafc',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                  }}>
                    <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                    {currentProj.id === 'robotic-sorting' ? 'Mechatronics & Embedded Architecture' :
                     currentProj.id === 'pulse-ai' ? 'Generative AI & MVC Architecture' :
                     currentProj.id === 'swiftdrop' ? 'Enterprise Microservices & Cloud' :
                     currentProj.id === 'automation-qa' ? 'E2E & REST API Test Automation Framework' : 'Enterprise Architecture'}
                  </div>

                  {/* Aspect Video Image Container */}
                  <div style={{
                    flex: 1,
                    width: '100%',
                    minHeight: '320px',
                    aspectRatio: '16 / 9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px 16px 40px 16px',
                    background: 'radial-gradient(circle at center, rgba(37,99,235,0.09) 0%, transparent 70%)'
                  }}>
                    {currentProj.id === 'automation-qa' ? (
                      isPlayingQaVideo ? (
                        <video
                          autoPlay
                          controls
                          playsInline
                          poster="/playwright_demo_thumbnail.png"
                          style={{
                            width: '100%',
                            height: '100%',
                            maxHeight: '380px',
                            objectFit: 'contain',
                            borderRadius: '12px',
                            boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                            background: '#000'
                          }}
                        >
                          <source src="/playwright_e2e_full_showcase_extended.mp4" type="video/mp4" />
                          <source src="/playwright_e2e_full_showcase_extended.webm" type="video/webm" />
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <div
                          onClick={() => setIsPlayingQaVideo(true)}
                          style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            maxHeight: '380px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                          }}
                        >
                          <img
                            src={currentProj.image}
                            alt={currentProj.alt}
                            style={{
                              width: '100%',
                              height: '100%',
                              maxHeight: '380px',
                              objectFit: 'contain',
                              borderRadius: '12px',
                              boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                              transition: 'transform 0.4s ease'
                            }}
                          />
                          {/* Center Play Button Overlay */}
                          <div
                            style={{
                              position: 'absolute',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '12px 22px',
                              borderRadius: '30px',
                              background: 'rgba(15, 23, 42, 0.9)',
                              backdropFilter: 'blur(10px)',
                              border: '1.5px solid rgba(16, 185, 129, 0.6)',
                              color: '#ffffff',
                              fontWeight: 700,
                              fontSize: '0.92rem',
                              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.5), 0 0 20px rgba(16, 185, 129, 0.4)',
                              transition: 'transform 0.25s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.transform = 'scale(1.08)';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.transform = 'scale(1)';
                            }}
                          >
                            <span style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              background: '#10b981',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#fff',
                              fontSize: '0.85rem',
                              paddingLeft: '2px'
                            }}>
                              <i className="fa-solid fa-play"></i>
                            </span>
                            <span>Click to Watch 25s Demo</span>
                          </div>
                        </div>
                      )
                    ) : (
                      <img
                        src={currentProj.image}
                        alt={currentProj.alt}
                        style={{
                          width: '100%',
                          height: '100%',
                          maxHeight: '380px',
                          objectFit: 'contain',
                          borderRadius: '12px',
                          boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
                          transition: 'transform 0.4s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.02)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                        }}
                      />
                    )}
                  </div>

                  {/* Feature Badges Overlay Bar at the bottom of media */}
                  <div style={{
                    position: 'absolute',
                    bottom: '14px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '8px',
                    flexWrap: 'wrap',
                    zIndex: 3
                  }}>
                    {currentProj.featurePills.map((pill, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: 'rgba(10, 15, 30, 0.88)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(59, 130, 246, 0.35)',
                          borderRadius: '6px',
                          padding: '4px 10px',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          color: '#60a5fa',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          letterSpacing: '0.4px'
                        }}
                      >
                        <i className={pill.icon}></i> {pill.text}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Project Details & Action Buttons */}
                <div style={{
                  padding: '36px 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '20px'
                }}>
                  <div>
                    {/* Category Eyebrow & Team Badge */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <span style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        color: 'var(--primary-color)'
                      }}>
                        {currentProj.category}
                      </span>
                      {currentProj.teamBadge && (
                        <span className={`project-team-badge ${currentProj.teamBadge.type}`}>
                          <i className={currentProj.teamBadge.type === 'duo' ? "fa-solid fa-users" : "fa-solid fa-user"}></i>
                          {currentProj.teamBadge.label}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 style={{
                      fontSize: '1.9rem',
                      fontWeight: 800,
                      color: 'var(--text-primary)',
                      marginBottom: '14px',
                      letterSpacing: '-0.5px'
                    }}>
                      {currentProj.title}
                    </h3>

                    {/* Description */}
                    <p style={{
                      fontSize: '0.96rem',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary)',
                      marginBottom: '14px'
                    }}>
                      {currentProj.desc}
                    </p>

                    {/* My Direct Contributions Box (for group projects only) */}
                    {currentProj.myContributions && currentProj.myContributions.length > 0 && (
                      <div className="project-cv-highlights-box">
                        <div className="cv-highlights-header">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <i className="fa-solid fa-crown" style={{ color: '#10b981' }}></i>
                            <span>{currentProj.teamBadge?.type === 'solo' ? 'CORE ARCHITECTURAL HIGHLIGHTS' : 'MY CORE SUBSYSTEM & DIRECT CONTRIBUTIONS'}</span>
                          </div>
                          {currentProj.teamBadge?.role && (
                            <span className="cv-highlights-role-badge">
                              {currentProj.teamBadge.role}
                            </span>
                          )}
                        </div>
                        <ul className="cv-highlights-list">
                          {currentProj.myContributions.map((hl, hlIdx) => {
                            const colonIndex = hl.indexOf(':');
                            const hasPrefix = colonIndex !== -1;
                            const prefix = hasPrefix ? hl.slice(0, colonIndex + 1) : '';
                            const rest = hasPrefix ? hl.slice(colonIndex + 1) : hl;

                            return (
                              <li key={hlIdx} className="cv-highlight-item">
                                <i className="fa-solid fa-circle-check"></i>
                                <span>
                                  {hasPrefix && <strong style={{ color: 'var(--text-primary)', marginRight: '5px' }}>{prefix}</strong>}
                                  {rest}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}

                    {/* Tech Badges */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '7px',
                      marginBottom: '20px'
                    }}>
                      {currentProj.tags.map(tag => (
                        <span
                          key={tag}
                          className="project-tag"
                          style={{
                            padding: '4px 11px',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            borderRadius: '6px'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons Row */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    paddingTop: '16px',
                    borderTop: theme === 'light' ? '1px solid #e2e8f0' : '1px solid #1e293b'
                  }}>
                    {currentProj.id === 'automation-qa' ? (
                      <button
                        onClick={() => setIsPlayingQaVideo(prev => !prev)}
                        className="btn btn-primary cursor-pointer"
                        style={{ padding: '9px 20px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                      >
                        <i className={`fa-solid ${isPlayingQaVideo ? 'fa-pause' : 'fa-circle-play'}`}></i>
                        {isPlayingQaVideo ? 'Pause Video' : 'Watch Execution Video'}
                      </button>
                    ) : currentProj.liveUrl ? (
                      <a
                        href={currentProj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        style={{ padding: '9px 20px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                      >
                        <i className="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
                      </a>
                    ) : null}

                    <a
                      href={currentProj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ padding: '9px 18px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-brands fa-github"></i> GitHub Repo
                    </a>

                    <button
                      onClick={() => setActiveProjectId(currentProj.detailsId)}
                      className="btn btn-secondary cursor-pointer"
                      style={{ padding: '9px 18px', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <i className="fa-solid fa-circle-info"></i> Project Details
                    </button>
                  </div>
                </div>
              </motion.div>
              </TiltCard>
            );
          })()}
        </AnimatePresence>

        {/* Bottom Carousel Pill Dots Indicator */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          marginTop: '32px'
        }}>
          {projectsData.map((proj, idx) => {
            const isActive = idx === projectSlideIndex;
            return (
              <button
                key={proj.id}
                onClick={() => {
                  setProjectSlideIndex(idx);
                  setIsPlayingQaVideo(false);
                }}
                aria-label={`Jump to project ${proj.title}`}
                style={{
                  width: isActive ? '34px' : '10px',
                  height: '8px',
                  borderRadius: '4px',
                  background: isActive ? 'var(--primary-color)' : (theme === 'light' ? '#cbd5e1' : 'var(--card-border)'),
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />
            );
          })}
        </div>
      </motion.section>
    </>
  );
}
