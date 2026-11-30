import { motion, AnimatePresence } from 'framer-motion';
import { bugAuditsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

export function BugAuditModal() {
  const { activeBugAuditId, setActiveBugAuditId } = usePortfolio();
  return (
    <>
      {/* ==========================================
          BUG AUDIT DEEP-DIVE MODAL (RCA & SPECS)
          ========================================== */}
      <AnimatePresence>
      {activeBugAuditId && (() => {
        const audit = bugAuditsData[activeBugAuditId];
        if (!audit) return null;
        return (
          <motion.div
            className="project-modal active" id="bug-audit-modal"
            onClick={(e) => e.target === e.currentTarget && setActiveBugAuditId(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="project-modal-content glass-card"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <button className="project-modal-close" onClick={() => setActiveBugAuditId(null)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
              <div className="project-modal-body">
                {/* Platform Selector Switcher Bar */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px', paddingBottom: '14px', borderBottom: '1px solid var(--card-border)' }}>
                  {Object.entries(bugAuditsData).map(([key, item]) => (
                    <button
                      key={key}
                      onClick={() => setActiveBugAuditId(key)}
                      style={{
                        background: activeBugAuditId === key ? 'rgba(var(--primary-rgb), 0.15)' : 'rgba(255, 255, 255, 0.04)',
                        border: activeBugAuditId === key ? '1px solid var(--primary-color)' : '1px solid var(--card-border)',
                        color: activeBugAuditId === key ? 'var(--primary-color)' : 'var(--text-secondary)',
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <i className={item.platformIcon} style={{ color: item.platformColor }}></i>
                      <span>{item.platform}</span>
                      <span style={{ fontSize: '0.68rem', opacity: 0.8 }}>({item.id})</span>
                    </button>
                  ))}
                </div>

                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <span style={{ 
                        fontFamily: 'monospace', 
                        fontSize: '0.85rem', 
                        color: 'var(--primary-color)', 
                        background: 'rgba(var(--primary-rgb), 0.12)', 
                        padding: '3px 10px', 
                        borderRadius: '6px', 
                        border: '1px solid rgba(var(--primary-rgb), 0.3)',
                        fontWeight: 700 
                      }}>
                        {audit.id}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        <i className={audit.platformIcon} style={{ color: audit.platformColor, marginRight: '5px' }}></i> {audit.platform} &bull; {audit.domain}
                      </span>
                    </div>
                    <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                      {audit.title}
                    </h3>
                  </div>

                  <span className={
                    audit.severity.includes('P1') ? 'severity-pill-critical' :
                    audit.severity.includes('P2') ? 'severity-pill-high' :
                    'severity-pill-medium'
                  } style={{ fontSize: '0.82rem', padding: '6px 14px' }}>
                    <i className="fa-solid fa-triangle-exclamation"></i> {audit.severity}
                  </span>
                </div>

                <div className="modal-project-meta" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
                  <span className="modal-meta-item"><i className="fa-solid fa-layer-group" style={{ color: 'var(--primary-color)' }}></i> <strong>Category:</strong> {audit.category}</span>
                  <span className="modal-meta-item"><i className="fa-solid fa-desktop" style={{ color: 'var(--primary-color)' }}></i> <strong>Environment:</strong> {audit.environment}</span>
                  <a className="modal-meta-item" href={audit.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}><i className="fa-solid fa-arrow-up-right-from-square"></i> {audit.sourceLabel}</a>
                </div>
                <div className="bug-evidence-note">
                  <i className="fa-solid fa-shield-halved"></i>
                  <span><strong>Evidence type:</strong> {audit.evidenceType}. This case study separates public facts from QA analysis and does not claim a current production defect.</span>
                </div>

                {/* Preconditions & Steps to Reproduce */}
                <h4 className="modal-section-title"><i className="fa-solid fa-list-check"></i> Steps to Reproduce &amp; Preconditions</h4>
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '18px', marginBottom: '20px' }}>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Pre-conditions:</strong> {audit.preconditions}
                  </p>
                  <ol style={{ paddingLeft: '20px', margin: 0, fontSize: '0.88rem', color: 'var(--text-primary)', lineHeight: 1.65 }}>
                    {audit.stepsToReproduce.map((step, sIdx) => (
                      <li key={sIdx} style={{ marginBottom: '6px' }}>{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Expected vs Actual Side-by-Side */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ background: 'rgba(var(--primary-rgb), 0.06)', border: '1px solid rgba(var(--primary-rgb), 0.25)', borderRadius: '12px', padding: '18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: 'var(--primary-color)', fontWeight: 700, fontSize: '0.95rem' }}>
                      <i className="fa-solid fa-circle-check"></i> Expected Behavior
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {audit.expectedResult}
                    </p>
                  </div>
                  <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '12px', padding: '18px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: '#f87171', fontWeight: 700, fontSize: '0.95rem' }}>
                      <i className="fa-solid fa-circle-xmark"></i> Actual Observed Defect
                    </div>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {audit.actualResult}
                    </p>
                  </div>
                </div>

                {/* Deep Root Cause Analysis (RCA) */}
                <h4 className="modal-section-title"><i className="fa-solid fa-magnifying-glass-chart"></i> Deep Root Cause Analysis (RCA)</h4>
                <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--card-border)', borderRadius: '12px', padding: '18px', marginBottom: '24px' }}>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
                    {audit.rootCauseAnalysis}
                  </p>
                  <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Observed System Diagnostics &amp; Trace Logs:
                  </span>
                  <pre style={{ background: 'var(--bg-primary)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '14px', borderRadius: '8px', overflowX: 'auto', fontFamily: 'monospace', fontSize: '0.8rem', lineHeight: 1.45 }}>
                    {audit.systemLogs}
                  </pre>
                </div>

                {/* QA Remediation Recommendation */}
                <h4 className="modal-section-title" style={{ color: 'var(--primary-color)' }}>
                  <i className="fa-solid fa-shield-halved"></i> QA Remediation &amp; Engineering Fix Blueprint
                </h4>
                <div style={{ background: 'rgba(var(--primary-rgb), 0.08)', border: '1px solid rgba(var(--primary-rgb), 0.3)', borderRadius: '12px', padding: '18px', marginBottom: '20px' }}>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.6, margin: audit.verificationQuery ? '0 0 14px 0' : 0 }}>
                    {audit.qaRecommendation}
                  </p>
                  {audit.verificationQuery && (
                    <>
                      <span style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary-color)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Automated Data Integrity Verification Query:
                      </span>
                      <pre style={{ background: '#071511', color: '#6ee7b7', border: '1px solid rgba(var(--primary-rgb), 0.3)', padding: '12px', borderRadius: '8px', overflowX: 'auto', fontFamily: 'monospace', fontSize: '0.8rem', margin: 0 }}>
                        {audit.verificationQuery}
                      </pre>
                    </>
                  )}
                </div>

                {/* Tech Tags */}
                <div className="modal-tech-list" style={{ marginTop: '16px' }}>
                  {audit.tags.map(t => <span key={t} className="modal-tech-item">{t}</span>)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      })()}
      </AnimatePresence>
    </>
  );
}
