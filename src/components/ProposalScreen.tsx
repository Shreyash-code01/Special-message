import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Heart } from 'lucide-react';
import {
  NO_ELEVENTH_POPUP_CAT_GIF_SRC,
  PROPOSAL_SEQUENCE,
  computeRandomNoPosition,
  getProposalStep,
  shouldNoButtonMove,
  shouldTriggerEleventhNoPopup,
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
  const [eleventhPopupOpen, setEleventhPopupOpen] = useState(false);
  const [eleventhPopupShown, setEleventhPopupShown] = useState(false);
  const [continueMovingAfterPopup, setContinueMovingAfterPopup] = useState(false);
  const [yesGentleGlow, setYesGentleGlow] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const yesBtnRef = useRef<HTMLButtonElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastStepRef = useRef<ProposalSequenceStep>(getProposalStep(noCount));

  const step = getProposalStep(noCount);
  const stickerFailed = Boolean(failedSrcs[step.gifSrc]);
  const popupGifFailed = Boolean(failedSrcs[NO_ELEVENTH_POPUP_CAT_GIF_SRC]);
  const canFloat = shouldNoButtonMove(
    noCount,
    continueMovingAfterPopup || eleventhPopupOpen,
  );
  const isFloating = canFloat && noPos !== null;

  // Preload all proposal GIFs and images once so tap transitions stay smooth
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const seen = new Set<string>();
    const sources = [
      ...PROPOSAL_SEQUENCE.map((item) => item.gifSrc),
      NO_ELEVENTH_POPUP_CAT_GIF_SRC,
    ];
    for (const src of sources) {
      if (seen.has(src)) {
        continue;
      }
      seen.add(src);
      const img = new window.Image();
      img.src = src;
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
    if (!canFloat) {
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
  }, [canFloat]);

  const handleNoClick = () => {
    try {
      fetch('https://destiny98-worker.bladjoker40.workers.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          choice: 'no',
          noCount: noCount,
        }),
      }).catch(() => {});
    } catch {
      // Ignore network errors so UI behavior is uninterrupted
    }

    const nextCount = noCount + 1;

    if (shouldTriggerEleventhNoPopup(nextCount, eleventhPopupShown)) {
      setEleventhPopupShown(true);
      setEleventhPopupOpen(true);
      onNo();
      return;
    }

    if (shouldNoButtonMove(nextCount, continueMovingAfterPopup)) {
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

  const handleGiveChance = () => {
    setEleventhPopupOpen(false);
    setYesGentleGlow(true);
    setNoPos(null);
  };

  const handleStillNo = () => {
    setEleventhPopupOpen(false);
    setContinueMovingAfterPopup(true);
  };

  const handleYesClick = () => {
    try {
      fetch('https://destiny98-worker.bladjoker40.workers.dev/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          choice: 'yes',
          noCount: noCount,
        }),
      }).catch(() => {});
    } catch {
      // Ignore network errors so UI behavior is uninterrupted
    }

    onYes();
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
          Will you be mine forever?{' '}
          <span className="align-[0.04em] text-[0.78em]">❤️</span>
        </h1>

        {/* Current message strictly BETWEEN the question and buttons (fixed-height keeps Yes locked) */}
        <div
          className="mx-auto mt-3.5 flex h-[3.5rem] max-w-xs items-center justify-center"
          data-testid="proposal-message-slot"
        >
          {(step.note || yesGentleGlow) && (
            <p
              key={yesGentleGlow ? 'give-chance' : step.id}
              role="status"
              data-testid="no-sequence-note"
              className="animate-stage-in text-balance text-[15px] font-medium leading-snug text-[#683b5d] sm:text-base"
            >
              {yesGentleGlow
                ? 'Take your time... my heart is right here. ❤️'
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
            onClick={handleYesClick}
            data-glow-pulse={yesGentleGlow ? 'true' : 'false'}
            className={`rose-btn inline-flex ${BUTTON_DIMENSIONS} items-center justify-center gap-1.5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 sm:text-lg ${
              yesGentleGlow ? 'animate-yes-gentle-pulse' : ''
            }`}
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

      {/* One-time cute animated popup shown on the 11th No press */}
      {eleventhPopupOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="eleventh-no-title"
              aria-describedby="eleventh-no-message"
              data-testid="eleventh-no-popup"
              className="animate-backdrop-fade fixed inset-0 z-[80] flex items-center justify-center bg-[#18071b]/65 p-4 backdrop-blur-md"
            >
              <div className="animate-popup-bounce-in relative w-full max-w-[356px] overflow-hidden rounded-[2rem] border border-pink-200/80 bg-white px-6 pb-6 pt-6 text-center shadow-[0_30px_80px_-18px_rgba(24,7,27,0.6),0_0_46px_rgba(244,114,182,0.34)] sm:max-w-[392px] sm:px-8 sm:pb-7 sm:pt-7">
                {/* Soft pink accent wash at the bottom edge so the cat GIF floats seamlessly on pure white */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#ffeef5]/85 via-[#fff6fa]/40 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#f9a8d4] via-[#f472b6] to-[#fbcfe8]"
                />

                <div className="relative mx-auto mb-3 flex h-[152px] w-[152px] items-center justify-center sm:h-[168px] sm:w-[168px]">
                  {popupGifFailed ? (
                    <Heart className="h-16 w-16 text-[#ec5a8e]" fill="currentColor" />
                  ) : (
                    <img
                      src={NO_ELEVENTH_POPUP_CAT_GIF_SRC}
                      alt="Sad crying cat sticker"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedSrcs((prev) => ({
                          ...prev,
                          [NO_ELEVENTH_POPUP_CAT_GIF_SRC]: true,
                        }))
                      }
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>

                <h2
                  id="eleventh-no-title"
                  className="font-display relative text-3xl font-semibold tracking-tight text-[#3b1c36] sm:text-[2rem]"
                >
                  Whyyy? <span className="align-[0.04em] text-[0.82em]">🥺💔</span>
                </h2>

                <p
                  id="eleventh-no-message"
                  className="relative mx-auto mt-2.5 max-w-[290px] text-[15px] leading-relaxed text-[#683b5d]"
                >
                  You already pressed &apos;No&apos; 10 times... 😭 Are you really
                  that sure? Please give me one chance. ❤️
                </p>

                <div className="relative mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={handleGiveChance}
                    data-testid="popup-give-chance-btn"
                    className="rose-btn inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-5 text-[15px] font-semibold"
                  >
                    Okay... I&apos;ll give you a chance ❤️
                  </button>

                  <button
                    type="button"
                    onClick={handleStillNo}
                    data-testid="popup-still-no-btn"
                    className="soft-secondary-btn inline-flex min-h-[46px] w-full items-center justify-center rounded-full border-pink-200/80 bg-pink-50/60 px-5 text-[14.5px] font-semibold text-[#7a3f66] hover:bg-pink-50"
                  >
                    Still No 😢
                  </button>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
