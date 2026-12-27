import { AmbientBackdrop } from './AmbientBackdrop';

interface LoadingScreenProps {
  fadingOut: boolean;
}

export function LoadingScreen({ fadingOut }: LoadingScreenProps) {
  return (
    <section
      aria-label="Loading"
      data-testid="loading-screen"
      className={`bg-loading-gradient fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-[600ms] ease-out ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <AmbientBackdrop variant="loading" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Layered soft aura behind heart */}
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute -top-12 h-52 w-52 rounded-full bg-pink-500/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-soft-glow absolute -top-8 h-36 w-36 rounded-full bg-purple-400/25 blur-2xl"
        />

        {/* Glowing animated heart */}
        <div className="animate-heartbeat-glow relative mb-9 flex h-24 w-24 items-center justify-center">
          <svg viewBox="0 0 64 64" className="h-24 w-24" aria-hidden="true">
            <defs>
              <linearGradient id="loadingHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd1e3" />
                <stop offset="50%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            <path
              fill="url(#loadingHeartGrad)"
              d="M32 56.4C14.8 43.2 6 33.4 6 22.8 6 14.5 12.6 8 20.6 8c4.9 0 9.1 2.4 11.4 6.2C34.3 10.4 38.5 8 43.4 8 51.4 8 58 14.5 58 22.8c0 10.6-8.8 20.4-26 33.6z"
            />
          </svg>
        </div>

        <h1 className="font-display text-balance text-3xl font-semibold tracking-[0.015em] text-white drop-shadow-[0_2px_18px_rgba(38,10,44,0.62)] sm:text-[2.5rem]">
          Loading something special...{' '}
          <span className="align-[0.04em] text-[0.8em]">❤️</span>
        </h1>

        <div
          aria-hidden="true"
          className="mt-8 h-1.5 w-48 overflow-hidden rounded-full bg-white/15 shadow-[0_0_16px_rgba(244,114,182,0.22)] ring-1 ring-white/10"
        >
          <div className="loading-bar-fill h-full w-full rounded-full bg-gradient-to-r from-pink-300 via-rose-200 to-purple-300" />
        </div>
      </div>
    </section>
  );
}
