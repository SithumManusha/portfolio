import { useEffect, useRef } from 'react';
import { isFestiveSeason } from '../../lib/season';

type Kind = 'dot' | 'flake' | 'star';

/** Falling winter decorations (snow dots, snowflakes, small stars) on one canvas.
 *  Only 1 Dec - 6 Jan. Slower for reduced-motion users; paused in background tabs. */
function WinterCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // Always animate (owner's choice). With reduced motion (e.g. Windows "Animation effects" off) fall slower.
    const still = false;
    const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.6 : 1;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, scale = 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      // Zoomed-out browsers report a wider viewport: grow the shapes so they stay visible.
      scale = Math.min(2.5, Math.max(1, w / 1440));
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pick = (): Kind => { const r = Math.random(); return r < 0.62 ? 'dot' : r < 0.9 ? 'flake' : 'star'; };
    const count = w < 640 ? 28 : Math.min(90, Math.round(55 * Math.max(1, (w * h) / (1440 * 900)) ** 0.5));
    const items = Array.from({ length: count }, () => {
      const kind = pick();
      return {
        kind,
        x: Math.random() * w,
        y: Math.random() * h,
        size: kind === 'dot' ? 1.2 + Math.random() * 2 : kind === 'flake' ? 6 + Math.random() * 6 : 7 + Math.random() * 5,
        vy: kind === 'dot' ? 0.3 + Math.random() * 0.6 : 0.25 + Math.random() * 0.4,
        drift: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.01,
        a: 0.45 + Math.random() * 0.4,
        twinkle: Math.random() * Math.PI * 2
      };
    });

    const drawFlake = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.moveTo(0, 0); ctx.lineTo(0, r);
        ctx.moveTo(0, r * 0.55); ctx.lineTo(r * 0.22, r * 0.75);
        ctx.moveTo(0, r * 0.55); ctx.lineTo(-r * 0.22, r * 0.75);
      }
      ctx.stroke();
      ctx.restore();
    };
    const drawStar = (x: number, y: number, r: number, rot: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, -r); ctx.quadraticCurveTo(0, 0, r * 0.28, 0);
        ctx.quadraticCurveTo(0, 0, 0, r);
      }
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.getAttribute('data-theme') === 'light';
      const css = getComputedStyle(document.documentElement);
      const snow = css.getPropertyValue('--snow-rgb').trim() || '255,255,255';
      const star = css.getPropertyValue('--star-rgb').trim() || '250,204,21';
      const fade = light ? 0.8 : 1;
      ctx.lineWidth = 1.4 * scale;
      ctx.lineCap = 'round';
      for (const p of items) {
        if (!still) {
          p.y += p.vy * scale * speed;
          p.drift += 0.01;
          p.rot += p.spin;
          p.twinkle += 0.05;
          p.x += Math.sin(p.drift) * 0.35 * scale;
          if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        }
        const size = p.size * scale;
        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${snow},${p.a * fade})`;
          ctx.fill();
        } else if (p.kind === 'flake') {
          ctx.strokeStyle = `rgba(${snow},${Math.min(0.85, p.a + 0.15) * fade})`;
          drawFlake(p.x, p.y, size, p.rot);
        } else {
          ctx.fillStyle = `rgba(${star},${(0.45 + Math.sin(p.twinkle) * 0.3) * fade})`;
          drawStar(p.x, p.y, size, p.rot);
        }
      }
      if (!still) raf = requestAnimationFrame(tick);
    };
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden && !still) raf = requestAnimationFrame(tick); };
    const onResize = () => { resize(); if (still) tick(); };
    raf = requestAnimationFrame(tick);
    const themeObs = new MutationObserver(() => { if (still) tick(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      themeObs.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="festive-snow" aria-hidden="true" />;
}

export function FestiveDecor() {
  if (!isFestiveSeason()) return null;
  return <WinterCanvas />;
}
