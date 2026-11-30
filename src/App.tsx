import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { LinearVercelPreloader } from './components/Preloader';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Certifications } from './components/sections/Certifications';
import { Projects } from './components/sections/Projects';
import { Writing } from './components/sections/Writing';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { ProjectModal } from './components/modals/ProjectModal';
import { BugAuditModal } from './components/modals/BugAuditModal';
import { CertificatePreviewModal } from './components/modals/CertificatePreviewModal';
import { CvPreviewModal } from './components/modals/CvPreviewModal';
import { Toasts } from './components/Toasts';
import { GlobalCommandPalette } from './components/GlobalCommandPalette';

function PortfolioPage() {
  const { isLoading, setIsLoading } = usePortfolio();
  return (
    <>
      {/* Linear / Vercel Modern Monogram & Precision Counter Preloader */}
      <AnimatePresence>
        {isLoading && (
          <LinearVercelPreloader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      <Navbar />
      <Hero />
      <Education />
      <Skills />
      <Certifications />
      <Projects />
      <Writing />
      <Leadership />
      <Contact />
      <Footer />

      <ProjectModal />
      <BugAuditModal />
      <CertificatePreviewModal />
      <CvPreviewModal />
      <Toasts />
      <GlobalCommandPalette />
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
