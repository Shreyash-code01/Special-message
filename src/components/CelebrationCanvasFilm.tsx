import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CELEBRATION_POSTER_SRC } from '../utils/storyFlow';

interface Lantern {
  x: number;
  y: number;
  size: number;
  speed: number;
  swayAmp: number;
  swayPhase: number;
  alpha: number;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  rot: number;
  rotSpeed: number;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
}

export function CelebrationCanvasFilm() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const poster = new Image();
    poster.referrerPolicy = 'no-referrer';
    let posterReady = false;
    poster.onload = () => {
      posterReady = true;
    };
    poster.onerror = () => {
      setPosterFailed(true);
    };
    poster.src = CELEBRATION_POSTER_SRC;

    const width = 640;
    const height = 360;
    canvas.width = width;
    canvas.height = height;

    const lanterns: Lantern[] = Array.from({ length: 14 }, (_, i) => ({
      x: ((i * 53 + 30) % width),
      y: height * 0.15 + ((i * 71) % (height * 0.8)),
      size: 6 + (i % 4) * 2.5,
      speed: 11 + (i % 5) * 4,
      swayAmp: 8 + (i % 3) * 5,
      swayPhase: i * 1.1,
      alpha: 0.65 + (i % 3) * 0.12,
    }));

    const petals: Petal[] = Array.from({ length: 24 }, (_, i) => ({
      x: (i * 41) % width,
      y: (i * 67) % height,
      size: 3.5 + (i % 3) * 1.6,
      speedY: 16 + (i % 4) * 6,
      driftX: -10 + (i % 5) * 5,
      rot: i * 0.8,
      rotSpeed: 0.8 + (i % 3) * 0.5,
      alpha: 0.55 + (i % 4) * 0.1,
    }));

    const sparks: Spark[] = Array.from({ length: 22 }, (_, i) => ({
      x: (i * 79 + 18) % width,
      y: (i * 43 + 12) % (height * 0.72),
      radius: 1.5 + (i % 3) * 1.1,
      phase: i * 0.9,
      speed: 1.8 + (i % 4) * 0.45,
    }));

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (playing && !reducedMotion) {
        elapsed += dt;
      }

      // Soft twilight fallback background
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, '#2d1438');
      bg.addColorStop(0.55, '#6b2c5c');
      bg.addColorStop(1, '#c97b8a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Gentle slow pan/zoom of the sky lantern artwork
      if (posterReady) {
        const zoom = 1.04 + Math.sin(elapsed * 0.35) * 0.03;
        const drawW = width * zoom;
        const drawH = height * zoom;
        const offsetX = (width - drawW) / 2 + Math.sin(elapsed * 0.22) * 8;
        const offsetY = (height - drawH) / 2 + Math.cos(elapsed * 0.18) * 5;
        ctx.drawImage(poster, offsetX, offsetY, drawW, drawH);
      }

      // Warm rose-gold atmospheric shimmer overlay
      const shimmer = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        10,
        width * 0.5,
        height * 0.48,
        width * 0.58,
      );
      shimmer.addColorStop(0, 'rgba(255, 210, 224, 0.12)');
      shimmer.addColorStop(1, 'rgba(42, 14, 48, 0.24)');
      ctx.fillStyle = shimmer;
      ctx.fillRect(0, 0, width, height);

      // Rising glowing lanterns
      for (const l of lanterns) {
        const y = ((l.y - elapsed * l.speed) % (height + 40) + (height + 40)) % (height + 40) - 20;
        const x = l.x + Math.sin(elapsed * 0.9 + l.swayPhase) * l.swayAmp;

        const glow = ctx.createRadialGradient(x, y, 0, x, y, l.size * 2.8);
        glow.addColorStop(0, `rgba(255, 225, 190, ${l.alpha * 0.7})`);
        glow.addColorStop(0.5, `rgba(244, 143, 177, ${l.alpha * 0.32})`);
        glow.addColorStop(1, 'rgba(244, 143, 177, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, l.size * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 238, 212, ${l.alpha})`;
        ctx.beginPath();
        ctx.roundRect(x - l.size * 0.45, y - l.size * 0.62, l.size * 0.9, l.size * 1.24, 3);
        ctx.fill();
      }

      // Twinkling sparkles
      for (const s of sparks) {
        const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
        ctx.fillStyle = `rgba(255, 240, 245, ${pulse * 0.85})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius * (0.7 + pulse * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting sakura petals
      for (const p of petals) {
        const y = (p.y + elapsed * p.speedY) % (height + 24) - 12;
        const x = ((p.x + elapsed * p.driftX + Math.sin(elapsed + p.rot) * 14) % (width + 24) + (width + 24)) % (width + 24) - 12;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.rot + elapsed * p.rotSpeed);
        ctx.fillStyle = `rgba(255, 210, 226, ${p.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Subtle rising center heart pulse watermark inside the film
      const heartPulse = 1 + Math.sin(elapsed * 2.2) * 0.08;
      ctx.save();
      ctx.translate(width / 2, height * 0.44);
      ctx.scale(heartPulse, heartPulse);
      ctx.fillStyle = 'rgba(255, 232, 240, 0.26)';
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.bezierCurveTo(-24, -4, -24, -26, -8, -26);
      ctx.bezierCurveTo(-1, -26, 0, -18, 0, -14);
      ctx.bezierCurveTo(0, -18, 1, -26, 8, -26);
      ctx.bezierCurveTo(24, -26, 24, -4, 0, 14);
      ctx.fill();
      ctx.restore();

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing]);

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-[#2f1435] shadow-[0_14px_34px_-14px_rgba(68,20,62,0.45)] ring-1 ring-[#e8b4a0]/45"
      data-testid="celebration-film"
    >
      {posterFailed ? (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3b1544] via-[#7a2f63] to-[#d9849b] text-sm font-medium text-white/90">
          Sky Lanterns for Shreyash & Mina
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label="Animated celebration video of glowing lanterns and drifting cherry blossoms"
          className="h-full w-full object-cover"
        />
      )}

      <button
        type="button"
        onClick={() => setPlaying((prev) => !prev)}
        aria-label={playing ? 'Pause celebration video' : 'Play celebration video'}
        className="absolute right-2.5 bottom-2.5 flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full bg-[#2b1031]/65 text-white backdrop-blur-md transition-colors hover:bg-[#2b1031]/85"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
      </button>
    </div>
  );
}
