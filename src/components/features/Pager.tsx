import { useEffect, useState } from 'react';

/** Number of items per page; can shrink on medium screens so rows stay full. */
export function usePageSize(desktop: number, tablet?: number) {
  const query = '(min-width: 681px) and (max-width: 1024px)';
  const get = () => (tablet && typeof window !== 'undefined' && window.matchMedia(query).matches ? tablet : desktop);
  const [size, setSize] = useState(get);
  useEffect(() => {
    if (!tablet) return;
    const mq = window.matchMedia(query);
    const on = () => setSize(mq.matches ? tablet : desktop);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [desktop, tablet]);
  return size;
}

interface PagerProps {
  page: number;
  pageCount: number;
  total: number;
  pageSize: number;
  onChange: (page: number) => void;
  label: string; // e.g. "projects"
}

/** Previous / next arrows with page dots. Arrow keys also work while a control has focus. */
export function Pager({ page, pageCount, total, pageSize, onChange, label }: PagerProps) {
  if (pageCount <= 1) return null;
  const from = page * pageSize + 1;
  const to = Math.min(total, from + pageSize - 1);
  const go = (p: number) => onChange(Math.max(0, Math.min(pageCount - 1, p)));

  return (
    <div
      className="pager"
      role="group"
      aria-label={`Browse ${label}`}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(page - 1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); go(page + 1); }
      }}
    >
      <button type="button" className="pager-arrow" onClick={() => go(page - 1)} disabled={page === 0} aria-label={`Previous ${label}`}>
        <span aria-hidden="true">&larr;</span>
      </button>
      <div className="pager-dots">
        {Array.from({ length: pageCount }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`pager-dot ${i === page ? 'is-active' : ''}`}
            onClick={() => go(i)}
            aria-label={`Show page ${i + 1} of ${pageCount}`}
            aria-current={i === page ? 'true' : undefined}
          />
        ))}
      </div>
      <span className="pager-count" aria-live="polite">{from}–{to} of {total}</span>
      <button type="button" className="pager-arrow" onClick={() => go(page + 1)} disabled={page === pageCount - 1} aria-label={`Next ${label}`}>
        <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  );
}
