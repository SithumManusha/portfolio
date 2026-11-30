import { projectsData } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

// Short recruiter-facing labels for the 7 featured systems.
const SHORT_LABELS: Record<string, string> = {
  ryzera: 'Super POS',
  swiftdrop: 'SwiftDrop',
  careerflow: 'CareerFlow',
  ledgerly: 'Ledgerly',
  'pulse-ai': 'Pulse AI',
  'automation-qa': 'Automation QA',
  'robotic-sorting': 'Robotic Sorting',
};

export function ProjectQuickJump() {
  const { projectSlideIndex, setProjectSlideIndex, setIsPlayingQaVideo } = usePortfolio();

  return (
    <div className="project-jump" role="tablist" aria-label="Jump to a featured project">
      {projectsData.map((project, index) => {
        const isActive = index === projectSlideIndex;
        const isGroup = project.teamBadge?.type === 'duo';
        return (
          <button
            key={project.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`project-jump-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => {
              setProjectSlideIndex(index);
              setIsPlayingQaVideo(false);
            }}
          >
            <span>{SHORT_LABELS[project.id] ?? project.title}</span>
            {project.id === 'automation-qa' && <i className="fa-solid fa-video" aria-label="includes video demo"></i>}
            <span className={`project-jump-kind ${isGroup ? 'is-group' : ''}`} title={isGroup ? 'Group project' : 'Individual project'}>
              {isGroup ? 'group' : 'solo'}
            </span>
          </button>
        );
      })}
    </div>
  );
}
