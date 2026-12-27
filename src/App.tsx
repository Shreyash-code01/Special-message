import { useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { CelebrationPopup } from './components/CelebrationPopup';
import { LoadingScreen } from './components/LoadingScreen';
import { LoveLetter } from './components/LoveLetter';
import { MusicToggle } from './components/MusicToggle';
import { PhotoGallery } from './components/PhotoGallery';
import { ProposalScreen } from './components/ProposalScreen';
import { WelcomeScreen } from './components/WelcomeScreen';
import {
  BACKGROUND_MUSIC_SRC,
  LOADING_DURATION_MS,
  LOADING_FADE_MS,
  createResetState,
  getInitialStage,
  getNextStage,
  getPrevStage,
  getStageProgressIndex,
  shouldShowMusicControl,
  type StoryStage,
} from './utils/storyFlow';

const STORY_STEPS = ['Welcome', 'Memories', 'Letter', 'Question'] as const;

export default function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [stage, setStage] = useState<StoryStage>(() =>
    getInitialStage(typeof window !== 'undefined' ? window.location.search : ''),
  );
  const [loadingFading, setLoadingFading] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [celebrationOpen, setCelebrationOpen] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [musicUnlocked, setMusicUnlocked] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // Keep loading screen fully visible (~2.6s), then smoothly crossfade to Welcome
  useEffect(() => {
    if (stage !== 'loading') {
      return;
    }

    const fadeStartMs = Math.max(2000, LOADING_DURATION_MS - 400);
    const fadeTimer = window.setTimeout(() => {
      setLoadingFading(true);
    }, fadeStartMs);

    const advanceTimer = window.setTimeout(() => {
      setStage('welcome');
      setLoadingFading(false);
    }, fadeStartMs + LOADING_FADE_MS);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [stage]);

  // Keep body data-stage updated for accessibility and verification
  useEffect(() => {
    document.body.dataset.stage = celebrationOpen ? 'celebration' : stage;
  }, [stage, celebrationOpen]);

  // Sync UI toggle state with real <audio> play/pause events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    const handlePlay = () => setIsMusicPlaying(true);
    const handlePause = () => setIsMusicPlaying(false);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  // Starts audio ONLY on the first Begin button user gesture
  const handleStartMusicFromBegin = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (musicUnlocked) {
      return;
    }
    audio.volume = 0.72;
    audio.loop = true;
    setMusicUnlocked(true);
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {
          setIsMusicPlaying(false);
        });
    }
  };

  const handleToggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }
    if (audio.paused) {
      audio.volume = 0.72;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsMusicPlaying(true);
          })
          .catch(() => {
            setIsMusicPlaying(false);
          });
      }
    } else {
      audio.pause();
      setIsMusicPlaying(false);
    }
  };

  const progressIndex = getStageProgressIndex(stage);
  const showTopChrome = stage !== 'loading' && stage !== 'welcome';
  const showMusicToggle = shouldShowMusicControl(stage, musicUnlocked);

  const handleBack = () => {
    setNoCount(0);
    setStage((prev) => getPrevStage(prev));
  };

  const handlePlayAgain = () => {
    const reset = createResetState();
    setCelebrationOpen(false);
    setNoCount(reset.noCount);
    setSlideIndex(reset.slideIndex);
    setStage(reset.stage);
  };

  return (
    <div className="bg-story-gradient relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Persistent background music element (plays only after Begin tap) */}
      <audio
        ref={audioRef}
        src={BACKGROUND_MUSIC_SRC}
        loop
        preload="auto"
        playsInline
      />

      {/* Ambient hearts, petals, and sparkles behind story cards */}
      {(stage !== 'loading' || loadingFading) && <AmbientBackdrop variant="story" />}

      {/* Loading screen overlay */}
      {stage === 'loading' && <LoadingScreen fadingOut={loadingFading} />}

      {/* Subtle top-right music control once unlocked by Begin */}
      {showMusicToggle && (
        <MusicToggle isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
      )}

      {/* Compact single-row mobile-friendly navigation chrome (hidden on loading & welcome) */}
      {showTopChrome && (
        <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between px-3 pt-[env(safe-area-inset-top)] sm:px-6">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#e8b4a0]/35 bg-white/70 text-[#3b1c36] shadow-[0_6px_18px_-10px_rgba(92,30,76,0.22)] backdrop-blur-md transition-all duration-200 hover:bg-white/95 active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <nav
            aria-label="Love story progress"
            className="flex items-center gap-2 pr-12 sm:pr-0"
          >
            {STORY_STEPS.map((label, idx) => {
              const reached = idx <= progressIndex;
              const current = idx === progressIndex;
              return (
                <span
                  key={label}
                  aria-current={current ? 'step' : undefined}
                  aria-label={label}
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    current
                      ? 'w-7 bg-gradient-to-r from-[#ec5a8e] to-[#c22e66] shadow-[0_0_10px_rgba(217,63,120,0.45)]'
                      : reached
                        ? 'w-2.5 bg-[#e69cb8]'
                        : 'w-2 bg-white/80'
                  }`}
                />
              );
            })}
          </nav>

          {/* Symmetric spacer to keep progress centered beside music toggle */}
          <div className="w-[44px] sm:w-[116px]" aria-hidden="true" />
        </header>
      )}

      {/* Centered main story viewport */}
      <main
        className={`relative z-10 flex w-full flex-col items-center justify-center py-6 pb-[max(2rem,env(safe-area-inset-bottom))] sm:py-10 ${
          showTopChrome
            ? 'min-h-[calc(100dvh-3.5rem)]'
            : 'min-h-[100dvh]'
        }`}
      >
        {(stage === 'welcome' || (stage === 'loading' && loadingFading)) && (
          <WelcomeScreen
            onStartMusic={handleStartMusicFromBegin}
            onBegin={() => setStage(getNextStage('welcome'))}
          />
        )}

        {stage === 'gallery' && (
          <PhotoGallery
            slideIndex={slideIndex}
            onSlideChange={setSlideIndex}
            onContinue={() => setStage(getNextStage('gallery'))}
          />
        )}

        {stage === 'letter' && (
          <LoveLetter onContinue={() => setStage(getNextStage('letter'))} />
        )}

        {stage === 'proposal' && (
          <ProposalScreen
            noCount={noCount}
            onYes={() => setCelebrationOpen(true)}
            onNo={() => setNoCount((prev) => prev + 1)}
          />
        )}
      </main>

      {/* Celebration popup modal */}
      {celebrationOpen && <CelebrationPopup onPlayAgain={handlePlayAgain} />}
    </div>
  );
}
