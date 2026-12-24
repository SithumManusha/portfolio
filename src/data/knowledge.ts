// Builds the fact sheet the "Ask my portfolio" assistant answers from.
// Everything comes from the same data files the site renders, so the
// assistant can never know more (or something different) than the site says.
// Imports use .ts extensions so vite.config.ts can load this file too.
import { profile } from './profile.ts';
import { projectsData } from './projects.ts';
import { skillsCategories } from './skills.ts';
import { allCertifications } from './certifications.ts';
import { leadershipActivities } from './leadership.ts';

export interface KnowledgeChunk {
  id: string;
  title: string;
  text: string;
  keywords: string;
}

export function buildKnowledge(): KnowledgeChunk[] {
  const c = profile.contact;
  const chunks: KnowledgeChunk[] = [
    {
      id: 'about',
      title: 'About Sithum',
      text: `${profile.name}: ${profile.headline}. Based in ${profile.location}. ${profile.availability}`,
      keywords: 'about who summary intro start join available availability when internship date role looking location where based'
    },
    {
      id: 'education',
      title: 'Education',
      text: profile.education.join(' '),
      keywords: 'education degree university moratuwa uom gpa cgpa results study student law ousl school a/l o/l'
    },
    {
      id: 'contact',
      title: 'Contact',
      text: `Email ${c.email}, phone ${c.phone}, LinkedIn ${c.linkedin}, GitHub ${c.github}, CV ${c.cv}. ${profile.references}`,
      keywords: 'contact email phone call hire reach linkedin github cv resume download references'
    }
  ];

  for (const p of projectsData) {
    const parts = [
      `${p.title} (${p.category}).`,
      p.teamBadge ? `${p.teamBadge.type === 'solo' ? 'Individual project' : 'Team project'}; his role: ${p.teamBadge.role}.` : '',
      p.desc,
      p.myContributions?.length ? `His contributions: ${p.myContributions.join(' ')}` : '',
      `Tech: ${p.tags.join(', ')}.`,
      p.liveUrl ? `Live demo: ${p.liveUrl}.` : '',
      `Code: ${p.githubUrl}.`
    ];
    chunks.push({
      id: `project-${p.id}`,
      title: p.title,
      text: parts.filter(Boolean).join(' '),
      keywords: `project projects built build ${p.title} ${p.category} ${p.tags.join(' ')}`.toLowerCase()
    });
  }

  chunks.push({
    id: 'skills',
    title: 'Skills',
    text: skillsCategories.map(cat => `${cat.title}: ${cat.skills.map(s => s.name).join(', ')}.`).join(' '),
    keywords: 'skills stack technologies languages frameworks tools know java python react spring database testing docker ' +
      skillsCategories.flatMap(cat => cat.skills.map(s => s.name)).join(' ').toLowerCase()
  });

  chunks.push({
    id: 'certifications',
    title: 'Certifications',
    text: allCertifications.map(ct => `${ct.title} (${ct.issuer}, ${ct.date}).`).join(' '),
    keywords: 'certifications certificates courses certified aws ' + allCertifications.map(ct => ct.title).join(' ').toLowerCase()
  });

  chunks.push({
    id: 'leadership',
    title: 'Leadership & volunteering',
    text: leadershipActivities
      .map(l => `${l.name}: ${l.roles.map(r => `${r.title} (${r.period})`).join(', ')}.`)
      .join(' '),
    keywords: 'leadership volunteering committee team club organizing extracurricular ' +
      leadershipActivities.map(l => l.name).join(' ').toLowerCase()
  });

  return chunks;
}

export function knowledgeText(): string {
  return buildKnowledge().map(k => `## ${k.title}\n${k.text}`).join('\n\n');
}

const STOP = new Set('a an the is are was were do does did he his him she her it of in on for to and or with what which who how can has have about any tell me you your sithum manusha know knows use uses used experience projects project'.split(' '));

function firstSentences(text: string, n: number): string {
  return text.split(/(?<=[.!?])\s+(?=[A-Z])/).slice(0, n).join(' ').trim();
}

/** Offline answer used when the AI service is not available: a short answer built from the site's facts. */
export function localAnswer(question: string): string {
  const q = question.toLowerCase();
  const words = q.replace(/[^a-z0-9+.#/ ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
  if (words.length === 0) return 'Ask me about his projects, skills, education, availability or how to contact him.';

  // "Does he know X?" -> list the projects that use X.
  const tech = words.find(w => w.length > 2 && projectsData.some(p => p.tags.some(t => t.toLowerCase().includes(w))));
  const named = projectsData.find(p => words.some(w => w.length > 3 && p.title.toLowerCase().includes(w)));
  if (tech && !named) {
    const uses = projectsData.filter(p => p.tags.some(t => t.toLowerCase().includes(tech)));
    const label = uses.flatMap(p => p.tags).filter(t => t.toLowerCase().includes(tech)).sort((a, b) => a.length - b.length)[0] || tech;
    return `Yes. He has used ${label} in: ` + uses.map(p => `${p.title} (${p.teamBadge?.type === 'solo' ? 'individual project' : 'team project'})`).join(', ') + '. Ask about one of them for details.';
  }
  if (named) {
    const role = named.teamBadge ? ` ${named.teamBadge.type === 'solo' ? 'Individual project' : 'Team project'}; his part: ${named.teamBadge.role}.` : '';
    const links = [named.liveUrl ? `Live: ${named.liveUrl}` : '', `Code: ${named.githubUrl}`].filter(Boolean).join(' | ');
    return `${named.title}: ${firstSentences(named.desc, 2)}${role}\n${links}`;
  }

  const scored = buildKnowledge()
    .map(k => {
      const hay = `${k.title} ${k.keywords} ${k.text}`.toLowerCase();
      const score = words.reduce((s, w) => s + (k.keywords.includes(w) ? 3 : 0) + (hay.includes(w) ? 1 : 0), 0);
      return { k, score };
    })
    .filter(x => x.score >= 3)
    .sort((a, b) => b.score - a.score);
  if (scored.length === 0) {
    return "I couldn't find that on this portfolio. You can email Sithum at " + profile.contact.email + '.';
  }
  const best = scored[0].k;
  return `${best.title}: ${best.id.startsWith('project-') ? firstSentences(best.text, 3) : best.text}`;
}
