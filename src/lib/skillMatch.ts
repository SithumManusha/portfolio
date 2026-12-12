import type { ProjectItem } from '../data/projects';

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

/** Projects whose tags mention the skill. */
export function projectsUsing(skill: string, projects: ProjectItem[]): ProjectItem[] {
  const keys = skillKeys(skill);
  return projects.filter(p =>
    p.tags.some(tag => {
      const t = clean(tag);
      return keys.some(k => t === k || t.startsWith(k + ' '));
    })
  );
}
