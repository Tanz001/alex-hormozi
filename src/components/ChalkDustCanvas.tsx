import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  drift: number;
}

const MAX_PARTICLES = 60;

export function ChalkDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;
    let paused = false;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: DustParticle[] = Array.from({ length: MAX_PARTICLES }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18 - 0.04,
      radius: 0.7 + Math.random() * 1.6,
      alpha: 0.35 + Math.random() * 0.65,
      drift: Math.random() * Math.PI * 2,
    }));

    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (pointer.active) {
        pointer.vx = Math.max(-18, Math.min(18, (e.clientX - pointer.x) * 0.3));
        pointer.vy = Math.max(-18, Math.min(18, (e.clientY - pointer.y) * 0.3));
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (paused) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#F1EFE8';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.drift += 0.008;
        p.x += p.vx + Math.sin(p.drift) * 0.08;
        p.y += p.vy + Math.cos(p.drift * 0.7) * 0.06;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000 && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 134) * 0.45;
            p.x += (dx / dist) * force + pointer.vx * 0.04;
            p.y += (dy / dist) * force + pointer.vy * 0.04;
          }
        }

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.globalAlpha = 0.08 * p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.9;
      pointer.vy *= 0.9;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
