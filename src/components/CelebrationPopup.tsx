import { useRef, useState, type CSSProperties } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  CELEBRATION_POSTER_SRC,
  CELEBRATION_VIDEO_SRC,
} from '../utils/storyFlow';

interface CelebrationPopupProps {
  onPlayAgain: () => void;
}

interface ConfettiPiece {
  id: number;
  left: string;
  tx: string;
  ty: string;
  tr: string;
  color: string;
  shape: 'rect' | 'heart' | 'dot';
  size: number;
  delay: string;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  { id: 1, left: '12%', tx: '-42px', ty: '-120px', tr: '190deg', color: '#f472b6', shape: 'rect', size: 10, delay: '0ms' },
  { id: 2, left: '20%', tx: '-16px', ty: '-165px', tr: '-140deg', color: '#e8b4a0', shape: 'heart', size: 14, delay: '40ms' },
  { id: 3, left: '28%', tx: '-34px', ty: '-142px', tr: '220deg', color: '#c084fc', shape: 'dot', size: 9, delay: '80ms' },
  { id: 4, left: '36%', tx: '18px', ty: '-178px', tr: '-180deg', color: '#fb7185', shape: 'rect', size: 10, delay: '20ms' },
  { id: 5, left: '44%', tx: '-12px', ty: '-154px', tr: '160deg', color: '#fde2ec', shape: 'heart', size: 15, delay: '90ms' },
  { id: 6, left: '52%', tx: '24px', ty: '-186px', tr: '240deg', color: '#f472b6', shape: 'rect', size: 9, delay: '30ms' },
  { id: 7, left: '60%', tx: '38px', ty: '-150px', tr: '-200deg', color: '#e8b4a0', shape: 'dot', size: 9, delay: '70ms' },
  { id: 8, left: '68%', tx: '28px', ty: '-172px', tr: '150deg', color: '#d8b4fe', shape: 'heart', size: 13, delay: '50ms' },
  { id: 9, left: '76%', tx: '52px', ty: '-136px', tr: '-170deg', color: '#ec4899', shape: 'rect', size: 11, delay: '10ms' },
  { id: 10, left: '84%', tx: '40px', ty: '-118px', tr: '210deg', color: '#f9a8d4', shape: 'dot', size: 8, delay: '100ms' },
  { id: 11, left: '16%', tx: '-58px', ty: '48px', tr: '-120deg', color: '#f9a8d4', shape: 'heart', size: 12, delay: '110ms' },
  { id: 12, left: '86%', tx: '58px', ty: '52px', tr: '130deg', color: '#f472b6', shape: 'heart', size: 12, delay: '120ms' },
  { id: 13, left: '32%', tx: '-26px', ty: '-112px', tr: '90deg', color: '#fda4af', shape: 'rect', size: 9, delay: '140ms' },
  { id: 14, left: '66%', tx: '24px', ty: '-116px', tr: '-90deg', color: '#fde68a', shape: 'dot', size: 8, delay: '150ms' },
  { id: 15, left: '48%', tx: '0px', ty: '-192px', tr: '180deg', color: '#ec4899', shape: 'heart', size: 16, delay: '0ms' },
  { id: 16, left: '56%', tx: '44px', ty: '-124px', tr: '260deg', color: '#c084fc', shape: 'rect', size: 9, delay: '60ms' },
];

export function CelebrationPopup({ onPlayAgain }: CelebrationPopupProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-heading"
      data-testid="celebration-popup"
      className="animate-backdrop-fade fixed inset-0 z-50 flex items-center justify-center bg-[#280e2f]/58 p-4 pt-14 pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:p-6"
    >
      {/* Ambient confetti & floating heart burst */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
      >
        {CONFETTI_PIECES.map((c) => {
          const style = {
            left: c.left,
            top: '48%',
            '--tx': c.tx,
            '--ty': c.ty,
            '--tr': c.tr,
            '--ts': '1.08',
            animationDelay: c.delay,
            animationDuration: '1400ms',
          } as CSSProperties;

          if (c.shape === 'heart') {
            return (
              <svg
                key={c.id}
                viewBox="0 0 24 24"
                width={c.size}
                height={c.size}
                className="animate-heart-burst absolute"
                style={style}
              >
                <path
                  fill={c.color}
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                />
              </svg>
            );
          }

          return (
            <span
              key={c.id}
              className={`animate-heart-burst absolute block ${
                c.shape === 'dot' ? 'rounded-full' : 'rounded-[2px]'
              }`}
              style={{
                ...style,
                width: c.size,
                height: c.shape === 'rect' ? c.size * 0.55 : c.size,
                backgroundColor: c.color,
              }}
            />
          );
        })}
      </div>

      {/* Centered popup modal */}
      <div className="glass-popup animate-popup-rise relative z-10 max-h-[calc(100dvh-5rem)] w-full max-w-md overflow-y-auto rounded-[2.1rem] px-6 py-7 text-center sm:max-h-[90dvh] sm:max-w-lg sm:px-9 sm:py-9">
        <p className="animate-stagger-1 text-xs font-semibold tracking-[0.18em] text-[#b82d63]">
          💕 OUR STORY BEGINS
        </p>

        {/* Uploaded celebration video inside popup (muted by default so background song keeps playing) */}
        <div
          className="animate-stagger-2 relative mt-4 aspect-video w-full overflow-hidden rounded-[1.35rem] bg-[#2f1435] shadow-[0_18px_40px_-14px_rgba(68,20,62,0.48),0_0_0_1px_rgba(232,180,160,0.52)]"
          data-testid="celebration-video-container"
        >
          {videoFailed ? (
            <img
              src={CELEBRATION_POSTER_SRC}
              alt="Romantic sky lanterns glowing over calm twilight water"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          ) : (
            <video
              ref={videoRef}
              src={CELEBRATION_VIDEO_SRC}
              poster={CELEBRATION_POSTER_SRC}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              aria-label="Celebration video"
              className="h-full w-full object-cover"
            />
          )}

          {!videoFailed && (
            <div className="absolute right-2.5 bottom-2.5 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute celebration video' : 'Mute celebration video'}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full bg-[#240d29]/68 text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-[#240d29]/88 active:scale-95"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause celebration video' : 'Play celebration video'}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full bg-[#240d29]/68 text-white shadow-sm backdrop-blur-md transition-all duration-200 hover:bg-[#240d29]/88 active:scale-95"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-[1px]" />
                )}
              </button>
            </div>
          )}
        </div>

        <h2
          id="celebration-heading"
          className="font-display animate-stagger-3 mt-6 text-balance text-4xl font-semibold leading-[1.15] tracking-tight text-[#3b1c36] sm:text-[2.7rem]"
        >
          <span className="align-[0.04em] text-[0.76em]">❤️</span> She Said Yes!{' '}
          <span className="align-[0.04em] text-[0.76em]">❤️</span>
        </h2>

        <div
          aria-hidden="true"
          className="animate-stagger-3 mx-auto my-3.5 flex items-center justify-center gap-3"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#e8b4a0]/90" />
          <span className="h-1 w-1 rounded-full bg-[#d99a86]" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#e8b4a0]/90" />
        </div>

        <div className="animate-stagger-3 mx-auto max-w-sm space-y-1.5 text-[15px] leading-[1.68] text-[#5c3054] sm:text-base">
          <p className="text-balance">
            You just made Shreyash the happiest person alive.
          </p>
          <p className="text-balance">Thank you for saying yes.</p>
          <p className="text-balance pt-0.5 font-medium text-[#3b1c36]">
            Now let’s create beautiful memories together. 🌹
          </p>
        </div>

        <button
          type="button"
          onClick={onPlayAgain}
          className="rose-btn animate-stagger-4 mt-7 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full px-9 py-3 text-base font-semibold whitespace-nowrap shrink-0 sm:w-auto sm:min-w-[220px]"
        >
          <span>💖 Play Again</span>
        </button>
      </div>
    </div>
  );
}
