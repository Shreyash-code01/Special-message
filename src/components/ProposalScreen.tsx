import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Heart } from 'lucide-react';
import {
  PROPOSAL_SEQUENCE,
  computeRandomNoPosition,
  getProposalStep,
  shouldNoButtonMove,
  type FloatingPos,
  type ProposalSequenceStep,
} from '../utils/storyFlow';

interface ProposalScreenProps {
  noCount: number;
  onYes: () => void;
  onNo: () => void;
}

const BUTTON_DIMENSIONS = 'h-[52px] w-[132px] sm:h-[54px] sm:w-[152px]';
const FADE_DURATION_MS = 380;

export function ProposalScreen({
  noCount,
  onYes,
  onNo,
}: ProposalScreenProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [noPos, setNoPos] = useState<FloatingPos | null>(null);
  const [prevStep, setPrevStep] = useState<ProposalSequenceStep | null>(null);
  const [incomingVisible, setIncomingVisible] = useState(true);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastStepRef = useRef<ProposalSequenceStep>(getProposalStep(noCount));

  const step = getProposalStep(noCount);
  const stickerFailed = Boolean(failedSrcs[step.gifSrc]);
  const isFloating = shouldNoButtonMove(noCount) && noPos !== null;
  const hasChosenHonestly = noCount >= 11;

  // Preload all proposal GIFs and images once so tap transitions stay smooth
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const seen = new Set<string>();
    for (const item of PROPOSAL_SEQUENCE) {
      if (seen.has(item.gifSrc)) {
        continue;
      }
      seen.add(item.gifSrc);
      const img = new window.Image();
      img.src = item.gifSrc;
    }
  }, []);

  // Crossfade cleanly between outgoing and incoming GIF/image (leaving only 1 visible)
  useEffect(() => {
    const previous = lastStepRef.current;
    if (previous.id === step.id && previous.gifSrc === step.gifSrc) {
      return;
    }

    lastStepRef.current = step;
    setPrevStep(previous);
    setIncomingVisible(false);

    const frame = window.requestAnimationFrame(() => {
      setIncomingVisible(true);
    });
    const cleanup = window.setTimeout(() => {
      setPrevStep(null);
    }, FADE_DURATION_MS + 40);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(cleanup);
    };
  }, [step]);

  // Keep button safely inside viewport when screen resizes/rotates while floating
  useEffect(() => {
    if (!shouldNoButtonMove(noCount)) {
      setNoPos(null);
      return;
    }
    const handleResize = () => {
      const btnRect = noBtnRef.current?.getBoundingClientRect();
      const next = computeRandomNoPosition({
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        buttonWidth: btnRect?.width || 132,
        buttonHeight: btnRect?.height || 52,
        avoidRects: [
          cardRef.current?.getBoundingClientRect(),
          yesBtnRef.current?.getBoundingClientRect(),
        ],
        currentPos: null,
      });
      setNoPos(next);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [noCount]);

  const handleNoClick = () => {
    const nextCount = noCount + 1;

    if (shouldNoButtonMove(nextCount)) {
      const btnRect = noBtnRef.current?.getBoundingClientRect();
      const next = computeRandomNoPosition({
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        buttonWidth: btnRect?.width || 132,
        buttonHeight: btnRect?.height || 52,
        avoidRects: [
          cardRef.current?.getBoundingClientRect(),
          yesBtnRef.current?.getBoundingClientRect(),
        ],
        currentPos: noPos,
      });
      setNoPos(next);
    } else {
      setNoPos(null);
    }

    onNo();
  };

  const floatingStyle: CSSProperties | undefined =
    isFloating && noPos
      ? {
          position: 'fixed',
          left: 0,
          top: 0,
          transform: `translate3d(${noPos.x}px, ${noPos.y}px, 0)`,
          transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          zIndex: 45,
        }
      : undefined;

  const noButtonElement = (
    <button
      ref={noBtnRef}
      type="button"
      onClick={handleNoClick}
      style={floatingStyle}
      data-floating={isFloating ? 'true' : 'false'}
      className={`soft-secondary-btn inline-flex ${BUTTON_DIMENSIONS} items-center justify-center gap-1.5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 sm:text-lg ${
        isFloating ? 'bg-white/95 shadow-[0_14px_30px_-10px_rgba(92,30,76,0.28)]' : ''
      }`}
    >
      <span>💔 No</span>
    </button>
  );

  return (
    <section
      aria-label="Proposal"
      data-testid="proposal-screen"
      className="animate-stage-in flex w-full max-w-md flex-col items-center px-4 sm:px-5 lg:max-w-xl"
    >
      <div
        ref={cardRef}
        className="glass-card relative w-full rounded-[2.1rem] px-5 py-8 text-center sm:px-12 sm:py-11"
      >
        {/* Centered GIF / sticker frame: 216px wide on mobile (180-240px range), strictly object-contain so nothing stretches or crops */}
        <div
          data-testid="proposal-media-frame"
          className={`animate-sticker-float relative mx-auto mb-6 flex h-[216px] w-[216px] items-center justify-center overflow-hidden rounded-[1.85rem] ${step.bgClass} shadow-[0_18px_38px_-14px_rgba(148,72,118,0.26),0_0_0_1px_rgba(232,180,160,0.48)] transition-colors duration-300 sm:h-[236px] sm:w-[236px]`}
        >
          {prevStep && !failedSrcs[prevStep.gifSrc] && (
            <img
              key={`out-${prevStep.id}`}
              src={prevStep.gifSrc}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className={`pointer-events-none absolute inset-0 h-full w-full object-contain p-2 transition-opacity duration-[380ms] ease-out ${
                incomingVisible ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}

          {stickerFailed ? (
            <Heart className="h-20 w-20 text-[#d93f78]" fill="currentColor" />
          ) : (
            <img
              key={`in-${step.id}-${step.gifSrc}`}
              src={step.gifSrc}
              alt={step.alt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedSrcs((prev) => ({ ...prev, [step.gifSrc]: true }))
              }
              className={`relative h-full w-full object-contain p-2 transition-opacity duration-[380ms] ease-out ${
                incomingVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        <h1 className="font-display text-balance text-4xl font-semibold leading-[1.15] tracking-tight text-[#3b1c36] sm:text-5xl">
          Will you be my Valentine?{' '}
          <span className="align-[0.04em] text-[0.78em]">❤️</span>
        </h1>

        {/* Current message strictly BETWEEN the question and buttons (fixed-height keeps Yes locked) */}
        <div
          className="mx-auto mt-3.5 flex h-[3.5rem] max-w-xs items-center justify-center"
          data-testid="proposal-message-slot"
        >
          {step.note && (
            <p
              key={hasChosenHonestly ? 'honest-final' : step.id}
              role="status"
              data-testid="no-sequence-note"
              className="animate-stage-in text-balance text-[15px] font-medium leading-snug text-[#683b5d] sm:text-base"
            >
              {hasChosenHonestly
                ? 'Thank you for being honest. I’ll always respect your choice. 🤍'
                : step.note}
            </p>
          )}
        </div>

        {/* Both buttons strictly side by side in a single horizontal row */}
        <div
          className="mt-4 flex flex-row flex-nowrap items-center justify-center gap-6 sm:gap-9"
          data-testid="proposal-button-row"
        >
          <button
            ref={yesBtnRef}
            type="button"
            onClick={onYes}
            className={`rose-btn inline-flex ${BUTTON_DIMENSIONS} items-center justify-center gap-1.5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 sm:text-lg`}
          >
            <span>❤️ Yes</span>
          </button>

          {/* Placeholder keeps Yes fixed in place while No floats in portal */}
          {isFloating ? (
            <div className={BUTTON_DIMENSIONS} aria-hidden="true" />
          ) : (
            noButtonElement
          )}
        </div>
      </div>

      {/* Render floating No button at document.body so viewport bounds are exact */}
      {isFloating && typeof document !== 'undefined'
        ? createPortal(noButtonElement, document.body)
        : null}
    </section>
  );
}
