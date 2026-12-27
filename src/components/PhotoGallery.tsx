import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import {
  GALLERY_AUTOPLAY_MS,
  MINA_GALLERY_SLIDES,
  wrapSlideIndex,
} from '../utils/storyFlow';

interface PhotoGalleryProps {
  slideIndex: number;
  onSlideChange: (nextIndex: number) => void;
  onContinue: () => void;
}

export function PhotoGallery({
  slideIndex,
  onSlideChange,
  onContinue,
}: PhotoGalleryProps) {
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = MINA_GALLERY_SLIDES.length;
  const activeSlide = MINA_GALLERY_SLIDES[slideIndex] ?? MINA_GALLERY_SLIDES[0];

  useEffect(() => {
    if (isPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      onSlideChange(wrapSlideIndex(slideIndex + 1, total));
    }, GALLERY_AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [slideIndex, total, isPaused, onSlideChange]);

  const goPrev = () => {
    setIsPaused(true);
    onSlideChange(wrapSlideIndex(slideIndex - 1, total));
  };

  const goNext = () => {
    setIsPaused(true);
    onSlideChange(wrapSlideIndex(slideIndex + 1, total));
  };

  const selectSlide = (index: number) => {
    setIsPaused(true);
    onSlideChange(wrapSlideIndex(index, total));
  };

  const handleTouchStart = (clientX: number) => {
    touchStartXRef.current = clientX;
  };

  const handleTouchEnd = (clientX: number) => {
    const startX = touchStartXRef.current;
    touchStartXRef.current = null;
    if (startX === null) {
      return;
    }
    const delta = clientX - startX;
    if (Math.abs(delta) > 48) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  return (
    <section
      aria-label="Photo gallery"
      data-testid="gallery-screen"
      className="animate-stage-in flex w-full max-w-md flex-col items-center px-5 lg:max-w-4xl"
    >
      <div className="glass-card w-full rounded-[2.1rem] p-5 sm:p-8 lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12 lg:p-10">
        {/* Centered portrait frame with slow crossfade + gentle Ken Burns zoom */}
        <div
          className="relative mx-auto aspect-[3/4] w-full max-w-[340px] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100 shadow-[0_22px_50px_-18px_rgba(92,30,76,0.34),0_0_0_1px_rgba(232,180,160,0.5)] lg:max-w-none"
          onTouchStart={(e) => handleTouchStart(e.touches[0].clientX)}
          onTouchEnd={(e) => handleTouchEnd(e.changedTouches[0].clientX)}
        >
          {MINA_GALLERY_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIndex;
            const hasFailed = Boolean(failedSlides[slide.id]);

            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? 'z-10 opacity-100' : 'z-0 opacity-0'
                }`}
              >
                {hasFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 px-6 text-center">
                    <Heart className="mb-3 h-10 w-10 text-[#d93f78]" />
                    <p className="font-display text-xl text-[#3b1c36]">
                      {slide.caption}
                    </p>
                  </div>
                ) : (
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    style={{ objectPosition: slide.objectPosition }}
                    className={`h-full w-full object-cover ${
                      isActive ? 'animate-ken-burns' : ''
                    }`}
                  />
                )}
              </div>
            );
          })}

          {/* Subtle bottom vignette strictly for visual depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#32122d]/32 via-[#32122d]/8 to-transparent"
          />

          {/* Compact left/right tap controls */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute top-1/2 left-2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full text-[#3b1c36] active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-[0_6px_18px_-8px_rgba(56,14,48,0.35)] backdrop-blur-md transition-all duration-200 hover:bg-white">
              <ChevronLeft className="h-5 w-5" />
            </span>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute top-1/2 right-2 z-30 flex min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full text-[#3b1c36] active:scale-95"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/80 shadow-[0_6px_18px_-8px_rgba(56,14,48,0.35)] backdrop-blur-md transition-all duration-200 hover:bg-white">
              <ChevronRight className="h-5 w-5" />
            </span>
          </button>
        </div>

        {/* Caption, slide indicators & Continue action */}
        <div className="mt-7 flex flex-col items-center text-center lg:mt-0 lg:items-start lg:text-left">
          <p className="text-xs font-medium tracking-[0.08em] text-[#8a5e7f] tabular-nums">
            {slideIndex + 1} / {total} · Moments of Mina
          </p>

          <h2
            key={activeSlide.id}
            data-testid="gallery-caption"
            className="font-display animate-stage-in mt-3.5 min-h-[3.5rem] max-w-md text-balance text-3xl font-semibold leading-snug text-[#3b1c36] sm:text-4xl lg:min-h-[4.75rem]"
          >
            “{activeSlide.caption}”
          </h2>

          {/* Dot navigation indicators */}
          <div
            className="mt-4 flex items-center gap-1"
            role="tablist"
            aria-label="Choose a photo"
          >
            {MINA_GALLERY_SLIDES.map((slide, idx) => {
              const active = idx === slideIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show photo ${idx + 1}: ${slide.caption}`}
                  onClick={() => selectSlide(idx)}
                  className="flex min-h-[44px] min-w-[32px] items-center justify-center rounded-full"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-7 bg-gradient-to-r from-[#ec5a8e] to-[#b83b7c]'
                        : 'w-2 bg-[#d5a8bf] hover:bg-[#c589a9]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="rose-btn mt-5 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-semibold whitespace-nowrap shrink-0 sm:w-auto sm:min-w-[216px]"
          >
            <span>Read My Letter</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
