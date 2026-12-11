import { motion, AnimatePresence } from 'framer-motion';
import { projectDetailsData, bugAuditsData } from '../../data';
import { ArchitectureFlow } from '../features/ArchitectureFlow';
import { usePortfolio } from '../../context/PortfolioContext';

export function ProjectModal() {
  const { theme, activeProjectId, setActiveProjectId, setActiveBugAuditId } = usePortfolio();
  return (
    <>
      {/* ==========================================
           PROJECT DETAIL MODAL
           ========================================== */}
      <AnimatePresence>
      {activeProjectId && (() => {
        const project = projectDetailsData[activeProjectId];
        if (!project) return null;
        return (
          <motion.div
            className="project-modal active" id="project-modal"
            onClick={(e) => e.target === e.currentTarget && setActiveProjectId(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="project-modal-content glass-card"
              style={{ maxWidth: '820px' }}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <button className="project-modal-close" id="project-modal-close" onClick={() => setActiveProjectId(null)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
              <div className="project-modal-body" id="project-modal-body">
                {activeProjectId === 'careerflow' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          CareerFlow
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-color)', fontWeight: 600, lineHeight: 1.4 }}>
                          Full-Stack ATS Resume Analyzer &amp; Mock Interview Platform (Individual Project &bull; 2025 – 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://careerflow-pink.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-solid fa-rocket" style={{ marginRight: '6px' }}></i> Live Demo
                        </a>
                        <a href="https://github.com/SithumManusha/careerflow" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "Java 21",
                        "Spring Boot 3",
                        "Python 3.12",
                        "FastAPI",
                        "Next.js 14",
                        "Google Gemini API",
                        "Scikit-learn",
                        "PostgreSQL",
                        "Docker",
                        "GitHub Actions",
                        "JUnit 5",
                        "Pytest"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(var(--primary-rgb), 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.35)' : '1px solid rgba(var(--primary-rgb), 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    {/* Architecture & Overview */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> Architecture &amp; System Design
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '22px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        Candidate rejection in technical recruitment frequently stems from automated Applicant Tracking Systems (ATS) filtering out resumes before human recruiters see them. To address this, I built <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>CareerFlow</strong>—a full-stack ATS resume analyzer and mock interview platform with a decoupled microservices backend providing 0–100% job match scoring, bullet rewrite suggestions, and interactive 5-round technical mock interviews.
                      </p>
                      <p style={{ margin: 0 }}>
                        The core gateway is built in <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Java 21 and Spring Boot 3</strong>, featuring token-bucket rate limiting (10 req/min), OpenAPI/Swagger documentation, and persistent storage on <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>PostgreSQL</strong>.
                      </p>
                      <p style={{ margin: 0 }}>
                        Resume analysis and interview evaluation run in an asynchronous <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Python 3.12 FastAPI</strong> worker using <code style={{ background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.84rem', fontFamily: 'monospace', color: theme === 'light' ? '#059669' : '#a7f3d0' }}>Scikit-learn</code> TF-IDF vectorization &amp; Cosine Similarity alongside the <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Google Gemini API</strong> for STAR-rubric mock interview evaluation. The <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Next.js 14</strong> frontend connects to a multi-stage <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Docker &amp; GitHub Actions CI/CD</strong> pipeline verified by <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>26 automated tests (JUnit 5 &amp; Pytest)</strong>.
                      </p>
                    </div>

                    <ArchitectureFlow projectId="careerflow" />
                    {/* Key Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--primary-color)' }}></i> Key Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "🎯", title: "Dual-Scoring ATS Resume Audit Engine", desc: "Computes 0–100% job match scores and bullet rewrite suggestions using Scikit-learn TF-IDF vectorization & Cosine Similarity" },
                        { icon: "🤖", title: "5-Round Technical Mock Interview Simulator", desc: "Uses the Google Gemini API to evaluate candidate answers against structured STAR rubrics with follow-up feedback" },
                        { icon: "📝", title: "1-Page ATS CV Builder", desc: "Single-column resume editor with A4 overflow checks and Google XYZ bullet rewrite suggestions" },
                        { icon: "🛡️", title: "Java 21 Spring Boot 3 Gateway", desc: "Decoupled API gateway with token-bucket rate limiting (10 req/min), Swagger docs, and PostgreSQL persistence" },
                        { icon: "🐳", title: "Multi-Stage Docker & GitHub Actions CI/CD", desc: "Automated container builds, test gates, and cloud deployment across Vercel and Render" },
                        { icon: "🧪", title: "26 Automated Tests", desc: "Automated unit and integration coverage across JUnit 5 and Pytest" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'ledgerly' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Ledgerly
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-color)', fontWeight: 600, lineHeight: 1.4 }}>
                          Personal Finance Analytics &amp; Collaborative Ledger (Individual Project &bull; 2025 – 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://ledgerly-nine-rust.vercel.app" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-solid fa-rocket" style={{ marginRight: '6px' }}></i> Live Demo
                        </a>
                        <a href="https://github.com/SithumManusha/Ledgerly" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "React",
                        "TypeScript",
                        "Node.js",
                        "Express",
                        "PostgreSQL",
                        "Drizzle ORM",
                        "OpenAI API",
                        "SSE",
                        "Recharts",
                        "Vitest (68 Tests)",
                        "Render"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(var(--primary-rgb), 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.35)' : '1px solid rgba(var(--primary-rgb), 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    {/* Architecture & Overview */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> Architecture &amp; System Overview
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '22px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        Managing personal budgets and splitting shared expenses across roommates or group trips often leads to tangled debts and spreadsheet errors. <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Ledgerly</strong> is a personal finance analytics platform and collaborative ledger built with end-to-end TypeScript type safety across React, Node.js, Express, PostgreSQL, and Drizzle ORM.
                      </p>
                      <p style={{ margin: 0 }}>
                        It features an <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>algorithmic financial health scoring engine (0–100 scale)</strong> with spending velocity anomaly detection and <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>automated budget limit alerts</strong>, paired with an interactive <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Recharts runway simulator</strong> to model discretionary spending cuts and major purchases across comparative 6-month cash-flow curves.
                      </p>
                      <p style={{ margin: 0 }}>
                        For shared expenses, Ledgerly implements multi-party debt simplification via a <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Greedy Two-Pointer algorithm across 4 split models (Equal, Percentage, Exact, Occupancy Days)</strong> with real-time <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>SSE alerts and PDF settlement exports</strong>, backed by JWT authentication (HttpOnly cookies, bcrypt hashing, and login rate limiting) and <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>68 automated unit/integration tests (Vitest)</strong>.
                      </p>
                    </div>

                    <ArchitectureFlow projectId="ledgerly" />
                    {/* Key Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--primary-color)' }}></i> Key Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                      {[
                        { icon: "🧠", title: "Financial Health Scoring & Anomaly Detection", desc: "0–100 financial health score with spending velocity anomaly detection and automated budget limit alerts" },
                        { icon: "🎛️", title: "Interactive Recharts Runway Simulator", desc: "Models discretionary spending cuts and major purchases across comparative 6-month cash-flow curves" },
                        { icon: "🧮", title: "Greedy Two-Pointer Debt Simplification", desc: "Minimizes multi-party transfers across 4 split models (Equal, Percentage, Exact, Occupancy Days)" },
                        { icon: "🔔", title: "Real-Time SSE Alerts & Activity Stream", desc: "Server-Sent Events notifications for spending anomalies, group bills, and debt settlements" },
                        { icon: "📄", title: "PDF Settlement Exports", desc: "Dynamic downloadable settlement statements generated directly from backend ledger data" },
                        { icon: "🔒", title: "JWT Auth & End-to-End Type Safety", desc: "TypeScript + Drizzle ORM persistence with bcrypt password hashing, HttpOnly session cookies, and auth rate limiting" },
                        { icon: "🧪", title: "68 Automated Vitest Tests", desc: "Unit and integration test suite covering debt simplification, health scoring, session controls, and exports" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '14px', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(255, 255, 255, 0.045)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.18)' : '1px solid rgba(255, 255, 255, 0.08)', 
                          borderRadius: '12px', 
                          padding: '13px 18px',
                          boxShadow: theme === 'light' ? '0 1px 3px rgba(0,0,0,0.02)' : '0 2px 5px rgba(0,0,0,0.15)'
                        }}>
                          <div style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '8px',
                            background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(255, 255, 255, 0.05)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.2rem',
                            flexShrink: 0
                          }}>
                            {cap.icon}
                          </div>
                          <div style={{ fontSize: '0.91rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px', fontSize: '0.94rem' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'ruwanara' ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Ruwanara Royal Majestry
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-color)', fontWeight: 600, lineHeight: 1.4 }}>
                          Hotel &amp; Event Reservation Platform (Group Project &mdash; Hall Reservations &bull; 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://ruwanara-royal-majestry-backend-sigma.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-solid fa-rocket" style={{ marginRight: '6px' }}></i> Live Demo
                        </a>
                        <a href="https://github.com/Malze-26/RuwanaraRoyalMajestry" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                        </a>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {project.tags.map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(var(--primary-rgb), 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.35)' : '1px solid rgba(var(--primary-rgb), 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> Architecture &amp; System Design
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '22px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Ruwanara Royal Majestry</strong> is a hotel and event reservation platform built as a <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>University of Moratuwa</strong> 3rd-year team project. I owned the <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>wedding and conference hall module</strong> end to end.
                      </p>
                      <p style={{ margin: 0 }}>
                        The frontend uses <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>React and Tailwind CSS</strong>, and the backend is a <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Node.js + Express</strong> REST API with <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>JWT</strong> role-based access, using <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Prisma ORM</strong> on a shared <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>PostgreSQL (Neon)</strong> database, deployed on <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Vercel</strong>.
                      </p>
                      <p style={{ margin: 0 }}>
                        To prevent double bookings, availability is re-checked inside a <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>database transaction</strong> and the date is locked once the advance payment is made through <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>PayHere</strong>. The team worked in Git feature branches with pull requests reviewed into a shared dev branch.
                      </p>
                    </div>

                    <ArchitectureFlow projectId="ruwanara" />

                    <h4 style={{ margin: '18px 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--primary-color)' }}></i> Key Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "💍", title: "Hall Listings & Packages", desc: "Wedding and conference halls with Silver/Gold/Platinum per-plate packages, add-ons and live date availability" },
                        { icon: "📅", title: "Book a Hall Visit", desc: "Customers pick an auto-confirmed time slot to see a hall before reserving it" },
                        { icon: "🧑‍💼", title: "Staff Reservation Dashboard", desc: "Role-protected (JWT) dashboard where staff turn visits into reservations" },
                        { icon: "🔒", title: "No Double Bookings", desc: "Availability re-checked inside a database transaction; date locked after the PayHere advance payment" },
                        { icon: "🌿", title: "Team Git Workflow", desc: "Feature branches and reviewed pull requests into a shared dev branch, deployed on Vercel" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'pulse-ai' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Pulse AI Blog Engine
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-color)', fontWeight: 600, lineHeight: 1.4 }}>
                          Content Publishing Platform &amp; MVC Architecture (Individual Project &bull; 2025 – 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://pulse-ai-blog-engine-enh6hzeebedkgpag.eastasia-01.azurewebsites.net" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-solid fa-rocket" style={{ marginRight: '6px' }}></i> Live Demo
                        </a>
                        <a href="https://github.com/SithumManusha/pulse-ai-blog-engine" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "PHP 8",
                        "MySQL",
                        "SQLite (PDO)",
                        "Google Gemini API",
                        "Docker",
                        "GitHub Actions",
                        "CodeQL",
                        "Tailwind CSS",
                        "Web Speech API"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(var(--primary-rgb), 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.35)' : '1px solid rgba(var(--primary-rgb), 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    {/* Architecture & Overview Box (Identical 3-paragraph executive box as CareerFlow) */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> Architecture &amp; System Design
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '22px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Pulse AI Blog Engine</strong> is a <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>PHP 8 MVC</strong> content publishing platform integrating the <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Google Gemini API</strong> for one-click summaries, article drafting, and automated taxonomy tagging.
                      </p>
                      <p style={{ margin: 0 }}>
                        The backend follows a clean <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Model-View-Controller (MVC)</strong> design pattern with dedicated controllers (<code style={{ background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.84rem', fontFamily: 'monospace', color: theme === 'light' ? '#059669' : '#a7f3d0' }}>PostController, AuthController, AIController</code>) and a database layer supporting <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>MySQL and SQLite via PDO prepared statements</strong>.
                      </p>
                      <p style={{ margin: 0 }}>
                        For accessible, hands-free reading, it includes an in-browser <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Web Speech API audio narration player</strong> with variable speed controls. All endpoints are secured against SQL injection and XSS using PDO prepared statements, session-based form protection, HTML sanitization, containerized <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Docker</strong> deployment on Render, and automated <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>CodeQL scanning</strong> via GitHub Actions.
                      </p>
                    </div>

                    {/* Key Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--primary-color)' }}></i> Key Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "🧠", title: "Google Gemini API Integration", desc: "One-click article summaries, assisted article drafting, and automated taxonomy tagging" },
                        { icon: "🎧", title: "In-Browser Audio Narration Player", desc: "Accessible, hands-free article reading with variable speed controls via the Web Speech API" },
                        { icon: "🏛️", title: "Clean PHP 8 MVC Architecture", desc: "Decoupled controllers, models, and views with MySQL and SQLite (PDO) support" },
                        { icon: "🛡️", title: "SQLi & XSS Defense Controls", desc: "PDO prepared statements, session-based form protection (CSRF), and HTML sanitization" },
                        { icon: "🐳", title: "Docker & GitHub Actions CodeQL", desc: "Containerized Render deployment backed by automated CodeQL static security scanning" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'robotic-sorting' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Automated Robotic Sorting System
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--primary-color)', fontWeight: 600, lineHeight: 1.4 }}>
                          Dual-Microcontroller Mechatronic Platform, 4-DOF Articulated Arm &amp; RFID Conveyor
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://github.com/SithumManusha/robotic-sorting-system" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "Embedded C++",
                        "Arduino Mega 2560",
                        "Arduino Uno",
                        "UART Serial Bus (9600 Baud)",
                        "NEMA 17 Stepper Motors",
                        "28BYJ-48 Stepper & ULN2003",
                        "A4988 Stepper Drivers",
                        "MFRC522 RFID (SPI)",
                        "HC-SR04 Ultrasonic Sensors",
                        "TowerPro MG995 Servos",
                        "16x2 I2C LCD Display",
                        "EasyEDA PCB Design"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.1)' : 'rgba(var(--primary-rgb), 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.35)' : '1px solid rgba(var(--primary-rgb), 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    {/* Architecture & Overview */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> Architecture &amp; System Overview
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '18px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        Modern automated sorting warehouses and logistics centers require continuous, high-speed routing of parcels without bottlenecks or kinematic stalling. Single-microcontroller designs suffer from severe timing conflicts when attempting to calculate real-time multi-joint trigonometric trajectories while concurrently executing non-blocking stepper pulse routines, polling high-frequency RFID transponders, and calculating ultrasonic echo timings.
                      </p>
                      <p style={{ margin: 0 }}>
                        To eliminate these concurrency bottlenecks, we architected a <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>distributed dual-microcontroller embedded platform</strong>. An <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Arduino Uno</strong> operates as the slave kinematics engine dedicated to computing 4-DOF pick-and-place trajectories, homing sequences with physical microswitch endstops, and step-accurate gripper actuation. An <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Arduino Mega 2560</strong> serves as the master conveyor controller, coordinating A4988 high-torque stepper transport, SPI-based MFRC522 RFID item classification, 3x MG995 diverter flaps, and real-time ultrasonic bin overflow protection.
                      </p>
                    </div>

                    {/* My Key Contributions Card */}
                    <div style={{
                      background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(16, 185, 129, 0.03)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '14px',
                      padding: '20px 22px',
                      marginBottom: '22px'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '14px',
                        paddingBottom: '10px',
                        borderBottom: '1px solid rgba(16, 185, 129, 0.2)'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontWeight: 800,
                          fontSize: '0.94rem',
                          color: '#10b981',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}>
                          <i className="fa-solid fa-crown"></i>
                          <span>My Core Subsystem &amp; Direct Architectural Ownership</span>
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                          Lead Mechatronics, Firmware &amp; Circuit Engineer
                        </span>
                      </div>

                      <ul className="duo-scope-list" style={{ gap: '12px' }}>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Two-Finger Mechanical Gripper Design:</strong> Evaluated two-finger, three-finger, and suction designs; selected and engineered a two-finger mechanical gripper driven by a <strong>28BYJ-48 stepper motor</strong> for lightweight arm payload balance and precise angular step resolution.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Stepper Motor Interfacing &amp; Power Drive:</strong> Interfaced gripper mechanism with 28BYJ-48 stepper motor and <strong>ULN2003 driver module</strong> to achieve smooth motion, isolate inductive back-EMF, and deliver calibrated holding torque.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Precision C++ Firmware Calibration (<code>openGripper()</code> / <code>closeGripper()</code>):</strong> Programmed Arduino C++ stepper routines, meticulously calibrating step counts and motor speeds across varying object dimensions and surface textures to achieve <strong>98% pick-and-place precision</strong> without slipping or crushing.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Conveyor Belt Mechanical Assembly:</strong> Designed and assembled structural conveyor frame, aligned rollers and pulleys, calibrated belt tension to eliminate slipping or stalling under continuous transport load, and aligned drive motor.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Multi-Stage Kinematics &amp; Timing Synchronization:</strong> Independently bench-tested gripper kinematics, then synchronized drop timing with continuous conveyor transport to ensure smooth hand-off to the RFID classification stage.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Custom Single-Layer PCB Design (EasyEDA):</strong> Engineered custom PCB layout with <strong>1mm track/clearance specifications</strong>, decoupling motor back-EMF and preventing microcontroller logic resets from high stall currents.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Dual-Microcontroller Distributed Architecture:</strong> Implemented a non-blocking asynchronous <strong>UART serial protocol (9600 baud)</strong> linking the Arduino Uno kinematics slave with the Arduino Mega 2560 conveyor master.</span>
                        </li>
                      </ul>
                    </div>

                    {/* Key Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: 'var(--primary-color)' }}></i> Key Technical Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "🦾", title: "4-DOF Articulated Robotic Arm", desc: "Kinematics trajectory control with SPDT microswitch origin homing and 98% repeatable pick-and-place precision" },
                        { icon: "🔄", title: "Dual-MCU Asynchronous UART Bus", desc: "Non-blocking event dispatch between Uno kinematics engine and Mega conveyor manager at 9600 baud" },
                        { icon: "🏷️", title: "MFRC522 Non-Contact RFID Sorting", desc: "Sub-50ms UID classification dynamically routing tagged components into 3 designated output compartments" },
                        { icon: "🚪", title: "High-Torque Diverter Servo Gates", desc: "TowerPro MG995 servos executing 90-degree mechanical deflections to channel parts reliably" },
                        { icon: "📡", title: "Closed-Loop Ultrasonic Bin Safety", desc: "3x HC-SR04 depth transceivers with 8.0 cm detection threshold, triggering 16x2 I2C LCD alerts and piezo audio alarms" },
                        { icon: "⚡", title: "Custom PCB & Power Distribution", desc: "Designed in EasyEDA with 1mm track/clearance specs, isolating stepper back-EMF and high-current noise spikes" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'swiftdrop' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          SwiftDrop
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: theme === 'light' ? '#0d9488' : '#2dd4bf', fontWeight: 600, lineHeight: 1.4 }}>
                          Microservices Logistics Platform (Group Project &mdash; Booking &amp; Spatial Quoting &bull; 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://swiftdrop-zentrix.duckdns.org" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-solid fa-rocket" style={{ marginRight: '6px' }}></i> Live Demo
                        </a>
                        <a href="https://github.com/RJSoori/SwiftDrop" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code (GitHub)
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "Java 21",
                        "Spring Boot 3.5",
                        "Spring Data JPA",
                        "Next.js 15",
                        "TypeScript",
                        "PostgreSQL (PostGIS)",
                        "RabbitMQ",
                        "Docker Compose",
                        "JUnit 5 (31 Tests)",
                        "Vitest (97 Tests)",
                        "Tailwind CSS"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(13, 148, 136, 0.1)' : 'rgba(45, 212, 191, 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(13, 148, 136, 0.35)' : '1px solid rgba(45, 212, 191, 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Architecture & Overview */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: theme === 'light' ? '#0d9488' : '#2dd4bf' }}></i> Architecture &amp; System Overview
                    </h4>
                    <p style={{ margin: '0 0 16px 0', fontSize: '0.92rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                      SwiftDrop is a distributed courier and parcel logistics platform engineered for high-concurrency island-wide package tracking across Sri Lanka. Built on a resilient event-driven microservices architecture, all incoming traffic traverses a <strong>Spring Cloud Gateway</strong> with role-based routing and IP rate-limiting, dispatching requests across <strong>8 decoupled Spring Boot microservices</strong> with dedicated PostgreSQL schemas. Cross-service state transitions are coordinated asynchronously via <strong>RabbitMQ topic exchanges</strong> using the <strong>Transactional Outbox pattern</strong> to eliminate distributed transaction failures.
                    </p>

                    {/* 5 Core Platform Modules */}
                    <div style={{ marginBottom: '24px' }}>
                      <h4 style={{ margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <i className="fa-solid fa-cubes" style={{ color: theme === 'light' ? '#0d9488' : '#2dd4bf' }}></i> 5 Core Subsystems
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '10px' }}>
                        {[
                          { title: "Customer Booking & Quoting (Module 3)", desc: "Dynamic volumetric pricing (L×W×H/5000), PostGIS zone matching, and automated ZXing QR shipping labels." },
                          { title: "Merchant Gateway & Signed Webhooks (M2 & M6)", desc: "OAuth 2.0 client credentials, HMAC-SHA256 signed webhook delivery with 4-tier exponential backoff and replay." },
                          { title: "Dispatcher & Courier Workload Balancing (M4 & M9)", desc: "Automated lowest-workload courier assignment, 360px courier mobile PWA, camera photo proof, and 4-digit OTP verification." },
                          { title: "Real-Time Tracking & Event Stream (Module 7)", desc: "Public waybill tracking, Server-Sent Events (SSE) live push stream, and authenticated WebSockets per role." },
                          { title: "Transactional Outbox & Notifications (Module 1 & M5)", desc: "Guaranteed event publishing on RabbitMQ parcel.events exchange, dead-letter queues, and Mailpit SMTP/SMS relays." }
                        ].map((mod, modIdx) => (
                          <div key={modIdx} style={{
                            padding: '12px 14px',
                            background: theme === 'light' ? '#f8fafc' : 'rgba(255,255,255,0.02)',
                            border: '1px solid var(--card-border)',
                            borderRadius: '8px'
                          }}>
                            <div style={{ fontWeight: 700, fontSize: '0.85rem', color: theme === 'light' ? '#0f766e' : '#5eead4', marginBottom: '4px' }}>
                              {mod.title}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                              {mod.desc}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <ArchitectureFlow projectId="swiftdrop" />
                    {/* Sithum's Direct Core Subsystem Box */}
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(13, 148, 136, 0.05)' : 'rgba(45, 212, 191, 0.04)', 
                      border: theme === 'light' ? '1.5px solid rgba(13, 148, 136, 0.35)' : '1.5px solid rgba(45, 212, 191, 0.25)', 
                      borderRadius: '12px', 
                      padding: '20px', 
                      marginBottom: '26px' 
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: theme === 'light' ? '#0f766e' : '#5eead4' }}>
                          <i className="fa-solid fa-crown" style={{ marginRight: '6px' }}></i> My Core Subsystem &amp; Direct Deliverables (Module 3)
                        </span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, background: theme === 'light' ? '#ccfbf1' : 'rgba(45, 212, 191, 0.15)', color: theme === 'light' ? '#0f766e' : '#5eead4', padding: '3px 10px', borderRadius: '12px' }}>
                          Booking &amp; Spatial Quoting (Module 3)
                        </span>
                      </div>
                      <ul className="duo-scope-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Customer Parcel Booking &amp; Lifecycle APIs:</strong> Built primary <code>parcel-service</code> REST endpoints (<code>POST /api/v1/parcels</code>, <code>GET /api/v1/parcels/:id</code>) in Java 21 &amp; Spring Boot 3.5 with <code>Idempotency-Key</code> deduplication, status history audit trails, and state machine transitions (<code>CREATED &rarr; PICKED_UP &rarr; IN_TRANSIT &rarr; OUT_FOR_DELIVERY &rarr; DELIVERED / FAILED</code>).</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Dynamic Volumetric Quoting Engine (L&times;W&times;H / 5000):</strong> Developed dynamic pricing algorithms integrated with PostGIS spatial point-in-polygon queries across island-wide delivery zones with fallback base rates.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Automated QR Code Shipping Labels (ZXing) &amp; Public Tracking:</strong> Built backend ZXing QR code PDF shipping labels paired with Next.js 15 &amp; TypeScript waybill downloads and public mobile tracking timelines.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Transactional Outbox Event Publishing:</strong> Integrated a database transactional outbox table with Spring Data JPA and RabbitMQ <code>parcel.events</code> topic exchanges for reliable asynchronous event publishing.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Automated Testing Suite:</strong> Backed by 31 backend JUnit 5 tests in <code>parcel-service</code> and 97 frontend Vitest tests covering booking flows, validation, and tracking.</span>
                        </li>
                      </ul>
                    </div>

                    {/* Key Technical Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: theme === 'light' ? '#0d9488' : '#2dd4bf' }}></i> Key Technical Capabilities
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "📦", title: "Parcel Lifecycle State Machine", desc: "Enforces strict transitions (CREATED, PICKED_UP, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED/FAILED) with status history audit trails" },
                        { icon: "📍", title: "PostGIS Spatial Quoting", desc: "Polygon containment queries mapping coordinates across island-wide delivery zones for dynamic volumetric pricing" },
                        { icon: "📨", title: "Transactional Outbox & RabbitMQ", desc: "Commits outbox event rows within the same database transaction as parcel updates for reliable RabbitMQ topic exchange publishing" },
                        { icon: "🛡️", title: "Idempotent API Operations", desc: "Client-supplied Idempotency-Key headers prevent duplicate parcel creation on retried requests" },
                        { icon: "📱", title: "Automated QR Code Labels (ZXing)", desc: "Backend ZXing QR shipping labels linking parcel waybills directly to public Next.js tracking timelines" },
                        { icon: "🧪", title: "Automated Test Coverage", desc: "31 backend JUnit 5 tests + 97 frontend Vitest tests verifying booking, quoting, state transitions, and tracking" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(13, 148, 136, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(13, 148, 136, 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : activeProjectId === 'automation-qa' ? (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          AutomationExercise QA Framework
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: theme === 'light' ? '#0d9488' : '#2dd4bf', fontWeight: 600, lineHeight: 1.4 }}>
                          E2E &amp; REST API Test Automation Framework &bull; Playwright &amp; TypeScript (Individual Project &bull; 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <a href="https://github.com/SithumManusha/AutomationExercise-Playwright-TS" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                          <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code (GitHub)
                        </a>
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {["Playwright", "TypeScript", "Page Object Model (POM)", "REST APIs", "GitHub Actions CI", "HTML Reporting", "Ad Network Filtering"].map((tech, i) => (
                        <span key={i} style={{
                          padding: '4px 12px',
                          borderRadius: '20px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          background: theme === 'light' ? 'rgba(13, 148, 136, 0.08)' : 'rgba(45, 212, 191, 0.1)',
                          color: theme === 'light' ? '#0f766e' : '#5eead4',
                          border: theme === 'light' ? '1px solid rgba(13, 148, 136, 0.25)' : '1px solid rgba(45, 212, 191, 0.2)'
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Embedded Full E2E Automation Walkthrough Video Player */}
                    <div style={{
                      marginBottom: '26px',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: theme === 'light' ? '1.5px solid rgba(13, 148, 136, 0.3)' : '1.5px solid rgba(45, 212, 191, 0.25)',
                      background: theme === 'light' ? 'var(--bg-primary)' : '#05080f',
                      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)'
                    }}>
                      <div style={{
                        padding: '10px 16px',
                        background: theme === 'light' ? 'rgba(13, 148, 136, 0.1)' : 'rgba(45, 212, 191, 0.08)',
                        borderBottom: theme === 'light' ? '1px solid rgba(13, 148, 136, 0.2)' : '1px solid rgba(45, 212, 191, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', fontWeight: 700, color: theme === 'light' ? '#0f766e' : '#5eead4' }}>
                          <i className="fa-solid fa-circle-play" style={{ fontSize: '1rem', color: '#10b981' }}></i>
                          <span>Full E2E Customer Journey (Auth &bull; Products Search &bull; Cart &bull; Teardown)</span>
                        </div>
                        <span style={{ fontSize: '0.72rem', background: '#10b98125', color: '#10b981', border: '1px solid #10b98140', padding: '2px 10px', borderRadius: '12px', fontWeight: 700 }}>
                          720p 60fps &bull; Extended Demo
                        </span>
                      </div>
                      <video
                        controls
                        playsInline
                        preload="auto"
                        poster="/playwright_demo_thumbnail.webp"
                        style={{ width: '100%', maxHeight: '420px', display: 'block', outline: 'none' }}
                      >
                        <source src="/playwright_e2e_full_showcase_extended.mp4" type="video/mp4" />
                        <source src="/playwright_e2e_full_showcase_extended.webm" type="video/webm" />
                        Your browser does not support the video tag.
                      </video>
                    </div>

                    {/* Core Deliverables Box */}
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(13, 148, 136, 0.05)' : 'rgba(45, 212, 191, 0.04)', 
                      border: theme === 'light' ? '1.5px solid rgba(13, 148, 136, 0.35)' : '1.5px solid rgba(45, 212, 191, 0.25)', 
                      borderRadius: '12px', 
                      padding: '20px', 
                      marginBottom: '26px' 
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
                        <span style={{ fontSize: '0.88rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: theme === 'light' ? '#0f766e' : '#5eead4' }}>
                          <i className="fa-solid fa-crown" style={{ marginRight: '6px' }}></i> Key Engineering Deliverables &amp; Test Architecture
                        </span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, background: theme === 'light' ? '#ccfbf1' : 'rgba(45, 212, 191, 0.15)', color: theme === 'light' ? '#0f766e' : '#5eead4', padding: '3px 10px', borderRadius: '12px' }}>
                          CI/CD Passing (GitHub Actions)
                        </span>
                      </div>
                      <ul className="duo-scope-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Page Object Model (POM) Separation:</strong> Modular page classes (<code>BasePage</code>, <code>HomePage</code>, <code>AuthPage</code>, <code>ProductsPage</code>, <code>CartPage</code>, <code>ContactUsPage</code>) cleanly isolate web element locators, user interactions, and test assertions.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Third-Party Ad Network Interception:</strong> Custom route aborting in <code>BasePage</code> filters intrusive Google Vignette overlays and ad scripts for 100% deterministic test execution.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Dynamic Test Fixtures &amp; Lifecycle:</strong> Unique timestamp credentials prevent collision states across concurrent test executions, concluding with automated teardown account deletion.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Backend REST API Test Suite:</strong> 5 automated tests validating status codes (<code>200 OK</code>, <code>400 Bad Request</code>, <code>405 Method Not Allowed</code>), schema integrity, and search query params.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Automated GitHub Actions CI/CD:</strong> Fully automated CI pipeline (<code>.github/workflows/playwright.yml</code>) running headless tests with 14-day HTML report &amp; video artifact archiving.</span>
                        </li>
                      </ul>
                    </div>

                    {/* Public RCA bug audit case studies */}
                    <div className="rca-launcher">
                      <h4 className="modal-section-title"><i className="fa-solid fa-magnifying-glass-chart"></i> Public Incident RCA Case Studies</h4>
                      <p>Root-cause write-ups of published industry incidents, analysed as QA and reliability case studies.</p>
                      <div className="rca-launcher-grid">
                        {Object.entries(bugAuditsData).map(([key, audit]) => (
                          <button key={key} type="button" className="rca-launcher-item" onClick={() => { setActiveProjectId(null); setActiveBugAuditId(key); }}>
                            <i className={audit.platformIcon} style={{ color: audit.platformColor }}></i>
                            <span><strong>{audit.platform}</strong><span>{audit.category}</span></span>
                            <span className="rca-sev mono">{audit.severity}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    {/* Key Technical Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: theme === 'light' ? '#0d9488' : '#2dd4bf' }}></i> Test Suites &amp; Coverage Metrics
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { icon: "🔐", title: "Authentication & Account Lifecycle", desc: "Full registration with dynamic timestamp credentials, session assertions, and teardown deletion (E2E)" },
                        { icon: "🛍️", title: "Product Catalog & Search Validation", desc: "Catalog navigation, keyword query verification, and price/availability/brand detail assertions" },
                        { icon: "🛒", title: "Cart & Checkout Verification", desc: "Item addition, price subtotal assertions, and checkout review flows" },
                        { icon: "📬", title: "Contact Form & Dialog Handling", desc: "Form input with file attachment upload and native browser window.confirm dialog automation" },
                        { icon: "⚡", title: "5 REST API Automated Tests", desc: "GET products/brands, schema validations, 405 Method Not Supported, and 400 Bad Request login tests" },
                        { icon: "📊", title: "Rich HTML Reporting & Traces", desc: "Playwright HTML reports with video captures, step-by-step traces, and screenshot logging" }
                      ].map((cap, capIdx) => (
                        <div key={capIdx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(13, 148, 136, 0.04)' : 'rgba(255, 255, 255, 0.02)', 
                          border: theme === 'light' ? '1px solid rgba(13, 148, 136, 0.2)' : '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{cap.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{cap.title}:</strong>
                            {cap.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Header: Title, Subtitle, and Quick Links */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px', marginBottom: '14px' }}>
                      <div style={{ flex: '1 1 360px' }}>
                        <h3 className="modal-project-title" style={{ margin: '0 0 6px 0', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                          Super POS
                        </h3>
                        <p style={{ margin: 0, fontSize: '0.98rem', color: theme === 'light' ? '#0284c7' : '#38bdf8', fontWeight: 600, lineHeight: 1.4 }}>
                          Multi-Branch Offline-First Retail POS (Group Project &mdash; Offline Sync &amp; Telemetry &bull; 2025 – 2026)
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                        {project.liveDemo && (
                          <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                            <i className="fa-solid fa-arrow-up-right-from-square" style={{ marginRight: '6px' }}></i> Live Demo
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                            <i className="fa-brands fa-github" style={{ marginRight: '6px' }}></i> Source Code
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Tech Stack Pills */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '22px' }}>
                      {[
                        "Next.js",
                        "React",
                        "TypeScript",
                        "NestJS",
                        "Node.js",
                        "PostgreSQL",
                        "Prisma ORM",
                        "Socket.io",
                        "IndexedDB",
                        "Tailwind CSS",
                        "Turborepo"
                      ].map(tech => (
                        <span key={tech} style={{ 
                          fontSize: '0.8rem', 
                          background: theme === 'light' ? 'rgba(2, 132, 199, 0.1)' : 'rgba(56, 189, 248, 0.08)', 
                          border: theme === 'light' ? '1px solid rgba(2, 132, 199, 0.35)' : '1px solid rgba(56, 189, 248, 0.25)', 
                          color: 'var(--text-primary)', 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontWeight: 600 
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <hr style={{ border: 'none', borderTop: '1px solid var(--card-border)', margin: '20px 0' }} />

                    {/* Architecture & Overview */}
                    <h4 style={{ margin: '0 0 14px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-layer-group" style={{ color: theme === 'light' ? '#0284c7' : '#38bdf8' }}></i> Architecture &amp; Overview
                    </h4>
                    <div style={{ 
                      background: theme === 'light' ? 'rgba(var(--primary-rgb), 0.04)' : 'rgba(15, 23, 42, 0.75)',
                      border: theme === 'light' ? '1px solid rgba(var(--primary-rgb), 0.2)' : '1px solid rgba(var(--primary-rgb), 0.25)',
                      borderLeft: '4px solid #38bdf8',
                      borderRadius: '12px',
                      padding: '20px 24px',
                      display: 'flex', 
                      flexDirection: 'column', 
                      gap: '14px', 
                      fontSize: '0.95rem', 
                      lineHeight: 1.72, 
                      color: theme === 'light' ? '#334155' : '#e2e8f0',
                      marginBottom: '18px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      <p style={{ margin: 0 }}>
                        Modern retail chains operating across geographically dispersed branches need synchronized inventory and uninterrupted checkout during network disruptions. <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Super POS</strong> (mentored by Ryzera Technologies Pvt Ltd) is a multi-branch offline-first retail POS platform unifying billing, inventory, role-based access control, reporting, and offline-first synchronization.
                      </p>
                      <p style={{ margin: 0 }}>
                        Engineered as a <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Turborepo</strong> monorepo combining <strong style={{ color: theme === 'light' ? 'var(--primary-color)' : '#38bdf8', fontWeight: 700 }}>Next.js, React, TypeScript, and Tailwind CSS</strong> with a <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>NestJS &amp; Node.js</strong> backend, <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>PostgreSQL (Supabase)</strong> via <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Prisma ORM</strong>, client-side <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>IndexedDB</strong>, and real-time <strong style={{ color: theme === 'light' ? '#0f172a' : '#ffffff', fontWeight: 700 }}>Socket.io</strong> telemetry.
                      </p>

                      {/* 5 Core Modules Breakdown */}
                      <div style={{ marginTop: '6px', paddingTop: '12px', borderTop: '1px dashed rgba(var(--primary-rgb), 0.25)' }}>
                        <div style={{ fontSize: '0.84rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme === 'light' ? '#0284c7' : '#38bdf8', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <i className="fa-solid fa-cubes"></i> 5 Core Platform Modules:
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', lineHeight: 1.5 }}>
                            <span style={{ flexShrink: 0 }}>🔐</span>
                            <span><strong>Authentication Module:</strong> Secure multi-tenant user authentication, JWT token lifecycle management, and granular Role-Based Access Control (Super Admin, Branch Manager, Cashier).</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', lineHeight: 1.5 }}>
                            <span style={{ flexShrink: 0 }}>🛒</span>
                            <span><strong>Billing Module:</strong> High-speed cashier point-of-sale checkout, barcode scanning, dynamic discount engine, and multi-tender split payments (Cash/Card).</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', lineHeight: 1.5 }}>
                            <span style={{ flexShrink: 0 }}>📦</span>
                            <span><strong>Inventory Module:</strong> Centralized multi-branch product catalog, stock replenishment workflows, inter-branch stock transfers, and automated low-stock threshold triggers.</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.88rem', lineHeight: 1.5 }}>
                            <span style={{ flexShrink: 0 }}>📊</span>
                            <span><strong>Reporting Module:</strong> Business intelligence dashboards, daily branch revenue analytics, product margin breakdowns, and financial audit reports.</span>
                          </div>
                          {/* Emphasized Sync Module (My Core Architectural Module) */}
                          <div style={{ 
                            display: 'flex', 
                            alignItems: 'flex-start', 
                            gap: '8px', 
                            fontSize: '0.89rem', 
                            lineHeight: 1.55,
                            background: theme === 'light' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.12)',
                            border: '1px solid rgba(16, 185, 129, 0.35)',
                            borderLeft: '4px solid #10b981',
                            borderRadius: '8px',
                            padding: '9px 13px',
                            marginTop: '2px'
                          }}>
                            <span style={{ flexShrink: 0 }}>⚡</span>
                            <span>
                              <strong style={{ color: theme === 'light' ? '#047857' : '#34d399' }}>Sync Module:</strong> Offline-first synchronization engine using IndexedDB &amp; PWA Service Workers (&lt;50ms billing during outages), 3-way conflict resolution engine (Last-Write-Wins &amp; Additive Stock Merging), real-time Socket.io terminal telemetry, and zero-trust remote kill-switch device management.
                              <span style={{ 
                                display: 'inline-block',
                                marginLeft: '8px',
                                fontSize: '0.72rem', 
                                fontWeight: 800, 
                                background: '#10b981', 
                                color: '#ffffff', 
                                padding: '2px 8px', 
                                borderRadius: '4px',
                                textTransform: 'uppercase',
                                letterSpacing: '0.04em'
                              }}>
                                ★ My Module &amp; Core Architectural Contribution
                              </span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <ArchitectureFlow projectId="ryzera" />
                    {/* My Key Contributions Card */}
                    <div style={{
                      background: theme === 'light' ? 'rgba(16, 185, 129, 0.04)' : 'rgba(16, 185, 129, 0.03)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      borderRadius: '14px',
                      padding: '20px 22px',
                      marginBottom: '22px'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px',
                        marginBottom: '14px',
                        paddingBottom: '10px',
                        borderBottom: '1px solid rgba(16, 185, 129, 0.2)'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontWeight: 800,
                          fontSize: '0.94rem',
                          color: '#10b981',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}>
                          <i className="fa-solid fa-crown"></i>
                          <span>My Core Subsystem &amp; Direct Deliverables (Sync Module)</span>
                        </div>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#10b981', background: 'rgba(16, 185, 129, 0.12)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                          Offline Sync &amp; Telemetry
                        </span>
                      </div>

                      <ul className="duo-scope-list" style={{ gap: '12px' }}>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Offline-First Synchronization Engine:</strong> Architected browser <strong>IndexedDB local caching</strong> (<code>offlineQueue</code>) and PWA Service Worker background sync worker, delivering sub-50ms cashier billing during network outages with automated idempotent batch reconciliation to <strong>PostgreSQL</strong> upon reconnection.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>3-Way Deterministic Conflict Engine:</strong> Engineered mathematical collision resolution across 3 domain policies: <strong>Trust Local (Branch Wins)</strong> for clearance sales, <strong>Trust Master (Cloud Authority)</strong> for corporate catalog updates, and <strong>Smart Field-Level Merging</strong> for concurrent stock counts with visual audit diffs.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Real-Time Edge Telemetry &amp; Mesh Radar:</strong> Built 7-node regional mesh visualizer (Colombo HQ, Kandy, Galle, Kurunegala, Negombo, Jaffna, Matara) with sub-20ms WebSocket heartbeat telemetry and live <strong>Socket.io</strong> latency tracking.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Zero-Trust Terminal Fleet Console &amp; Remote Kill-Switch:</strong> Created real-time terminal fleet management dashboard tracking hardware battery health, Wi-Fi signal strength, and live connection states with 1-click remote security revocation (instant WebSocket termination and cryptographic JWT token invalidation).</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Centralized Runtime System Configuration:</strong> Engineered dynamic management of 44 system parameters (including Sri Lankan 15% VAT, LKR currency, and sync throttle intervals) applied live without server restarts.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Executive Health Watchdog &amp; Compliance Exports:</strong> Implemented real-time 24-hour latency pulse tracking, automated dead-letter error quarantine with exponential backoff recovery, and instant client-side C-level compliance PDF report export via <strong>jsPDF</strong>.</span>
                        </li>
                        <li className="duo-scope-item">
                          <i className="fa-solid fa-circle-check" style={{ color: '#10b981', marginTop: '3px' }}></i>
                          <span><strong style={{ color: 'var(--text-primary)' }}>Relational Database Architecture:</strong> Designed normalized 3NF PostgreSQL relational schema (8 master tables: branches, registers, cashiers, products, inventory_ledger, sales_orders, sale_items, sync_events) with <strong>Prisma ORM</strong> and ACID transaction integrity.</span>
                        </li>
                      </ul>
                    </div>

                    {/* Key Capabilities */}
                    <h4 style={{ margin: '0 0 16px 0', fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <i className="fa-solid fa-circle-check" style={{ color: theme === 'light' ? '#0284c7' : '#38bdf8' }}></i> Key Capabilities
                    </h4>

                    {/* Subsection 1: Platform & Retail Core */}
                    <div style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <i className="fa-solid fa-store" style={{ color: 'var(--primary-color)' }}></i> Platform &amp; Retail Core:
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                      {[
                        { icon: "🛒", title: "High-Speed Point-of-Sale Billing", desc: "Fast touch-and-barcode checkout supporting dynamic discounts, itemized receipts, and multi-tenant store operations" },
                        { icon: "📦", title: "Multi-Branch Inventory & Stock Management", desc: "Centralized product catalog, real-time stock transfer workflows, and automated low-stock threshold alerts" },
                        { icon: "🛡️", title: "Role-Based Access Control (RBAC)", desc: "Strict operational separation of concerns across Super Admin, Branch Manager, and Cashier roles" },
                        { icon: "📊", title: "Business Intelligence & Reporting", desc: "Visual revenue analytics, category performance breakdowns, and financial audit reports" }
                      ].map((item, idx) => (
                        <div key={idx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(0, 0, 0, 0.02)' : 'rgba(255, 255, 255, 0.02)', 
                          border: '1px solid var(--card-border)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{item.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{item.title}:</strong>
                            {item.desc}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Subsection 2: Distributed Sync & Edge Telemetry */}
                    <div style={{ fontSize: '0.92rem', fontWeight: 800, color: theme === 'light' ? '#0284c7' : '#38bdf8', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <i className="fa-solid fa-network-wired"></i> Distributed Synchronization &amp; Edge Telemetry (My Key Contribution):
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {[
                        { icon: "⚡", title: "Offline-First Non-Blocking Billing", desc: "Continuous cashier sales processing backed by browser IndexedDB local persistence with 100% Zero Data Loss" },
                        { icon: "🔄", title: "Smart Conflict Resolution Engine", desc: "Algorithmic resolution across domain policies (Additive Stock Merging, HQ Server Wins, and Last-Write-Wins) with an IDE-style visual diff" },
                        { icon: "📡", title: "Live Edge Telemetry & Remote Kill-Switch", desc: "Real-time hardware fleet observability tracking terminal battery health, Wi-Fi signal strength, and a 1-click remote security revocation" },
                        { icon: "🚀", title: "Sub-50ms Real-Time Push Broadcasting", desc: "Instant emergency notice dispatch powered by Socket.io WebSockets without page reloads" },
                        { icon: "⚙️", title: "Centralized Runtime System Configuration", desc: "Dynamic management of 44 system parameters (including Sri Lankan 15% VAT and LKR currency) without server restarts" },
                        { icon: "🩺", title: "Executive Health Watchdog", desc: "Real-time 24-hour latency pulse tracking, proactive error detection, and instant client-side C-level compliance PDF exports" }
                      ].map((item, idx) => (
                        <div key={idx} style={{ 
                          display: 'flex', 
                          alignItems: 'flex-start', 
                          gap: '12px', 
                          background: theme === 'light' ? 'rgba(2, 132, 199, 0.05)' : 'rgba(56, 189, 248, 0.03)', 
                          border: theme === 'light' ? '1px solid rgba(2, 132, 199, 0.25)' : '1px solid rgba(56, 189, 248, 0.15)', 
                          borderRadius: '10px', 
                          padding: '12px 16px' 
                        }}>
                          <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: '2px', flexShrink: 0 }}>{item.icon}</span>
                          <div style={{ fontSize: '0.9rem', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--text-primary)', marginRight: '6px' }}>{item.title}:</strong>
                            {item.desc}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

              </div>
            </motion.div>
          </motion.div>
        );
      })()}
      </AnimatePresence>
    </>
  );
}
