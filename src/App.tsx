import { lazy, Suspense, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Certifications } from './components/sections/Certifications';
import { Projects } from './components/sections/Projects';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { Toasts } from './components/Toasts';
import { GlobalCommandPalette } from './components/GlobalCommandPalette';

// Modals are code-split: their chunks load only the first time they are opened.
const ProjectModal = lazy(() => import('./components/modals/ProjectModal').then(m => ({ default: m.ProjectModal })));
const BugAuditModal = lazy(() => import('./components/modals/BugAuditModal').then(m => ({ default: m.BugAuditModal })));
const CertificatePreviewModal = lazy(() => import('./components/modals/CertificatePreviewModal').then(m => ({ default: m.CertificatePreviewModal })));
const CvPreviewModal = lazy(() => import('./components/modals/CvPreviewModal').then(m => ({ default: m.CvPreviewModal })));

/** Stays true once `open` has been true, so a modal keeps its exit animation after first use. */
function useMountedOnce(open: boolean) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) setMounted(true);
  }, [open]);
  return mounted || open;
}

function LazyModals() {
  const { activeProjectId, activeBugAuditId, previewCert, isCvPreviewOpen } = usePortfolio();
  const showProject = useMountedOnce(activeProjectId !== null);
  const showBugAudit = useMountedOnce(activeBugAuditId !== null);
  const showCert = useMountedOnce(previewCert !== null);
  const showCv = useMountedOnce(isCvPreviewOpen);

  return (
    <Suspense fallback={null}>
      {showProject && <ProjectModal />}
      {showBugAudit && <BugAuditModal />}
      {showCert && <CertificatePreviewModal />}
      {showCv && <CvPreviewModal />}
    </Suspense>
  );
}

function PortfolioPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Certifications />
      <Projects />
      <Leadership />
      <Contact />
      <Footer />

      <LazyModals />
      <Toasts />
      <GlobalCommandPalette />
      <Analytics />
    </>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <PortfolioPage />
    </PortfolioProvider>
  );
}

export default App;
