import { projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

// Short recruiter-facing labels for the 7 featured systems.
const SHORT_LABELS: Record<string, string> = {
  ruwanara: 'Ruwanara',
  ryzera: 'Super POS',
  swiftdrop: 'SwiftDrop',
  careerflow: 'CareerFlow',
  ledgerly: 'Ledgerly',
  'pulse-ai': 'Pulse AI',
  'automation-qa': 'Automation QA',
  'robotic-sorting': 'Robotic Sorting',
};

/** After a pill click, the scroll observer in Projects leaves the highlight alone until this time. */
export const quickJumpLock = { until: 0 };

export function ProjectQuickJump() {
  const { projectSlideIndex, setProjectSlideIndex } = usePortfolio();

  return (
    <nav className="project-jump" aria-label="Jump to a featured project">
      {projectsData.map((project, index) => {
        const isActive = index === projectSlideIndex;
        const isGroup = project.teamBadge?.type === 'duo';
        return (
          <a
            key={project.id}
            href={`#project-${project.id}`}
            aria-current={isActive ? 'true' : undefined}
            className={`project-jump-pill ${isActive ? 'is-active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              quickJumpLock.until = Date.now() + 1200;
              setProjectSlideIndex(index);
              // The card may be on another page; wait for it to render before scrolling.
              setTimeout(() => document.getElementById(`project-${project.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
            }}
          >
            <span>{SHORT_LABELS[project.id] ?? project.title}</span>
            {project.id === 'automation-qa' && <i className="fa-solid fa-video" aria-label="includes video demo"></i>}
            <span className={`project-jump-kind ${isGroup ? 'is-group' : ''}`} title={isGroup ? 'Group project' : 'Individual project'}>
              {isGroup ? 'group' : 'solo'}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
