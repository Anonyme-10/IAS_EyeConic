import React, { useEffect, useRef } from 'react';
import './AnimatedBackground.css';

interface Star {
  x: number;
  y: number;
  r: number;
  tw: number;
  sp: number;
}

// Subtle animated canvas background with moving gradient + grid
const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    // Resolve theme colors from CSS variables
    const resolveThemeRgb = () => {
      const appEl = document.querySelector('.app') as HTMLElement | null;
      const styles = getComputedStyle(appEl || document.documentElement);
      const rgb = styles.getPropertyValue('--theme-primary-rgb').trim();
      return rgb && rgb.length > 0 ? rgb : '0,255,136';
    };
    let themeRgb = resolveThemeRgb();

    const makeStars = (count = 140) => {
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        tw: Math.random() * Math.PI * 2,
        sp: 0.6 + Math.random() * 1.4,
      }));
    };

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      makeStars();
    };
    window.addEventListener('resize', onResize);
    const onThemeChange = () => { themeRgb = resolveThemeRgb(); };
    const appEl = document.querySelector('.app');
    let mo: MutationObserver | null = null;
    if (appEl) {
      mo = new MutationObserver(onThemeChange);
      mo.observe(appEl, { attributes: true, attributeFilter: ['class'] });
    }
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX || w/2) / w;
      const y = (e.clientY || h/2) / h;
      mouseRef.current = { x, y };
    };
    window.addEventListener('mousemove', onMove);

    let t = 0;
    makeStars();
    const draw = () => {
      t += 0.005;
      ctx.clearRect(0,0,w,h);

      // radial gradient glow center (parallax with mouse)
      const mx = mouseRef.current.x; const my = mouseRef.current.y;
      const cx = w * (0.35 + mx*0.3);
      const cy = h * (0.3 + my*0.2);
      const grad = ctx.createRadialGradient(cx, cy, 50, cx, cy, Math.max(w,h)/1.2);
      grad.addColorStop(0, `rgba(${themeRgb},0.15)`);
      grad.addColorStop(0.3, `rgba(${themeRgb},0.08)`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0,0,w,h);

      // animated diagonal grid
      ctx.strokeStyle = `rgba(${themeRgb},0.08)`;
      ctx.lineWidth = 1;
      const spacing = 60;
      const offset = (t * 120) % spacing;
      ctx.beginPath();
      for (let x = -spacing; x < w + spacing; x += spacing) {
        ctx.moveTo(x + offset, 0);
        ctx.lineTo(x - h + offset, h);
      }
      for (let y = -spacing; y < h + spacing; y += spacing) {
        ctx.moveTo(0, y + offset);
        ctx.lineTo(w, y - w + offset);
      }
      ctx.stroke();

      // parallax particles (3 depth layers)
      const rnd = (seed: number) => Math.abs(Math.sin(seed*9999 + t*0.2));
      for (let layer=0; layer<3; layer++){
        const count = layer===0? 40 : layer===1? 28 : 18;
        const depth = layer===0? 0.3 : layer===1? 0.6 : 1.0;
        ctx.fillStyle = `rgba(${themeRgb},${0.14 + 0.10*depth})`;
        for (let i=0;i<count;i++){
          const sx = rnd(i*2+layer) * w;
          const sy = rnd(i*3+layer) * h;
          const dx = (mx-0.5) * 40 * (1.2-depth);
          const dy = (my-0.5) * 40 * (1.2-depth);
          const r = 1 + 2*depth*rnd(i*7+layer);
          ctx.beginPath();
          ctx.arc(sx - dx, sy - dy, r, 0, Math.PI*2);
          ctx.fill();
        }
      }

      // twinkling stars / sparkles
      starsRef.current.forEach((s) => {
        const twinkle = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t*2*s.sp + s.tw));
        const glow = twinkle * 0.9 + 0.1;
        const dx = (mx-0.5) * 20; // subtle parallax
        const dy = (my-0.5) * 20;
        // green glow
        ctx.shadowColor = `rgba(${themeRgb},0.8)`;
        ctx.shadowBlur = 6 * glow;
        ctx.fillStyle = `rgba(255,255,255,${0.8*glow})`;
        ctx.beginPath();
        ctx.arc(s.x - dx, s.y - dy, s.r * (0.7 + glow*0.8), 0, Math.PI*2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // occasional shooting sparkle
      if (Math.random() < 0.01) {
        const sx = Math.random() * w;
        const sy = Math.random() * h * 0.6;
        ctx.strokeStyle = `rgba(${themeRgb},0.8)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 60, sy + 8);
        ctx.stroke();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      if (mo) mo.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="animated-bg" />;
};

export default AnimatedBackground;
