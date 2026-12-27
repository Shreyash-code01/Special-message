import { useState, type CSSProperties } from 'react';
import { BEGIN_BURST_DELAY_MS } from '../utils/storyFlow';

interface WelcomeScreenProps {
  onBegin: () => void;
  onStartMusic?: () => void;
}

interface BurstParticle {
  id: number;
  tx: string;
  ty: string;
  ts: number;
  tr: string;
  color: string;
  size: number;
}

const BURST_PARTICLES: BurstParticle[] = [
  { id: 1, tx: '-64px', ty: '-72px', ts: 1.15, tr: '-26deg', color: '#f472b6', size: 18 },
  { id: 2, tx: '-28px', ty: '-92px', ts: 1.0, tr: '-12deg', color: '#fb7185', size: 15 },
  { id: 3, tx: '12px', ty: '-98px', ts: 1.2, tr: '10deg', color: '#e8b4a0', size: 16 },
  { id: 4, tx: '58px', ty: '-76px', ts: 1.1, tr: '24deg', color: '#f472b6', size: 18 },
  { id: 5, tx: '88px', ty: '-26px', ts: 0.95, tr: '32deg', color: '#c084fc', size: 14 },
  { id: 6, tx: '-88px', ty: '-22px', ts: 1.0, tr: '-30deg', color: '#f9a8d4', size: 15 },
  { id: 7, tx: '-54px', ty: '42px', ts: 0.9, tr: '-18deg', color: '#fda4af', size: 14 },
  { id: 8, tx: '56px', ty: '44px', ts: 0.95, tr: '20deg', color: '#d8b4fe', size: 14 },
  { id: 9, tx: '0px', ty: '-68px', ts: 1.3, tr: '0deg', color: '#ec4899', size: 19 },
  { id: 10, tx: '-38px', ty: '-44px', ts: 0.85, tr: '-22deg', color: '#f9a8d4', size: 12 },
  { id: 11, tx: '40px', ty: '-46px', ts: 0.88, tr: '22deg', color: '#fbcfe8', size: 12 },
  { id: 12, tx: '8px', ty: '52px', ts: 0.9, tr: '12deg', color: '#f472b6', size: 13 },
];

export function WelcomeScreen({ onBegin, onStartMusic }: WelcomeScreenProps) {
  const [bursting, setBursting] = useState(false);

  const handleTap = () => {
    if (bursting) {
      return;
    }
    // Start audio synchronously inside the user gesture for Android/iOS autoplay support
    onStartMusic?.();
    setBursting(true);
    window.setTimeout(() => {
      onBegin();
    }, BEGIN_BURST_DELAY_MS);
  };

  return (
    <section
      aria-label="Welcome"
      data-testid="welcome-screen"
      className="animate-stage-in flex w-full max-w-md flex-col items-center justify-center px-5 lg:max-w-xl"
    >
      <div className="glass-card relative w-full rounded-[2.1rem] px-7 py-12 text-center sm:px-12 sm:py-16">
        {/* Decorative top heart crest with soft breathing aura */}
        <div className="relative mx-auto mb-7 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-soft-glow absolute inset-0 rounded-full bg-pink-300/35 blur-lg"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-50 via-white to-purple-100 shadow-[0_10px_24px_-12px_rgba(217,63,120,0.45)] ring-1 ring-[#e8b4a0]/55">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7 text-[#d93f78]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-balance text-5xl font-semibold leading-[1.12] tracking-tight text-[#3b1c36] sm:text-6xl">
          Hi Mina <span className="align-[0.04em] text-[0.76em]">❤️</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xs text-balance text-[15px] leading-relaxed text-[#683b5d] sm:max-w-md sm:text-lg">
          Someone made something special just for you...
        </p>

        {/* Begin button with heart burst origin */}
        <div className="relative mt-10 flex justify-center">
          {bursting && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
              data-testid="heart-burst"
            >
              {BURST_PARTICLES.map((p) => {
                const style = {
                  '--tx': p.tx,
                  '--ty': p.ty,
                  '--ts': p.ts,
                  '--tr': p.tr,
                } as CSSProperties;
                return (
                  <svg
                    key={p.id}
                    viewBox="0 0 24 24"
                    width={p.size}
                    height={p.size}
                    className="animate-heart-burst absolute"
                    style={style}
                  >
                    <path
                      fill={p.color}
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                  </svg>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleTap}
            disabled={bursting}
            className="rose-btn relative inline-flex min-h-[56px] min-w-[220px] items-center justify-center gap-2.5 rounded-full px-10 py-3.5 text-lg font-semibold whitespace-nowrap shrink-0 sm:min-w-[244px]"
          >
            <span>💖 Begin</span>
          </button>
        </div>

        <div
          aria-hidden="true"
          className="mx-auto mt-9 h-px w-16 bg-gradient-to-r from-transparent via-[#e8b4a0]/75 to-transparent"
        />

        <p className="mt-4 text-xs font-medium tracking-[0.08em] text-[#8a5e7f]">
          Shreyash · For Mina
        </p>
      </div>
    </section>
  );
}
