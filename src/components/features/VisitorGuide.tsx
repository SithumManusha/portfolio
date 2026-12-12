import { useEffect, useState } from 'react';
import { trackEvent } from '../../lib/analytics';
import { readSeen, saveSeen, SECTION_LABELS, type Visitor } from '../../lib/visitor';

const OPTIONS: { id: Visitor; icon: string; title: string; sub: string }[] = [
  { id: 'recruiter', icon: 'fa-solid fa-user-tie', title: 'Recruiter', sub: 'Highlights, education and CV first' },
  { id: 'developer', icon: 'fa-solid fa-code', title: 'Developer', sub: 'Projects, stack and code first' },
  { id: 'browsing', icon: 'fa-solid fa-compass', title: 'Just browsing', sub: 'The full page, in order' }
];

interface Props {
  visitor: Visitor | null;
  onChoose: (v: Visitor) => void;
  /** Section ids in the order they appear on the page. */
  order: string[];
}

/** "Who's visiting?" picker plus a row that ticks off the sections the visitor has seen. */
export function VisitorGuide({ visitor, onChoose, order }: Props) {
  const [seen, setSeen] = useState<string[]>(() => readSeen());

  // Mark a section as explored once a good part of it has been on screen.
  useEffect(() => {
    const els = order.map(id => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(entries => {
      const hits = entries.filter(e => e.isIntersecting).map(e => e.target.id);
      if (!hits.length) return;
      setSeen(prev => {
        const next = Array.from(new Set([...prev, ...hits]));
        if (next.length === prev.length) return prev;
        saveSeen(next);
        return next;
      });
    }, { threshold: 0.25 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [order]);

  const done = order.filter(id => seen.includes(id)).length;
  const allSeen = done === order.length;

  const choose = (v: Visitor) => {
    onChoose(v);
    trackEvent('Visitor Type', { type: v });
  };

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section className="visitor-guide" aria-label="Choose how to view this portfolio">
      <div className="visitor-head">
        <span className="visitor-kicker"><span className="bento-dot" /> Who&apos;s visiting?</span>
        <span className="visitor-note">Your pick only changes what comes first. Everything stays on the page.</span>
      </div>

      <div className="visitor-options" role="radiogroup" aria-label="Visitor type">
        {OPTIONS.map(o => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={visitor === o.id}
            className={`visitor-option ${visitor === o.id ? 'is-active' : ''}`}
            onClick={() => choose(o.id)}
          >
            <i className={o.icon} aria-hidden="true" />
            <span>
              <strong>{o.title}</strong>
              <small>{o.sub}</small>
            </span>
            {visitor === o.id && <i className="fa-solid fa-check visitor-check" aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="explored">
        <div className="explored-top">
          <span className="explored-label">Explored <b>{done}</b> / {order.length}</span>
          <span className="explored-bar" aria-hidden="true"><span style={{ width: `${(done / order.length) * 100}%` }} /></span>
        </div>
        <div className="explored-chips">
          {order.map((id, i) => {
            const isSeen = seen.includes(id);
            return (
              <button key={id} type="button" className={`explored-chip ${isSeen ? 'is-seen' : ''}`} onClick={() => go(id)}>
                <span className="explored-num">{isSeen ? <i className="fa-solid fa-check" /> : String(i + 1).padStart(2, '0')}</span>
                {SECTION_LABELS[id] ?? id}
              </button>
            );
          })}
          {allSeen && (
            <button type="button" className="explored-chip explored-done" onClick={() => go('contact')}>
              Seen it all. Let&apos;s talk <i className="fa-solid fa-arrow-right" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
