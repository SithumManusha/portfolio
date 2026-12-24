import { motion } from 'framer-motion';
import { projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';
import { shortcutLabel } from '../../lib/platform';

const STACK = [
  { name: 'Java', icon: 'fa-brands fa-java' },
  { name: 'Spring Boot', icon: 'fa-solid fa-leaf' },
  { name: 'React', icon: 'fa-brands fa-react' },
  { name: 'Next.js', icon: 'fa-solid fa-layer-group' },
  { name: 'TypeScript', icon: 'fa-solid fa-file-code' },
  { name: 'Python', icon: 'fa-brands fa-python' },
  { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
  { name: 'Docker', icon: 'fa-brands fa-docker' }
];

const tile = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.06, ease: 'easeOut' as const } })
};

/** "At a glance" bento grid: the first thing a recruiter sees after the hero. */
export function Bento() {
  const { setActiveProjectId, openAsk, openTerminal, setIsCommandPaletteOpen, toggleTheme, theme } = usePortfolio();
  const featured = projectsData[0];
  const liveCount = projectsData.filter(p => p.liveUrl).length;
  const motionProps = (i: number) => ({ custom: i, variants: tile, initial: 'hidden', whileInView: 'visible', viewport: { once: true, amount: 0.2 } });

  return (
    <section className="bento-section" id="overview" aria-label="At a glance">
      <div className="bento-grid">
        <motion.button type="button" className="bento-tile bento-featured" onClick={() => setActiveProjectId(featured.detailsId)} {...motionProps(0)}>
          <img src={featured.image} alt={featured.alt} loading="lazy" decoding="async" width={1600} height={900} />
          <span className="bento-kicker"><span className="bento-dot" /> Latest project</span>
          <span className="bento-featured-body">
            <strong>{featured.title}</strong>
            <span>{featured.teamBadge?.role}</span>
            <span className="bento-link">Open case study <i className="fa-solid fa-arrow-right" /></span>
          </span>
        </motion.button>

        <motion.div className="bento-tile bento-stat" {...motionProps(1)}>
          <span className="bento-kicker">Looking for</span>
          <strong className="bento-big">Internship</strong>
          <span>Software Engineering or Full Stack</span>
        </motion.div>

        <motion.a href="#projects" className="bento-tile bento-stat" {...motionProps(2)}>
          <span className="bento-kicker">Shipped</span>
          <strong className="bento-big">{projectsData.length} projects</strong>
          <span>{liveCount} with live demos</span>
        </motion.a>

        <motion.button type="button" className="bento-tile bento-ask" onClick={() => openAsk()} {...motionProps(3)}>
          <span className="bento-kicker"><i className="fa-solid fa-wand-magic-sparkles" /> Ask my portfolio</span>
          <strong>Have a question? Ask the AI assistant.</strong>
          <span className="bento-chip-row">
            <span className="bento-chip">What role is he looking for?</span>
            <span className="bento-chip">Spring Boot projects?</span>
          </span>
        </motion.button>

        <motion.div className="bento-tile bento-stack" {...motionProps(4)}>
          <span className="bento-kicker">Core stack</span>
          <ul>
            {STACK.map(s => (
              <li key={s.name}><i className={s.icon} aria-hidden="true" /> {s.name}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="bento-tile bento-tests" {...motionProps(5)}>
          <span className="bento-kicker">Tested &amp; shipped</span>
          <strong>JUnit · Pytest · Vitest · Playwright</strong>
          <span>CI/CD with GitHub Actions and Docker</span>
        </motion.div>

        <motion.button type="button" className="bento-tile bento-terminal" onClick={openTerminal} {...motionProps(6)}>
          <span className="bento-kicker">Developer mode</span>
          <code><span className="bento-prompt">sithum@portfolio:~$</span> help<span className="bento-caret" /></code>
          <span>Explore this site from a terminal</span>
        </motion.button>

        <motion.div className="bento-tile bento-shortcuts" {...motionProps(7)}>
          <span className="bento-kicker">Shortcuts</span>
          <button type="button" className="bento-key-btn" onClick={openTerminal}>
            <i className="fa-solid fa-terminal" /> Terminal mode
          </button>
          <button type="button" className="bento-key-btn" onClick={() => setIsCommandPaletteOpen(true)}>
            <kbd>{shortcutLabel()}</kbd> Jump anywhere
          </button>
          <button type="button" className="bento-key-btn" onClick={toggleTheme}>
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} /> {theme === 'dark' ? 'Light' : 'Dark'} mode
          </button>
        </motion.div>
      </div>
    </section>
  );
}
