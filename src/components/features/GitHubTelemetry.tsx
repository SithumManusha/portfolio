import { useEffect, useState } from 'react';

const GITHUB_USER = 'SithumManusha';
const CACHE_KEY = 'gh-telemetry-v2';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours: stays well under the 60 req/h anonymous limit

interface Telemetry {
  publicRepos: number;
  followers: number;
  stars: number;
  languages: { name: string; share: number; repos?: number }[];
  updatedAt: string | null;
  live: boolean;
}

// Shown when the API is unreachable or rate-limited. Language order mirrors the
// stack used across the featured projects; percentages are not claimed here.
const FALLBACK: Telemetry = {
  publicRepos: 0,
  followers: 0,
  stars: 0,
  languages: [
    { name: 'Java', share: 0 },
    { name: 'TypeScript', share: 0 },
    { name: 'Python', share: 0 },
  ],
  updatedAt: null,
  live: false,
};

const LANG_COLORS: Record<string, string> = {
  Java: '#b07219',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  PHP: '#4F5D95',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#563d7c',
};

interface Repo { fork: boolean; stargazers_count: number; language: string | null; }

function readCache(): Telemetry | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: Telemetry };
    if (Date.now() - parsed.at > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data: Telemetry) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* storage unavailable */ }
}

async function fetchTelemetry(signal: AbortSignal): Promise<Telemetry> {
  const headers = { Accept: 'application/vnd.github+json' };
  const [userRes, repoRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`, { headers, signal }),
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`, { headers, signal }),
  ]);
  if (!userRes.ok || !repoRes.ok) throw new Error(`GitHub API ${userRes.status}/${repoRes.status}`);
  const user = await userRes.json();
  const repos = (await repoRes.json()) as Repo[];
  const own = repos.filter(r => !r.fork);

  // Primary language per public repository, counted by repo (one API call, no per-repo requests).
  const counts = new Map<string, number>();
  for (const r of own) {
    if (!r.language) continue;
    counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  const languages = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, n]) => ({ name, share: Math.round((n / total) * 100), repos: n }));

  return {
    publicRepos: user.public_repos ?? own.length,
    followers: user.followers ?? 0,
    stars: own.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0),
    languages: languages.length ? languages : FALLBACK.languages,
    updatedAt: new Date().toISOString(),
    live: true,
  };
}

export function GitHubTelemetry() {
  const [data, setData] = useState<Telemetry>(() => readCache() ?? FALLBACK);

  useEffect(() => {
    if (data.live) return;
    const controller = new AbortController();
    fetchTelemetry(controller.signal)
      .then(fresh => { setData(fresh); writeCache(fresh); })
      .catch(() => { /* rate-limited or offline: keep the static fallback quietly */ });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stats = [
    { label: 'Public repositories', value: data.live ? String(data.publicRepos) : '—' },
    { label: 'Stars earned', value: data.live ? String(data.stars) : '—' },
    { label: 'Followers', value: data.live ? String(data.followers) : '—' },
  ];

  return (
    <div className="gh-card">
      <div className="gh-card-head">
        <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="gh-card-user">
          <i className="fa-brands fa-github"></i>
          <span>
            <strong>github.com/{GITHUB_USER}</strong>
            <span className="mono gh-card-status">
              <span className={`gh-dot ${data.live ? 'is-live' : ''}`}></span>
              {data.live ? 'Live from the GitHub API' : 'Profile summary'}
            </span>
          </span>
        </a>
        <a href={`https://github.com/${GITHUB_USER}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary gh-card-link">
          View repositories <i className="fa-solid fa-arrow-up-right-from-square"></i>
        </a>
      </div>

      <dl className="gh-stats">
        {stats.map(s => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd className="mono">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="gh-langs">
        <div className="gh-langs-label">{data.live ? 'Primary language of each public repo' : 'Primary languages'}</div>
        {data.live && (
          <div className="gh-langs-bar" role="img" aria-label={data.languages.map(l => `${l.name} ${l.share}%`).join(', ')}>
            {data.languages.map(l => (
              <span key={l.name} style={{ width: `${Math.max(l.share, 2)}%`, background: LANG_COLORS[l.name] ?? 'var(--text-muted)' }} />
            ))}
          </div>
        )}
        <ul className="gh-langs-list">
          {data.languages.map(l => (
            <li key={l.name}>
              <span className="gh-lang-dot" style={{ background: LANG_COLORS[l.name] ?? 'var(--text-muted)' }}></span>
              {l.name}
              {data.live && l.repos !== undefined && <span className="mono gh-lang-share">{l.repos} {l.repos === 1 ? 'repo' : 'repos'}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
