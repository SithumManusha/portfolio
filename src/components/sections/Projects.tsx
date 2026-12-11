import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectQuickJump, quickJumpLock } from '../features/ProjectQuickJump';
import { projectsData } from '../../data';
import { Pager } from '../features/Pager';

const PAGE_SIZE = 3;
const PAGE_COUNT = Math.ceil(projectsData.length / PAGE_SIZE);
import { usePortfolio } from '../../context/PortfolioContext';

type Project = (typeof projectsData)[number];

const MOCKUP_URLS: Record<string, string> = {
  ruwanara: 'ruwanara-royal-majestry-backend-sigma.vercel.app',
  ryzera: 'pos-system-pos-web-app.vercel.app',
  ledgerly: 'ledgerly-nine-rust.vercel.app',
  careerflow: 'careerflow-pink.vercel.app',
  'pulse-ai': 'pulse-ai-blog-engine.azurewebsites.net',
  swiftdrop: 'swiftdrop-zentrix.duckdns.org',
  'automation-qa': 'github.com/SithumManusha/AutomationExercise-Playwright-TS',
  'robotic-sorting': 'github.com/SithumManusha/robotic-sorting-system',
};

const DOMAIN_LABELS: Record<string, string> = {
  ruwanara: 'Full-Stack Booking Platform',
  'robotic-sorting': 'Mechatronics & Embedded Architecture',
  'pulse-ai': 'Generative AI & MVC Architecture',
  swiftdrop: 'Microservices & Cloud',
  'automation-qa': 'E2E & REST API Test Automation Framework',
};

function ProjectMedia({ project, featured }: { project: Project; featured: boolean }) {
  const { isPlayingQaVideo, setIsPlayingQaVideo } = usePortfolio();
  const isQa = project.id === 'automation-qa';

  return (
    <div className="pgrid-media">
      <div className="browser-mockup-header">
        <div className="browser-mockup-dots">
          <span className="browser-dot browser-dot-red"></span>
          <span className="browser-dot browser-dot-yellow"></span>
          <span className="browser-dot browser-dot-green"></span>
        </div>
        <div className="browser-mockup-url-bar">
          <i className="fa-solid fa-lock" style={{ fontSize: '0.62rem', color: '#10b981' }}></i>
          <span>{MOCKUP_URLS[project.id]}</span>
        </div>
      </div>

      <div className="pgrid-media-body">
        <span className="pgrid-domain">
          <span className="pgrid-domain-dot"></span>
          {DOMAIN_LABELS[project.id] ?? 'Full-Stack Web App'}
        </span>

        {isQa && isPlayingQaVideo ? (
          <video autoPlay controls playsInline poster="/playwright_demo_thumbnail.webp" className="pgrid-shot" style={{ background: '#000' }}>
            <source src="/playwright_e2e_full_showcase_extended.mp4" type="video/mp4" />
            <source src="/playwright_e2e_full_showcase_extended.webm" type="video/webm" />
            Your browser does not support the video tag.
          </video>
        ) : isQa ? (
          <button type="button" className="pgrid-play" onClick={() => setIsPlayingQaVideo(true)} aria-label="Play the 25 second Playwright demo">
            <img src={project.image} alt={project.alt} className="pgrid-shot" loading="lazy" decoding="async" width={1280} height={720} />
            <span className="pgrid-play-chip">
              <span className="pgrid-play-icon"><i className="fa-solid fa-play"></i></span>
              Click to Watch 25s Demo
            </span>
          </button>
        ) : (
          <img
            src={project.image}
            alt={project.alt}
            className="pgrid-shot"
            loading={featured ? 'eager' : 'lazy'}
            decoding="async"
            width={1600}
            height={900}
          />
        )}

        <div className="pgrid-pills">
          {project.featurePills.map((pill, idx) => (
            <span key={idx} className="pgrid-pill">
              <i className={pill.icon}></i> {pill.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  const { setActiveProjectId, isPlayingQaVideo, setIsPlayingQaVideo } = usePortfolio();
  const index = projectsData.findIndex(p => p.id === project.id);

  return (
    <motion.article
      id={`project-${project.id}`}
      className={`pgrid-card ${featured ? 'is-featured' : ''}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35 }}
    >
      <ProjectMedia project={project} featured={featured} />

      <div className="pgrid-body">
        <div>
          <div className="pgrid-meta">
            <span className="pgrid-category">
              <span className="pgrid-index">{String(index + 1).padStart(2, '0')}</span>
              {project.category}
            </span>
            {project.teamBadge && (
              <span className={`project-team-badge ${project.teamBadge.type}`}>
                <i className={project.teamBadge.type === 'duo' ? 'fa-solid fa-users' : 'fa-solid fa-user'}></i>
                {project.teamBadge.label}
              </span>
            )}
          </div>

          <h3 className="pgrid-title">{project.title}</h3>
          <p className="pgrid-desc">{project.desc}</p>

          {project.myContributions && project.myContributions.length > 0 && (
            <div className="project-cv-highlights-box">
              <div className="cv-highlights-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <i className="fa-solid fa-crown" style={{ color: '#10b981' }}></i>
                  <span>{project.teamBadge?.type === 'solo' ? 'CORE ARCHITECTURAL HIGHLIGHTS' : 'MY CORE SUBSYSTEM & DIRECT CONTRIBUTIONS'}</span>
                </div>
                {project.teamBadge?.role && <span className="cv-highlights-role-badge">{project.teamBadge.role}</span>}
              </div>
              <ul className="cv-highlights-list">
                {project.myContributions.map((hl, hlIdx) => {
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

          <div className="pgrid-tags">
            {project.tags.map(tag => (
              <span key={tag} className="project-tag">{tag}</span>
            ))}
          </div>
        </div>

        <div className="pgrid-actions">
          {project.id === 'automation-qa' ? (
            <button type="button" onClick={() => setIsPlayingQaVideo(prev => !prev)} className="btn btn-primary cursor-pointer">
              <i className={`fa-solid ${isPlayingQaVideo ? 'fa-pause' : 'fa-circle-play'}`}></i>
              {isPlayingQaVideo ? 'Pause Video' : 'Watch Execution Video'}
            </button>
          ) : project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <i className="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
            </a>
          ) : null}

          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <i className="fa-brands fa-github"></i> GitHub Repo
          </a>

          <button type="button" onClick={() => setActiveProjectId(project.detailsId)} className="btn btn-secondary cursor-pointer">
            <i className="fa-solid fa-circle-info"></i> Project Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const { sectionVariants, projectSlideIndex, setProjectSlideIndex } = usePortfolio();
  const [page, setPage] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const visible = projectsData.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  // A quick-jump pill (or a #project-... link) for a card on another page switches to that page.
  useEffect(() => {
    const target = Math.floor(projectSlideIndex / PAGE_SIZE);
    if (projectSlideIndex >= 0 && target !== page) setPage(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectSlideIndex]);

  useEffect(() => {
    const fromHash = () => {
      const idx = projectsData.findIndex(p => `#project-${p.id}` === window.location.hash);
      if (idx === -1) return;
      setPage(Math.floor(idx / PAGE_SIZE));
      setTimeout(() => document.getElementById(`project-${projectsData[idx].id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const changePage = (p: number) => {
    quickJumpLock.until = Date.now() + 1200;
    setPage(p);
    setProjectSlideIndex(p * PAGE_SIZE);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Highlight the quick-jump pill of the card that sits in the middle of the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (Date.now() < quickJumpLock.until) return;
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const idx = projectsData.findIndex(p => `project-${p.id}` === entry.target.id);
          if (idx !== -1) setProjectSlideIndex(idx);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    projectsData.forEach(p => {
      const el = document.getElementById(`project-${p.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [setProjectSlideIndex, page]);
  return (
    <motion.section
      className="projects"
      id="projects"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      style={{ maxWidth: '1280px', margin: '0 auto', padding: '90px 24px 80px' }}
    >
      <div style={{ marginBottom: '36px' }}>
        <span className="section-eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
          // 04 &bull; FEATURED ENGINEERING WORK
        </span>
        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>
          Featured Projects
        </h2>
        <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
        <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '640px' }}>
          Team and solo projects with offline-first sync, relational databases, and automated tests. Each card says what I built myself.
        </p>
      </div>

      {/* Quick-jump bar: all 7 systems, scrolls to each card */}
      <ProjectQuickJump />

      <div className="pgrid is-paged" ref={gridRef} style={{ scrollMarginTop: '90px' }}>
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} featured={false} />
        ))}
      </div>

      <Pager page={page} pageCount={PAGE_COUNT} total={projectsData.length} pageSize={PAGE_SIZE} onChange={changePage} label="projects" />
    </motion.section>
  );
}
