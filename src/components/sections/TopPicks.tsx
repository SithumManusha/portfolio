import { useRef } from 'react';
import { motion } from 'framer-motion';
import { allCertifications, projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

type Pick = { kicker: string; title: string; sub: string } & ({ project: string } | { section: string });

const certCount = allCertifications.length;

/** Ranked highlights. Every line comes from the CV or the project data; keep it true. */
const PICKS: Pick[] = [
  { kicker: 'Latest', title: 'Ruwanara Royal Majestry', sub: 'Hall module with double-booking prevention', project: 'ruwanara' },
  { kicker: 'Microservices', title: 'SwiftDrop', sub: 'Spring Boot parcel service and pricing, with 26 JUnit tests', project: 'swiftdrop' },
  { kicker: '33 tests', title: 'CareerFlow', sub: 'CV match scoring and Gemini mock interviews', project: 'careerflow' },
  { kicker: '71 tests', title: 'Ledgerly', sub: 'Budgets, bill splitting and a financial health score', project: 'ledgerly' },
  { kicker: 'Offline-first', title: 'Super POS', sub: 'Sync section, NestJS sync API and Socket.io notifications', project: 'ryzera' },
  { kicker: 'AI + PHP', title: 'Pulse AI Blog Engine', sub: 'Gemini API, Docker and GitHub Actions CI', project: 'pulse-ai' },
  { kicker: 'Test automation', title: 'AutomationExercise QA', sub: 'Playwright with the Page Object Model, run in CI', project: 'automation-qa' },
  { kicker: 'Academics', title: 'University of Moratuwa', sub: 'B.Sc. (Hons) IT & Management, CGPA 3.23', section: 'education' },
  { kicker: 'Credentials', title: `${certCount} certificates`, sub: 'Testing, cloud and AI courses', section: 'certifications' },
  { kicker: 'Open to work', title: 'Looking for an internship', sub: 'Software Engineering or Full Stack Developer Intern', section: 'contact' }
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
