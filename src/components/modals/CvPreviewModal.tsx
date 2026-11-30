import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

export const CV_PATH = '/Sithum_Manusha_SE_CV.pdf';

export function CvPreviewModal() {
  const { isCvPreviewOpen, setIsCvPreviewOpen, handleDownloadCV } = usePortfolio();

  return (
    <AnimatePresence>
      {isCvPreviewOpen && (
        <motion.div
          className="cert-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsCvPreviewOpen(false)}
        >
          <motion.div
            className="cert-modal-container cv-modal-container"
            role="dialog"
            aria-modal="true"
            aria-label="CV preview"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={e => e.stopPropagation()}
          >
            <div className="cert-modal-header">
              <div className="cv-modal-title">
                <span className="cv-modal-icon"><i className="fa-solid fa-file-lines"></i></span>
                <div>
                  <h3>Sithum Manusha · Software Engineering CV</h3>
                  <p className="mono">Sithum_Manusha_SE_CV.pdf · 2 pages</p>
                </div>
              </div>

              <div className="cv-modal-actions">
                <a
                  href={CV_PATH}
                  download="Sithum_Manusha_SE_CV.pdf"
                  className="btn btn-primary"
                  onClick={handleDownloadCV}
                >
                  <i className="fa-solid fa-download"></i> Download PDF
                </a>
                <a href={CV_PATH} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <i className="fa-solid fa-arrow-up-right-from-square"></i> Open in new tab
                </a>
                <button
                  type="button"
                  className="cv-modal-close"
                  aria-label="Close CV preview"
                  onClick={() => setIsCvPreviewOpen(false)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>
              </div>
            </div>

            <div className="cert-modal-body">
              <iframe
                src={`${CV_PATH}#toolbar=0&navpanes=0&view=FitH`}
                title="Sithum Manusha Software Engineering CV"
                className="cert-modal-iframe"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
