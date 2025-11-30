import React, { useEffect, useRef } from 'react';
import './AIMeshOrb.css';

interface AIMeshOrbProps {
  size?: number;
  speed?: number;
  color?: string;
}

/*
  AI Mesh Orb (3D-like wireframe sphere)
  - Pure Canvas, no 3D libs. Looks like a holographic AI core.
  - Props: size, speed, color
*/
const AIMeshOrb: React.FC<AIMeshOrbProps> = ({ size = 420, speed = 0.006, color }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = size + 'px';
    canvas.style.height = size + 'px';
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    const appEl = document.querySelector('.app') as HTMLElement | null;
    const styles = getComputedStyle(appEl || document.documentElement);
    const cssOrb = styles.getPropertyValue('--orb-color').trim();
    const themeColor = styles.getPropertyValue('--theme-primary').trim();
    const resolved = (color || cssOrb || themeColor || '#00ff88').trim();
    const drawColor = resolved;

    let t = 0;
    // Precompute random node long/lat positions on sphere
    const nodes = Array.from({ length: 26 }, () => ({
      lat: (Math.random() * Math.PI) - Math.PI/2, // -pi/2..pi/2
      lon: Math.random() * Math.PI * 2,
      r: 2 + Math.random() * 2
    }));

    const draw = () => {
      const w = size; const h = size;
      const cx = w/2; const cy = h/2; const R = (Math.min(w,h)/2) * 0.82;
      ctx.clearRect(0,0,w,h);

      // Glow background
      const g = ctx.createRadialGradient(cx, cy, R*0.2, cx, cy, R*1.2);
      g.addColorStop(0, drawColor + '33');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R*1.2, 0, Math.PI*2);
      ctx.fill();

      // Rotate sphere
      t += speed;
      const rot = t;

      ctx.strokeStyle = drawColor;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.7;

      // Meridians
      for (let i=0;i<16;i++){
        const lon = (i/16)*Math.PI*2;
        ctx.beginPath();
        for (let j=0;j<=100;j++){
          const lat = (j/100)*Math.PI - Math.PI/2;
          const x = Math.cos(lat) * Math.cos(lon + rot);
          const y = Math.sin(lat);
          const z = Math.cos(lat) * Math.sin(lon + rot);
          const scale = 0.5 + (z+1)/2; // fake perspective
          const px = cx + x * R * (0.6 + scale*0.6);
          const py = cy + y * R * (0.6 + scale*0.6);
          if (j===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
        }
        ctx.stroke();
      }

      // Parallels
      for (let i=1;i<8;i++){
        const lat = (i/8)*Math.PI - Math.PI/2;
        ctx.beginPath();
        for (let j=0;j<=100;j++){
          const lon = (j/100)*Math.PI*2;
          const x = Math.cos(lat) * Math.cos(lon + rot*0.8);
          const y = Math.sin(lat);
          const z = Math.cos(lat) * Math.sin(lon + rot*0.8);
          const scale = 0.5 + (z+1)/2;
          const px = cx + x * R * (0.6 + scale*0.6);
          const py = cy + y * R * (0.6 + scale*0.6);
          if (j===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
        }
        ctx.stroke();
      }

      // Glowing nodes
      ctx.globalAlpha = 1;
      nodes.forEach(n => {
        const x = Math.cos(n.lat) * Math.cos(n.lon + rot*1.2);
        const y = Math.sin(n.lat);
        const z = Math.cos(n.lat) * Math.sin(n.lon + rot*1.2);
        const scale = 0.5 + (z+1)/2;
        const px = cx + x * R * (0.6 + scale*0.6);
        const py = cy + y * R * (0.6 + scale*0.6);
        const r = n.r * (0.6 + scale*0.6);
        ctx.fillStyle = drawColor;
        ctx.shadowColor = drawColor;
        ctx.shadowBlur = 12 * scale;
        ctx.beginPath();
        ctx.arc(px,py,r,0,Math.PI*2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [size, speed, color]);

  return <canvas className="ai-mesh-orb" ref={canvasRef} />;
};

export default AIMeshOrb;
