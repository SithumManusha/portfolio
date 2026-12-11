import { useEffect, useRef, useState } from 'react';
import { dismissFestive, festiveDismissed, isFestiveSeason, newYear } from '../../lib/season';

/** Light snowfall on a canvas. Skipped for reduced-motion users; pauses when the tab is hidden. */
function Snow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const count = w < 640 ? 24 : 45;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 2,
      vy: 0.25 + Math.random() * 0.6,
      drift: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.45
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      if (document.documentElement.getAttribute('data-theme') === 'light') { raf = requestAnimationFrame(tick); return; }
      const color = getComputedStyle(document.documentElement).getPropertyValue('--snow-rgb').trim() || '255,255,255';
      for (const f of flakes) {
        f.y += f.vy;
        f.drift += 0.01;
        f.x += Math.sin(f.drift) * 0.3;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${f.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="festive-snow" aria-hidden="true" />;
}

/** Subtle festive greeting + snow, only from 1 Dec to 6 Jan, and the visitor can turn it off. */
export function FestiveGreeting() {
  const [on, setOn] = useState(() => isFestiveSeason() && !festiveDismissed());
  if (!on) return null;
  return (
    <>
      <Snow />
      <div className="festive-pill" role="note">
        <span aria-hidden="true">✨</span>
        Season's greetings &amp; Happy New Year {newYear()}
        <button type="button" onClick={() => { dismissFestive(); setOn(false); }} aria-label="Hide festive effects" title="Hide festive effects">
          <i className="fa-solid fa-xmark" />
        </button>
      </div>
    </>
  );
}
