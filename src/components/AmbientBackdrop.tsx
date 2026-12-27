import type { CSSProperties } from 'react';

interface AmbientBackdropProps {
  variant: 'loading' | 'story';
}

interface ParticleConfig {
  id: number;
  left: string;
  size: number;
  dur: string;
  delay: string;
  opacity: number;
  drift: string;
  sway?: string;
  rot?: string;
  color: string;
}

const HEARTS: ParticleConfig[] = [
  { id: 1, left: '6%', size: 16, dur: '13s', delay: '-2s', opacity: 0.42, drift: '22px', rot: '16deg', color: '#f472b6' },
  { id: 2, left: '16%', size: 12, dur: '16s', delay: '-8s', opacity: 0.34, drift: '-18px', rot: '-14deg', color: '#e8b4a0' },
  { id: 3, left: '29%', size: 18, dur: '15s', delay: '-5s', opacity: 0.28, drift: '30px', rot: '20deg', color: '#f9a8d4' },
  { id: 4, left: '44%', size: 13, dur: '18s', delay: '-11s', opacity: 0.26, drift: '-22px', rot: '-12deg', color: '#d8b4fe' },
  { id: 5, left: '61%', size: 17, dur: '14s', delay: '-3s', opacity: 0.36, drift: '24px', rot: '15deg', color: '#f472b6' },
  { id: 6, left: '74%', size: 12, dur: '17s', delay: '-9s', opacity: 0.3, drift: '-26px', rot: '-18deg', color: '#e8b4a0' },
  { id: 7, left: '86%', size: 19, dur: '15.5s', delay: '-6s', opacity: 0.32, drift: '18px', rot: '12deg', color: '#f9a8d4' },
  { id: 8, left: '93%', size: 14, dur: '13.5s', delay: '-1s', opacity: 0.38, drift: '-20px', rot: '-16deg', color: '#e9d5ff' },
];

const PETALS: ParticleConfig[] = [
  { id: 1, left: '8%', size: 15, dur: '13s', delay: '-1s', opacity: 0.65, sway: '36px', drift: '-20px', color: '#fbcfe8' },
  { id: 2, left: '21%', size: 13, dur: '15s', delay: '-7s', opacity: 0.58, sway: '-32px', drift: '24px', color: '#f9a8d4' },
  { id: 3, left: '36%', size: 16, dur: '14s', delay: '-4s', opacity: 0.52, sway: '44px', drift: '-14px', color: '#fde4ef' },
  { id: 4, left: '53%', size: 14, dur: '16.5s', delay: '-10s', opacity: 0.6, sway: '-36px', drift: '18px', color: '#f5d0fe' },
  { id: 5, left: '68%', size: 17, dur: '12.5s', delay: '-3s', opacity: 0.62, sway: '30px', drift: '-26px', color: '#fbcfe8' },
  { id: 6, left: '81%', size: 13, dur: '15.5s', delay: '-8s', opacity: 0.55, sway: '-28px', drift: '22px', color: '#f7d6cb' },
  { id: 7, left: '92%', size: 15, dur: '14.5s', delay: '-5s', opacity: 0.6, sway: '-34px', drift: '-16px', color: '#f9a8d4' },
];

const SPARKLES = [
  { id: 1, top: '12%', left: '14%', size: 12, dur: '3.2s', delay: '0s' },
  { id: 2, top: '19%', left: '82%', size: 14, dur: '2.8s', delay: '-1.1s' },
  { id: 3, top: '34%', left: '9%', size: 10, dur: '3.6s', delay: '-0.6s' },
  { id: 4, top: '42%', left: '91%', size: 11, dur: '3.0s', delay: '-1.8s' },
  { id: 5, top: '66%', left: '11%', size: 13, dur: '3.5s', delay: '-0.4s' },
  { id: 6, top: '74%', left: '85%', size: 12, dur: '2.9s', delay: '-1.5s' },
  { id: 7, top: '86%', left: '24%', size: 10, dur: '3.3s', delay: '-2.0s' },
  { id: 8, top: '88%', left: '72%', size: 13, dur: '3.1s', delay: '-0.9s' },
  { id: 9, top: '10%', left: '52%', size: 9, dur: '3.7s', delay: '-1.3s' },
];

export function AmbientBackdrop({ variant }: AmbientBackdropProps) {
  const isLoading = variant === 'loading';
  const sparkleColor = isLoading ? '#fde2ec' : '#d99a86';

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Floating translucent hearts */}
      {HEARTS.map((h) => {
        const style = {
          left: h.left,
          '--p-dur': h.dur,
          '--p-delay': h.delay,
          '--p-opacity': isLoading ? Math.min(0.62, h.opacity + 0.16) : h.opacity,
          '--p-drift': h.drift,
          '--p-rot': h.rot,
        } as CSSProperties;

        return (
          <svg
            key={`heart-${h.id}`}
            viewBox="0 0 24 24"
            width={h.size}
            height={h.size}
            className="animate-float-up absolute top-0 will-change-transform"
            style={style}
          >
            <path
              fill={isLoading ? (h.id % 2 === 0 ? '#fda4af' : '#f472b6') : h.color}
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        );
      })}

      {/* Drifting sakura petals (richer in story scenes) */}
      {!isLoading &&
        PETALS.map((p) => {
          const style = {
            left: p.left,
            '--p-dur': p.dur,
            '--p-delay': p.delay,
            '--p-opacity': p.opacity,
            '--p-sway': p.sway,
            '--p-drift': p.drift,
          } as CSSProperties;

          return (
            <svg
              key={`petal-${p.id}`}
              viewBox="0 0 24 24"
              width={p.size}
              height={p.size}
              className="animate-petal-fall absolute top-0 will-change-transform"
              style={style}
            >
              <path
                fill={p.color}
                d="M12 2C8.5 5 5.5 9.2 6.2 14.2c.5 3.6 3.2 6.4 5.8 7.8 2.6-1.4 5.3-4.2 5.8-7.8C18.5 9.2 15.5 5 12 2zm0 2.5c1.1 1.2 1.8 2.5 1.8 3.6 0 .8-.7 1.4-1.8 1.4s-1.8-.6-1.8-1.4c0-1.1.7-2.4 1.8-3.6z"
              />
            </svg>
          );
        })}

      {/* Twinkling four-point sparkles */}
      {SPARKLES.map((s) => {
        const style = {
          top: s.top,
          left: s.left,
          '--p-dur': s.dur,
          '--p-delay': s.delay,
        } as CSSProperties;

        return (
          <svg
            key={`sparkle-${s.id}`}
            viewBox="0 0 24 24"
            width={s.size}
            height={s.size}
            className="animate-twinkle absolute will-change-transform"
            style={style}
          >
            <path
              fill={sparkleColor}
              d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4L12 1z"
            />
          </svg>
        );
      })}
    </div>
  );
}
