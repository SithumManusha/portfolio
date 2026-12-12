import { Fragment, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Bento } from './components/sections/Bento';
import { FestiveDecor } from './components/features/Festive';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Certifications } from './components/sections/Certifications';
import { Projects } from './components/sections/Projects';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { TopPicks } from './components/sections/TopPicks';
import { VisitorGuide } from './components/features/VisitorGuide';
import { readVisitor, saveVisitor, SECTION_ORDER, type Visitor } from './lib/visitor';
import { Toasts } from './components/Toasts';

// Modals are code-split: their chunks load only the first time they are opened.
const ProjectModal = lazy(() => import('./components/modals/ProjectModal').then(m => ({ default: m.ProjectModal })));
const BugAuditModal = lazy(() => import('./components/modals/BugAuditModal').then(m => ({ default: m.BugAuditModal })));
const CertificatePreviewModal = lazy(() => import('./components/modals/CertificatePreviewModal').then(m => ({ default: m.CertificatePreviewModal })));
const GlobalCommandPalette = lazy(() => import('./components/GlobalCommandPalette').then(m => ({ default: m.GlobalCommandPalette })));
const AskPortfolio = lazy(() => import('./components/features/AskPortfolio').then(m => ({ default: m.AskPortfolio })));
const TerminalMode = lazy(() => import('./components/features/TerminalMode').then(m => ({ default: m.TerminalMode })));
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
  const { activeProjectId, activeBugAuditId, previewCert, isCvPreviewOpen, isCommandPaletteOpen, isAskOpen, isTerminalOpen } = usePortfolio();
  const showProject = useMountedOnce(activeProjectId !== null);
  const showBugAudit = useMountedOnce(activeBugAuditId !== null);
  const showCert = useMountedOnce(previewCert !== null);
  const showCv = useMountedOnce(isCvPreviewOpen);
  const showPalette = useMountedOnce(isCommandPaletteOpen);

  return (
    <Suspense fallback={null}>
      {showProject && <ProjectModal />}
      {showBugAudit && <BugAuditModal />}
      {showCert && <CertificatePreviewModal />}
      {showCv && <CvPreviewModal />}
      {showPalette && <GlobalCommandPalette />}
      <AnimatePresence>
        {isAskOpen && <AskPortfolio key="ask" />}
        {isTerminalOpen && <TerminalMode key="terminal" />}
      </AnimatePresence>
    </Suspense>
  );
}

/** Floating button that opens the "Ask my portfolio" assistant. */
function AskLauncher() {
  const { isAskOpen, openAsk, setIsAskOpen } = usePortfolio();
  return (
    <button
      type="button"
      className={`ask-launcher ${isAskOpen ? 'is-open' : ''}`}
      onClick={() => (isAskOpen ? setIsAskOpen(false) : openAsk())}
      aria-label={isAskOpen ? 'Close assistant' : 'Ask my portfolio'}
    >
      <i className={`fa-solid ${isAskOpen ? 'fa-xmark' : 'fa-wand-magic-sparkles'}`} />
      {!isAskOpen && <span>Ask AI</span>}
    </button>
  );
}

const SECTIONS: Record<string, () => ReactNode> = {
  'top-picks': () => <TopPicks />,
  education: () => <Education />,
  skills: () => <Skills />,
  certifications: () => <Certifications />,
  projects: () => <Projects />,
  leadership: () => <Leadership />,
  contact: () => <Contact />
};

function PortfolioPage() {
  const [visitor, setVisitor] = useState<Visitor | null>(() => readVisitor());
  const order = SECTION_ORDER[visitor ?? 'browsing'];

  const choose = (v: Visitor) => {
    setVisitor(v);
    saveVisitor(v);
  };

  return (
    <MotionConfig reducedMotion="user">
      <FestiveDecor />
      <Navbar />
      <Hero />
      <VisitorGuide visitor={visitor} onChoose={choose} order={['overview', ...order]} />
      <Bento />
      {order.map(id => <Fragment key={id}>{SECTIONS[id]()}</Fragment>)}
      <Footer />

      <LazyModals />
      <Toasts />
      <AskLauncher />
      <Analytics />
    </MotionConfig>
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
