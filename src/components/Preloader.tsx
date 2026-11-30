import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// ==========================================
// LINEAR / VERCEL MODERN MONOGRAM & PRECISION COUNTER PRELOADER
// ==========================================

interface LinearVercelPreloaderProps {
  onComplete: () => void;
}

export const LinearVercelPreloader: React.FC<LinearVercelPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Non-linear realistic engineering boot pace
      const step = current < 35 ? Math.floor(Math.random() * 5) + 3
                 : current < 70 ? Math.floor(Math.random() * 4) + 2
                 : current < 92 ? Math.floor(Math.random() * 3) + 2
                 : 1;
      current = Math.min(100, current + step);
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 180);
      }
    }, 28);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        clearInterval(interval);
        setProgress(100);
        setTimeout(onComplete, 80);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  // Dynamic system status phase text
  const statusPhase =
    progress < 25 ? 'INITIALIZING RUNTIME & VIRTUAL DOM' :
    progress < 55 ? 'HYDRATING DISTRIBUTED PLATFORMS' :
    progress < 80 ? 'VERIFYING AUTOMATED QA & EMBEDDED BUSES' :
    progress < 100 ? 'FINALIZING RESILIENCE PROTOCOLS' :
    'SITHUM MANUSHA // SYSTEMS ONLINE';

  return (
    <motion.div
      key="linear-preloader"
      className="linear-preloader-backdrop"
      onClick={() => {
        setProgress(100);
        setTimeout(onComplete, 80);
      }}
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(12px)',
        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      {/* Precision background grid with radial spotlight */}
      <div className="linear-preloader-grid" />

      {/* Top micro metadata header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
        style={{
          position: 'absolute',
          top: '28px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontFamily: 'ui-monospace, SFMono-Regular, monospace',
          fontSize: '0.72rem',
          letterSpacing: '0.14em',
          color: 'rgba(148, 163, 184, 0.75)',
          textTransform: 'uppercase'
        }}
      >
        <span style={{ color: '#06b6d4' }}>●</span>
        <span>VERIFIED SE CANDIDATE</span>
        <span style={{ opacity: 0.3 }}>/</span>
        <span>UOM ITM · 2026</span>
      </motion.div>

      {/* Center Console */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Monogram Box with Rotating Conic Border Beam */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="linear-monogram-box"
        >
          <div className="linear-monogram-beam" />
          <div className="linear-monogram-core">
            <span className="linear-monogram-text">SM</span>
          </div>
        </motion.div>

        {/* Precision Counter */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
          <div className="linear-counter-val">
            <span>{progress < 10 ? `0${progress}` : progress}</span>
            <span className="linear-counter-percent">%</span>
          </div>

          {/* Laser Progress Rail */}
          <div className="linear-rail-track">
            <div
              className="linear-rail-fill"
              style={{ width: `${progress}%` }}
            >
              <div className="linear-rail-glow-tip" />
            </div>
          </div>
        </div>

        {/* Dynamic Status Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="linear-status-ticker"
        >
          <div className="linear-status-live-dot" />
          <span>{statusPhase}</span>
        </motion.div>
      </div>

      {/* Micro Skip Hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        style={{ position: 'absolute', bottom: '26px' }}
      >
        <div className="linear-skip-hint">
          CLICK ANYWHERE OR PRESS ESC TO SKIP
        </div>
      </motion.div>
    </motion.div>
  );
};

// ==========================================
// APP COMPONENT
// ==========================================

