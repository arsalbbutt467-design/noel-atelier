import { useEffect, useRef } from 'react';
import type { PerformanceMode, SnowIntensity } from '../types/card';

interface HolidayCanvasProps {
  snow: SnowIntensity;
  sparkles: boolean;
  fireworks: boolean;
  enabled: boolean;
  performanceMode?: PerformanceMode;
  accentHex?: string;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  phase: number;
  alpha: number;
}

interface GoldDust {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  phase: number;
  alpha: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export function HolidayCanvas({
  snow,
  sparkles,
  fireworks,
  enabled,
  performanceMode = 'standard',
  accentHex = '#EBD09C',
}: HolidayCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite =
      performanceMode === 'lite' ||
      (typeof window !== 'undefined' && window.innerWidth < 640);

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;
    let lastBurst = 0;

    const flakes: Snowflake[] = [];
    const dust: GoldDust[] = [];
    const sparks: SparkParticle[] = [];

    const active = enabled && !prefersReduced;
    const snowCount =
      !active || snow === 'off'
        ? 0
        : snow === 'heavy'
          ? isLite
            ? 56
            : 120
          : isLite
            ? 28
            : 58;
    const dustCount = active && sparkles ? (isLite ? 16 : 38) : 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isLite ? 1.5 : 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      flakes.length = 0;
      for (let i = 0; i < snowCount; i += 1) {
        const depth = Math.random();
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.9 + depth * (snow === 'heavy' ? 3.2 : 2.4),
          speedY: 0.35 + depth * (snow === 'heavy' ? 1.5 : 0.92),
          driftAmp: 0.25 + depth * 0.72,
          driftFreq: 0.008 + Math.random() * 0.015,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.28 + depth * 0.62,
        });
      }

      dust.length = 0;
      for (let i = 0; i < dustCount; i += 1) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.8 + Math.random() * 1.9,
          speedY: -0.14 - Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.24 + Math.random() * 0.56,
        });
      }
    };

    const spawnFirework = () => {
      const side =
        Math.random() > 0.5
          ? 0.14 + Math.random() * 0.14
          : 0.72 + Math.random() * 0.14;
      const originX = width * side;
      const originY = height * (0.16 + Math.random() * 0.28);
      const count = isLite ? 16 : 28;
      const palette = [accentHex, '#FFF4D8', '#F2C97D'];

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 0.65 + Math.random() * 1.8;
        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 60 + Math.random() * 34,
          size: 1.0 + Math.random() * 1.5,
          color: palette[i % palette.length],
        });
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    if (!active) {
      ctx.clearRect(0, 0, width, height);
      return () => ro.disconnect();
    }

    const draw = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(time * f.driftFreq + f.phase) * f.driftAmp;
        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 246, 240, ${f.alpha})`;
        ctx.fill();
      }

      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        d.y += d.speedY;
        d.x += Math.sin(time * 0.012 + d.phase) * 0.22;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
        const twinkle = 0.45 + 0.55 * Math.sin(time * 0.045 + d.phase);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 208, 156, ${(d.alpha * twinkle).toFixed(3)})`;
        ctx.fill();
      }

      if (fireworks) {
        if (time === 12 || time - lastBurst > (isLite ? 160 : 108)) {
          spawnFirework();
          lastBurst = time;
        }
      }

      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.life += 1;
        s.vx *= 0.985;
        s.vy = s.vy * 0.985 + 0.018;
        s.x += s.vx;
        s.y += s.vy;
        const opacity = Math.max(0, 1 - s.life / s.maxLife);
        if (opacity <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * opacity + 0.35, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = opacity * 0.88;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [snow, sparkles, fireworks, enabled, performanceMode, accentHex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
