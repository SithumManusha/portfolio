import { useState } from 'react';
import { projectDetailsData } from '../../data';

// Edge labels describe how each layer talks to the next. They are taken from
// the verified project write-ups (tech layers + architecture paragraphs).
const EDGE_LABELS: Record<string, string[]> = {
  ruwanara: ['REST + JWT', 'Prisma ORM', ''],
  ryzera: ['REST /sync + Socket.io', 'Prisma ORM', 'Vercel deploy'],
  swiftdrop: ['REST API', 'Outbox → RabbitMQ', ''],
  careerflow: ['REST', 'Async worker calls', ''],
  ledgerly: ['tRPC 11 + SSE', 'Drizzle ORM', 'CI/CD'],
};

const stripEmoji = (label: string) => label.replace(/^[^\p{L}\p{N}]+/u, '').trim();

export function ArchitectureFlow({ projectId }: { projectId: string }) {
  const project = projectDetailsData[projectId];
  const [active, setActive] = useState(0);
  if (!project?.techLayers?.length) return null;

  const layers = project.techLayers;
  const edges = EDGE_LABELS[projectId] ?? [];
  const current = layers[active];

  return (
    <div className="arch-flow" aria-label={`${project.title} system architecture`}>
      <div className="arch-flow-head">
        <span className="arch-flow-title"><i className="fa-solid fa-diagram-project"></i> System architecture</span>
        <span className="arch-flow-hint mono">Select a layer to see what it does</span>
      </div>

      <ol className="arch-flow-track">
        {layers.map((layer, i) => (
          <li key={layer.layer} className="arch-flow-step">
            <button
              type="button"
              className={`arch-node ${i === active ? 'is-active' : ''}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className="arch-node-label">{stripEmoji(layer.layer)}</span>
              <span className="arch-node-tech mono">
                {layer.technologies.slice(0, 3).join(' · ')}
                {layer.technologies.length > 3 ? ` +${layer.technologies.length - 3}` : ''}
              </span>
            </button>
            {i < layers.length - 1 && (
              <span className="arch-edge" aria-hidden="true">
                <span className="arch-edge-line"></span>
                {edges[i] && <span className="arch-edge-label mono">{edges[i]}</span>}
              </span>
            )}
          </li>
        ))}
      </ol>

      <div className="arch-flow-detail">
        <div className="arch-flow-detail-role">{current.role}</div>
        <ul className="arch-flow-detail-tech">
          {current.technologies.map(t => <li key={t} className="mono">{t}</li>)}
        </ul>
      </div>

      {project.databaseSchema?.tables?.length > 0 && (
        <div className="arch-flow-schema">
          <span className="arch-flow-schema-label mono"><i className="fa-solid fa-database"></i> {project.databaseSchema.title}</span>
          <ul>
            {project.databaseSchema.tables.map(t => <li key={t} className="mono">{t}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
