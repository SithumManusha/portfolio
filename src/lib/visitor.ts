/** Who is looking at the portfolio. The choice only changes the order of sections. */
export type Visitor = 'recruiter' | 'developer' | 'browsing';

export const VISITOR_KEY = 'portfolio.visitor';
export const SEEN_KEY = 'portfolio.seen';

/** Section ids in page order for each visitor. Hero and the bento overview always come first. */
export const SECTION_ORDER: Record<Visitor, string[]> = {
  recruiter: ['top-picks', 'education', 'skills', 'certifications', 'projects', 'leadership', 'contact'],
  developer: ['projects', 'skills', 'top-picks', 'education', 'certifications', 'leadership', 'contact'],
  browsing: ['top-picks', 'education', 'skills', 'certifications', 'projects', 'leadership', 'contact']
};

export const SECTION_LABELS: Record<string, string> = {
  overview: 'Overview',
  'top-picks': 'Top 10',
  education: 'Education',
  skills: 'Skills',
  certifications: 'Certificates',
  projects: 'Projects',
  leadership: 'Community',
  contact: 'Contact'
};

export function readVisitor(): Visitor | null {
  try {
    const v = localStorage.getItem(VISITOR_KEY);
    return v === 'recruiter' || v === 'developer' || v === 'browsing' ? v : null;
  } catch {
    return null;
  }
}

export function saveVisitor(v: Visitor) {
  try { localStorage.setItem(VISITOR_KEY, v); } catch { /* private mode */ }
}

export function readSeen(): string[] {
  try {
    const raw = sessionStorage.getItem(SEEN_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveSeen(list: string[]) {
  try { sessionStorage.setItem(SEEN_KEY, JSON.stringify(list)); } catch { /* private mode */ }
}
