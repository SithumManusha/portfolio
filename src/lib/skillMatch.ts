import type { ProjectItem } from '../data/projects';
import { projectDetailsData } from '../data/projectDetails';

/** Lower-case a skill or tag and drop versions and notes: "Spring Boot 3.5" -> "spring boot", "PostgreSQL (Neon)" -> "postgresql". */
function clean(s: string) {
  return s
    .toLowerCase()
    .replace(/\(.*?\)/g, '')
    .replace(/\s+\d+(\.\d+)*\s*$/g, '')
    .trim();
}

const ALIASES: Record<string, string[]> = {
  'restful apis': ['rest apis', 'restful apis'],
  'github actions': ['github actions'],
  'docker': ['docker', 'docker compose']
};

/** Keys a skill is known by. "Node.js & Express" -> ["node.js", "express"]. */
export function skillKeys(skill: string): string[] {
  const c = clean(skill);
  if (ALIASES[c]) return ALIASES[c];
  return c.split(/\s*&\s*/).map(k => k.trim()).filter(Boolean);
}

/** Every tech a project lists: its card tags plus the tech layers in its case study. */
function projectTech(p: ProjectItem): string[] {
  const layers = projectDetailsData[p.detailsId]?.techLayers ?? [];
  return [...p.tags, ...layers.flatMap(l => l.technologies)];
}

/** Base skills that are not tagged by name but sit under other tech: SQL under every SQL database, HTML/CSS/JS under every web UI. */
const DERIVED: Record<string, string[]> = {
  sql: ['postgresql', 'mysql', 'sqlite'],
  html5: ['react', 'next.js', 'php', 'tailwind css'],
  css3: ['react', 'next.js', 'php', 'tailwind css'],
  javascript: ['javascript', 'react', 'node.js']
};

/** Projects whose tags or case-study tech layers mention the skill. */
export function projectsUsing(skill: string, projects: ProjectItem[]): ProjectItem[] {
  const keys = DERIVED[clean(skill)] ?? skillKeys(skill);
  return projects.filter(p =>
    projectTech(p).some(tag => {
      const t = clean(tag);
      return keys.some(k => t === k || t.startsWith(k + ' '));
    })
  );
}
