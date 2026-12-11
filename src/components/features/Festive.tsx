import { useEffect, useRef } from 'react';
import { isFestiveSeason } from '../../lib/season';

type Kind = 'dot' | 'flake' | 'star';

/** Falling winter decorations (snow dots, snowflakes, small stars) on one canvas.
 *  Only 1 Dec - 6 Jan, skipped for reduced-motion users, paused in background tabs. */
function WinterCanvas() {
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

    const pick = (): Kind => { const r = Math.random(); return r < 0.62 ? 'dot' : r < 0.9 ? 'flake' : 'star'; };
    const count = w < 640 ? 26 : 50;
    const items = Array.from({ length: count }, () => {
      const kind = pick();
      return {
        kind,
        x: Math.random() * w,
        y: Math.random() * h,
        size: kind === 'dot' ? 0.8 + Math.random() * 1.8 : kind === 'flake' ? 4 + Math.random() * 5 : 5 + Math.random() * 4,
        vy: kind === 'dot' ? 0.3 + Math.random() * 0.6 : 0.25 + Math.random() * 0.4,
        drift: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.01,
        a: 0.3 + Math.random() * 0.45,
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
      const fade = light ? 0.75 : 1;
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';
      for (const p of items) {
        p.y += p.vy;
        p.drift += 0.01;
        p.rot += p.spin;
        p.twinkle += 0.05;
        p.x += Math.sin(p.drift) * 0.35;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
        if (p.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${snow},${p.a * fade})`;
          ctx.fill();
        } else if (p.kind === 'flake') {
          ctx.strokeStyle = `rgba(${snow},${Math.min(0.85, p.a + 0.15) * fade})`;
          drawFlake(p.x, p.y, p.size, p.rot);
        } else {
          ctx.fillStyle = `rgba(${star},${(0.45 + Math.sin(p.twinkle) * 0.3) * fade})`;
          drawStar(p.x, p.y, p.size, p.rot);
        }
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

export function FestiveDecor() {
  if (!isFestiveSeason()) return null;
  return <WinterCanvas />;
}
