import { useRef } from 'react';
import { motion } from 'framer-motion';
import { allCertifications, projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

type Pick = { kicker: string; title: string; sub: string } & ({ project: string } | { section: string });

const certCount = allCertifications.length;

/** Ranked highlights. Every line comes from the CV or the project data; keep it true. */
const PICKS: Pick[] = [
  { kicker: 'Flagship', title: 'Ruwanara Royal Majestry', sub: 'Hall reservations module, built end to end', project: 'ruwanara' },
  { kicker: 'Offline-first', title: 'Super POS', sub: 'IndexedDB queue and a three-way conflict resolver', project: 'ryzera' },
  { kicker: 'Live demo', title: 'SwiftDrop', sub: 'Spring Boot, RabbitMQ and PostGIS, with JUnit and Vitest tests', project: 'swiftdrop' },
  { kicker: 'Microservices', title: 'CareerFlow', sub: 'Spring Boot gateway, FastAPI worker and Gemini mock interviews', project: 'careerflow' },
  { kicker: 'AI + PHP', title: 'Pulse AI Blog Engine', sub: 'Gemini API, Docker and GitHub Actions CI', project: 'pulse-ai' },
  { kicker: '68 tests', title: 'Ledgerly', sub: 'Finance analytics with OpenAI insights and Vitest', project: 'ledgerly' },
  { kicker: 'Test automation', title: 'AutomationExercise QA', sub: 'Playwright with the Page Object Model, run in CI', project: 'automation-qa' },
  { kicker: 'Academics', title: 'University of Moratuwa', sub: 'B.Sc. (Hons) IT & Management, CGPA 3.23', section: 'education' },
  { kicker: 'Credentials', title: `${certCount} certificates`, sub: 'Testing, cloud and AI courses', section: 'certifications' },
  { kicker: 'Available', title: 'From late Jan 2027', sub: '6-month full-time software engineering internship', section: 'contact' }
];

export function TopPicks() {
  const { sectionVariants, setActiveProjectId } = usePortfolio();
  const rowRef = useRef<HTMLDivElement>(null);

  const open = (p: Pick) => {
    if ('project' in p) {
      const proj = projectsData.find(x => x.id === p.project);
      if (proj) setActiveProjectId(proj.detailsId);
    } else {
      document.getElementById(p.section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollBy = (dir: 1 | -1) => {
    const row = rowRef.current;
    if (row) row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <motion.section className="top-picks" id="top-picks"
      variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}
    >
      <div className="top-picks-head">
        <div>
          <span className="section-eyebrow" style={{ display: 'block', marginBottom: '8px' }}>// QUICK READ</span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>Top 10 Highlights</h2>
          <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '640px' }}>
            The short version of my CV, ranked. Open any card for the full story.
          </p>
        </div>
        <div className="top-picks-arrows">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous highlights"><i className="fa-solid fa-arrow-left" /></button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next highlights"><i className="fa-solid fa-arrow-right" /></button>
        </div>
      </div>

      <div className="top-picks-row" ref={rowRef}>
        {PICKS.map((p, i) => (
          <button key={p.title} type="button" className="pick-card" onClick={() => open(p)}>
            <span className="pick-num" aria-hidden="true">{i + 1}</span>
            <span className="pick-body">
              <span className="pick-kicker">{p.kicker}</span>
              <strong>{p.title}</strong>
              <span className="pick-sub">{p.sub}</span>
              <span className="pick-go">{'project' in p ? 'Open case study' : 'Go to section'} <i className="fa-solid fa-arrow-right" /></span>
            </span>
          </button>
        ))}
      </div>
    </motion.section>
  );
}
