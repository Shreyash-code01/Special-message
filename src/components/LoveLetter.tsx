import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Mail } from 'lucide-react';
import {
  LOVE_LETTER_PARAGRAPHS,
  getTotalParagraphChars,
  getTypewriterVisibleParagraphs,
} from '../utils/storyFlow';

interface LoveLetterProps {
  onContinue: () => void;
}

export function LoveLetter({ onContinue }: LoveLetterProps) {
  const totalChars = useMemo(
    () => getTotalParagraphChars(LOVE_LETTER_PARAGRAPHS),
    [],
  );

  const [revealedChars, setRevealedChars] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return totalChars;
    }
    return 0;
  });

  useEffect(() => {
    if (revealedChars >= totalChars) {
      return;
    }
    const timer = window.setTimeout(() => {
      setRevealedChars((prev) => Math.min(totalChars, prev + 2));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [revealedChars, totalChars]);

  const isComplete = revealedChars >= totalChars;
  const visibleParagraphs = useMemo(
    () =>
      getTypewriterVisibleParagraphs(LOVE_LETTER_PARAGRAPHS, revealedChars),
    [revealedChars],
  );

  const revealAll = () => {
    setRevealedChars(totalChars);
  };

  return (
    <section
      aria-label="Love letter"
      data-testid="letter-screen"
      className="animate-stage-in flex w-full max-w-md flex-col items-center px-5 lg:max-w-2xl"
    >
      <div
        className="glass-card relative w-full rounded-[2.1rem] px-7 py-10 text-center sm:px-12 sm:py-14"
        onClick={!isComplete ? revealAll : undefined}
      >
        {/* Decorative envelope & heart emblem with soft glow */}
        <div className="relative mx-auto mb-7 flex h-16 w-16 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-soft-glow absolute inset-0 rounded-full bg-pink-300/30 blur-lg"
          />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-pink-50 via-white to-purple-100 text-[#d93f78] shadow-[0_10px_24px_-12px_rgba(217,63,120,0.4)] ring-1 ring-[#e8b4a0]/55">
            <Mail className="h-6 w-6" aria-hidden="true" />
          </div>
        </div>

        {/* Letter content area with fixed minimum height so layout doesn't jump during typewriter */}
        <div className="mx-auto min-h-[268px] max-w-lg space-y-4 sm:min-h-[288px] sm:space-y-5">
          {visibleParagraphs.map((paragraph, index) => {
            const isGreeting = index === 0;
            const isClosing = index === LOVE_LETTER_PARAGRAPHS.length - 1;
            const isActiveParagraph =
              !isComplete && index === visibleParagraphs.length - 1;

            return (
              <p
                key={index}
                className={
                  isGreeting
                    ? 'font-display text-3xl font-semibold tracking-tight text-[#3b1c36] sm:text-4xl'
                    : isClosing
                      ? 'font-display pt-1.5 text-2xl font-semibold text-[#b82d63] sm:text-[2rem]'
                      : 'text-[15px] leading-[1.72] text-[#4f2848] sm:text-[16px]'
                }
              >
                {paragraph}
                {isActiveParagraph && (
                  <span
                    aria-hidden="true"
                    className="animate-caret ml-0.5 inline-block h-[1em] w-[2px] rounded-full align-middle bg-[#d93f78]"
                  />
                )}
              </p>
            );
          })}
        </div>

        {/* Subtle rose-gold divider */}
        <div
          aria-hidden="true"
          className="mx-auto my-8 flex items-center justify-center gap-3"
        >
          <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#e8b4a0]/85" />
          <span className="h-1 w-1 rounded-full bg-[#d99a86]" />
          <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#e8b4a0]/85" />
        </div>

        <div className="flex flex-col items-center gap-3">
          {!isComplete && (
            <button
              type="button"
              onClick={revealAll}
              className="min-h-[36px] text-xs font-medium text-[#8a5e7f] underline-offset-4 transition-colors hover:text-[#3b1c36] hover:underline"
            >
              Show full letter
            </button>
          )}

          <button
            type="button"
            onClick={onContinue}
            className="rose-btn inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full px-8 py-3 text-base font-semibold whitespace-nowrap shrink-0 sm:w-auto sm:min-w-[224px]"
          >
            <span>One Last Question</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
