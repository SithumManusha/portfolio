import React, { createContext, useContext, useState, useEffect } from 'react';
import { allCertifications, leadershipActivities, skillsCategories } from '../data';
import type { CertificationItem } from '../data';
import { trackEvent } from '../lib/analytics';

function usePortfolioState() {
  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('portfolio-theme-v2') as 'light' | 'dark') || 'dark';
  });

  // Scroll states
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navbarScrolled, setNavbarScrolled] = useState(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Loading / Splash screen state
  const [isLoading, setIsLoading] = useState(false);

  // Modals state
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeBugAuditId, setActiveBugAuditId] = useState<string | null>(null);
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const [isCvPreviewOpen, setIsCvPreviewOpen] = useState(false);

  // "Ask my portfolio" assistant and terminal mode
  const [isAskOpen, setIsAskOpen] = useState(false);
  const [askSeed, setAskSeed] = useState<string | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const openAsk = (question?: string) => {
    setAskSeed(question ?? null);
    setIsAskOpen(true);
    trackEvent('Ask Open');
  };
  const openTerminal = () => {
    setIsTerminalOpen(true);
    trackEvent('Terminal Open');
  };

  // Analytics: which projects recruiters open
  useEffect(() => {
    if (activeProjectId) trackEvent('Project Open', { project: activeProjectId });
  }, [activeProjectId]);
  useEffect(() => {
    if (isCvPreviewOpen) trackEvent('CV Preview');
  }, [isCvPreviewOpen]);

  // Project Carousel (චක්‍රය) state
  const [projectSlideIndex, setProjectSlideIndex] = useState(0);
  const [isPlayingQaVideo, setIsPlayingQaVideo] = useState(false);

  // Certifications category filter & carousel pagination
  const [certFilter, setCertFilter] = useState<'all' | 'qa' | 'cloud' | 'dev-ai'>('all');
  const [certStartIndex, setCertStartIndex] = useState(0);

  // Skills carousel pagination
  const [skillsStartIndex, setSkillsStartIndex] = useState(0);

  // Leadership carousel pagination
  const [leadershipStartIndex, setLeadershipStartIndex] = useState(0);

  // Toast notifications state
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'info' | 'warning' }[]>([]);

  // 3D Card Hover spotlight / transform handlers
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty('--spot-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--spot-y', `${(y / rect.height) * 100}%`);
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.style.removeProperty('--spot-x');
    card.style.removeProperty('--spot-y');
  };

  // Toast dispatch helper
  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Theme switcher
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('portfolio-theme-v2', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Initialize theme on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, []);

  // Scroll listener for progress & navbar
  useEffect(() => {
    const handleScroll = () => {
      // Progress calculation
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(progress);
      }

      // Sticky navbar
      if (window.scrollY > 50) {
        setNavbarScrolled(true);
      } else {
        setNavbarScrolled(false);
      }

      // Intersection detection for nav link states
      const sectionsList = ['home', 'education', 'skills', 'certifications', 'projects', 'leadership', 'contact'];
      let current = 'home';
      for (const sectionId of sectionsList) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop - 150;
          if (window.scrollY >= top) {
            current = sectionId;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Back to top button trigger
  const [showBackToTop, setShowBackToTop] = useState(false);
  useEffect(() => {
    const handleScrollButton = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScrollButton);
    return () => window.removeEventListener('scroll', handleScrollButton);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Prevent background scroll when any modal is open
  useEffect(() => {
    if (activeProjectId || activeBugAuditId || previewCert || isCvPreviewOpen || isTerminalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [activeProjectId, activeBugAuditId, previewCert, isCvPreviewOpen, isTerminalOpen]);

  // ESC key to close any active modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isTerminalOpen) setIsTerminalOpen(false);
        else if (isAskOpen) setIsAskOpen(false);
        else if (isCvPreviewOpen) setIsCvPreviewOpen(false);
        else if (previewCert) setPreviewCert(null);
        else if (activeProjectId) setActiveProjectId(null);
        else if (activeBugAuditId) setActiveBugAuditId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProjectId, activeBugAuditId, previewCert, isCvPreviewOpen, isTerminalOpen, isAskOpen]);

  // Hash smooth scroll listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const targetId = hash.replace('#', '');
      if (targetId && targetId !== 'home') {
        setTimeout(() => {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 50);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Run once on startup
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleDownloadCV = async (e: React.MouseEvent) => {
    e.preventDefault();
    trackEvent('CV Download');
    showToast("Downloading Sithum's Official CV... 📥", "info");

    try {
      const response = await fetch('/Sithum_Manusha_SE_CV.pdf');
      if (!response.ok) throw new Error('File not found');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Sithum_Manusha_SE_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error('Download error:', err);
      window.open('/Sithum_Manusha_SE_CV.pdf', '_blank');
    }
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = (formData.get('name') as string).trim();
    const email = (formData.get('email') as string).trim();
    const message = (formData.get('message') as string).trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.', 'warning');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    try {
      const response = await fetch("https://formsubmit.co/ajax/bf69a687f8f8aad8c7c00f1d29a1bfa6", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `💼 New Portfolio Message from ${name}`,
          _template: "table"
        })
      });

      if (response.ok) {
        showToast(`Thank you, ${name}! Your message has been sent successfully. 🌟`, 'success');
        form.reset();
      } else {
        showToast('Problem sending message. Please try again.', 'warning');
      }
    } catch (err) {
      console.error(err);
      showToast('Oops! Network error. Please try again.', 'warning');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }
  };


  // Skills slider calculations (show max 3 at a time if > 3)
  const maxSkillsStart = Math.max(0, skillsCategories.length - 3);
  const visibleSkills = skillsCategories.length > 3
    ? skillsCategories.slice(skillsStartIndex, skillsStartIndex + 3)
    : skillsCategories;

  // Certifications slider calculations (show max 3 at a time if > 3)
  const filteredCerts = allCertifications.filter(cert => certFilter === 'all' || cert.category === certFilter);
  const maxCertStart = Math.max(0, filteredCerts.length - 3);
  const visibleCerts = filteredCerts.length > 3
    ? filteredCerts.slice(certStartIndex, certStartIndex + 3)
    : filteredCerts;

  // Leadership slider calculations (show max 3 at a time if > 3)
  const maxLeadershipStart = Math.max(0, leadershipActivities.length - 3);
  const visibleLeadership = leadershipActivities.length > 3
    ? leadershipActivities.slice(leadershipStartIndex, leadershipStartIndex + 3)
    : leadershipActivities;

  // Framer Motion reusable variants
  const sectionVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } }
  };

  return { theme, setTheme, scrollProgress, setScrollProgress, navbarScrolled, setNavbarScrolled, isCommandPaletteOpen, setIsCommandPaletteOpen, activeSection, setActiveSection, isMobileMenuOpen, setIsMobileMenuOpen, isLoading, setIsLoading, activeProjectId, setActiveProjectId, activeBugAuditId, setActiveBugAuditId, previewCert, setPreviewCert, isCvPreviewOpen, setIsCvPreviewOpen, projectSlideIndex, setProjectSlideIndex, isPlayingQaVideo, setIsPlayingQaVideo, certFilter, setCertFilter, certStartIndex, setCertStartIndex, skillsStartIndex, setSkillsStartIndex, leadershipStartIndex, setLeadershipStartIndex, toasts, setToasts, handleCardMouseMove, handleCardMouseLeave, showToast, toggleTheme, showBackToTop, setShowBackToTop, handleBackToTop, handleDownloadCV, handleContactSubmit, maxSkillsStart, visibleSkills, filteredCerts, maxCertStart, visibleCerts, maxLeadershipStart, visibleLeadership, sectionVariants, isAskOpen, setIsAskOpen, askSeed, setAskSeed, openAsk, isTerminalOpen, setIsTerminalOpen, openTerminal };
}

export type PortfolioState = ReturnType<typeof usePortfolioState>;
const PortfolioContext = createContext<PortfolioState | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const value = usePortfolioState();
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePortfolio(): PortfolioState {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
