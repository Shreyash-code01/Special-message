export type StoryStage =
  | 'loading'
  | 'welcome'
  | 'gallery'
  | 'letter'
  | 'proposal';

export interface GallerySlide {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

export const LOADING_DURATION_MS = 3000;
export const LOADING_FADE_MS = 600;
export const BEGIN_BURST_DELAY_MS = 520;
export const GALLERY_AUTOPLAY_MS = 4800;

export const MINA_GALLERY_SLIDES: readonly GallerySlide[] = [
  {
    id: 'tree-smile',
    src: './assets/mina/mina_4_tree_smile.jpg',
    alt: 'Mina smiling warmly next to a decorated tree',
    caption: 'Your smile is beautiful.',
    objectPosition: 'center 26%',
  },
  {
    id: 'yellow-suit',
    src: './assets/mina/mina_1_yellow_suit.jpg',
    alt: 'Mina looking radiant in a mustard yellow traditional suit and sunglasses',
    caption: 'You always look amazing.',
    objectPosition: 'center 6%',
  },
  {
    id: 'moon-profile',
    src: './assets/mina/mina_2_moon_profile.jpg',
    alt: 'Mina sitting peacefully in profile in front of a textured moon wall',
    caption: 'One of my favorite pictures.',
    objectPosition: 'center 52%',
  },
  {
    id: 'moon-right',
    src: './assets/mina/mina_3_moon_right.jpg',
    alt: 'Mina looking gently to the side in front of the moon wall',
    caption: 'Every picture feels special.',
    objectPosition: 'center 52%',
  },
  {
    id: 'balcony-flowers',
    src: './assets/mina/mina_5_balcony.jpg',
    alt: 'Mina standing on a sunny balcony beside bright pink bougainvillea flowers',
    caption: 'Always effortlessly graceful.',
    objectPosition: 'center 42%',
  },
  {
    id: 'white-tee',
    src: './assets/mina/mina_6_white_tee.jpg',
    alt: 'Mina smiling softly in a white tee in front of the moon wall',
    caption: 'So sweet in every moment.',
    objectPosition: 'center 35%',
  },
  {
    id: 'green-tee',
    src: './assets/mina/mina_7_green_tee.jpg',
    alt: 'Mina looking gently away in a dark green tee beside the moon wall',
    caption: 'My favorite kind of magic.',
    objectPosition: 'center 55%',
  },
];

export const PROPOSAL_STICKER_SRC = './assets/aistudio/LOVE_89425f5f.gif';

export const PROPOSAL_PLEASE_GIF_SRC = './assets/aistudio/ple_2bbddf7d.gif';

export const PROPOSAL_SAD_GIF_SRC = './assets/aistudio/sad_db4d5f41.gif';

export const CELEBRATION_REACTION_GIF_SRC = './assets/aistudio/baby_03c05d7c.gif';

export const NO_CRYING_CAT_GIF_SRC =
  './assets/aistudio/crying-gif-a248f22k99zyc9fy_f6d20e24.gif';

export const NO_CRYING_BABY_GIF_SRC =
  './assets/aistudio/cute-crying-baby-0xzo9rwr6hfxmb4a__1__a2c71302.gif';

export const NO_PLIISSSS_IMG_SRC =
  './assets/aistudio/eab94c68-e927-41d1-be5c-31c01fcce55d_6b1ebf71.jpeg';

export const NO_MAAN_JAO_CUTIE_IMG_SRC =
  './assets/aistudio/Maan_jao_cutie___61dd3c99.jpeg';

export const NO_CRYING_PANDA_GIF_SRC =
  './assets/aistudio/67b66e10-926c-4080-a3ab-88e8b0fb767e_2094ccf6.gif';

export const NO_ELEVENTH_POPUP_CAT_GIF_SRC =
  './assets/aistudio/Cat_Farsi_Sad_Sticker_-_Cat_Farsi_Sad_Cry_-_Discover___Share_GIFs_916b4d78.gif';

export const CELEBRATION_VIDEO_SRC = './assets/aistudio/lo_17f9b7aa.mp4';

export const BACKGROUND_MUSIC_SRC =
  './assets/aistudio/Until_I_found_you___best_part____slowed_reverb__256k__7cea356b.mp3';

export const CELEBRATION_POSTER_SRC =
  './src/assets/images/celebration_poster_1798394498944.jpg';

export interface ProposalSequenceStep {
  id: string;
  gifSrc: string;
  alt: string;
  fit: 'contain' | 'cover';
  bgClass: string;
  note: string | null;
}

export const MAX_MOVING_NO_TAPS = 10;
export const ELEVENTH_NO_POPUP_COUNT = 11;

export const PROPOSAL_SEQUENCE: readonly ProposalSequenceStep[] = [
  {
    id: 'ask',
    gifSrc: PROPOSAL_STICKER_SRC,
    alt: 'Cute shy character holding a love letter asking do you love me',
    fit: 'contain',
    bgClass: 'bg-white',
    note: null,
  },
  {
    id: 'tap-1',
    gifSrc: NO_CRYING_CAT_GIF_SRC,
    alt: 'Cute grey crying cat holding a phone on a pillow',
    fit: 'contain',
    bgClass: 'bg-white',
    note: 'Are you sure? 🥺',
  },
  {
    id: 'tap-2',
    gifSrc: NO_CRYING_BABY_GIF_SRC,
    alt: 'Adorable crying baby with a pouting lip',
    fit: 'contain',
    bgClass: 'bg-[#fdf5f7]',
    note: 'Please think once more... ❤️',
  },
  {
    id: 'tap-3',
    gifSrc: NO_PLIISSSS_IMG_SRC,
    alt: 'Cute blushing character with folded hands saying Pliissss',
    fit: 'contain',
    bgClass: 'bg-white',
    note: 'Pretty please? 🥹',
  },
  {
    id: 'tap-4',
    gifSrc: NO_MAAN_JAO_CUTIE_IMG_SRC,
    alt: 'Cute character holding a pink heart thinking Maan jao cutie',
    fit: 'contain',
    bgClass: 'bg-white',
    note: 'Maan jao na... 🙏❤️',
  },
  {
    id: 'tap-5',
    gifSrc: NO_CRYING_PANDA_GIF_SRC,
    alt: 'Cute blushing panda crying soft blue tears',
    fit: 'contain',
    bgClass: 'bg-[#fff8fb]',
    note: 'My little heart is melting right now... 🥺💗',
  },
  {
    id: 'tap-6',
    gifSrc: PROPOSAL_SAD_GIF_SRC,
    alt: 'Sad pink character crying waterfalls of tears',
    fit: 'contain',
    bgClass: 'bg-[#fff5f9]',
    note: 'Don’t break my heart... 💔',
  },
  {
    id: 'tap-7',
    gifSrc: PROPOSAL_PLEASE_GIF_SRC,
    alt: 'Cute pleading kitten asking pretty please',
    fit: 'contain',
    bgClass: 'bg-[#fff8fb]',
    note: 'Just one tiny yes? I’m still hoping... 🌹',
  },
  {
    id: 'tap-8',
    gifSrc: CELEBRATION_REACTION_GIF_SRC,
    alt: 'Smiling hopeful guy with folded hands asking kindly',
    fit: 'contain',
    bgClass: 'bg-[#fdf5f7]',
    note: 'Itni si baat hai... maan jao na? 🥹🙏',
  },
  {
    id: 'tap-9',
    gifSrc: PROPOSAL_STICKER_SRC,
    alt: 'Thoughtful character offering a love letter',
    fit: 'contain',
    bgClass: 'bg-white',
    note: 'I made all of this with all my heart for you... ❤️',
  },
  {
    id: 'tap-10',
    gifSrc: NO_MAAN_JAO_CUTIE_IMG_SRC,
    alt: 'Cute character holding a pink heart letting you choose honestly',
    fit: 'contain',
    bgClass: 'bg-white',
    note: 'Okay... you can choose honestly now.',
  },
];

export function getProposalStep(noCount: number): ProposalSequenceStep {
  const safeIndex = Math.max(
    0,
    Math.min(PROPOSAL_SEQUENCE.length - 1, Math.floor(noCount)),
  );
  return PROPOSAL_SEQUENCE[safeIndex];
}

export function shouldNoButtonMove(
  noCount: number,
  continueAfterPopup = false,
): boolean {
  if (noCount < 1) {
    return false;
  }
  if (noCount <= MAX_MOVING_NO_TAPS) {
    return true;
  }
  return continueAfterPopup;
}

export function shouldTriggerEleventhNoPopup(
  nextNoCount: number,
  alreadyShown: boolean,
): boolean {
  return nextNoCount === ELEVENTH_NO_POPUP_COUNT && !alreadyShown;
}

export interface ButtonRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface FloatingPos {
  x: number;
  y: number;
}

function rectsOverlap(a: ButtonRect, b: ButtonRect, padding = 12): boolean {
  return !(
    a.right + padding < b.left ||
    a.left - padding > b.right ||
    a.bottom + padding < b.top ||
    a.top - padding > b.bottom
  );
}

export function computeRandomNoPosition(params: {
  viewportWidth: number;
  viewportHeight: number;
  buttonWidth: number;
  buttonHeight: number;
  avoidRect?: ButtonRect | null;
  avoidRects?: readonly (ButtonRect | null | undefined)[];
  currentPos?: FloatingPos | null;
  rng?: () => number;
}): FloatingPos {
  const {
    viewportWidth,
    viewportHeight,
    buttonWidth,
    buttonHeight,
    avoidRect,
    avoidRects,
    currentPos,
    rng = Math.random,
  } = params;

  const obstacles: ButtonRect[] = [
    ...(avoidRect ? [avoidRect] : []),
    ...((avoidRects ?? []).filter(Boolean) as ButtonRect[]),
  ];

  const marginX = 16;
  const topSafe = 74;
  const bottomSafe = 24;

  const minX = marginX;
  const maxX = Math.max(minX, viewportWidth - buttonWidth - marginX);
  const minY = topSafe;
  const maxY = Math.max(minY, viewportHeight - buttonHeight - bottomSafe);

  let best: FloatingPos = {
    x: minX + rng() * (maxX - minX),
    y: minY + rng() * (maxY - minY),
  };
  let bestScore = Number.POSITIVE_INFINITY;

  const anchorX = currentPos
    ? currentPos.x
    : obstacles[0]
      ? obstacles[0].left + (obstacles[0].right - obstacles[0].left - buttonWidth) / 2
      : (minX + maxX) / 2;
  const anchorY = currentPos
    ? currentPos.y
    : obstacles[0]
      ? obstacles[0].bottom + 18
      : (minY + maxY) / 2;

  for (let attempt = 0; attempt < 64; attempt += 1) {
    const candidate: FloatingPos = {
      x: Math.round(minX + rng() * (maxX - minX)),
      y: Math.round(minY + rng() * (maxY - minY)),
    };

    const candidateRect: ButtonRect = {
      left: candidate.x,
      top: candidate.y,
      right: candidate.x + buttonWidth,
      bottom: candidate.y + buttonHeight,
    };

    const overlapsObstacle = obstacles.some((rect) =>
      rectsOverlap(candidateRect, rect, 14),
    );
    if (overlapsObstacle) {
      continue;
    }

    const distFromCurrent = currentPos
      ? Math.hypot(candidate.x - currentPos.x, candidate.y - currentPos.y)
      : 160;
    if (currentPos && distFromCurrent < 80) {
      continue;
    }

    // Prefer nearby open positions (softly penalize jumping too far away)
    const distFromAnchor = Math.hypot(candidate.x - anchorX, candidate.y - anchorY);
    const score = Math.abs(distFromAnchor - 160);
    if (score < bestScore) {
      bestScore = score;
      best = candidate;
    }
  }

  return best;
}

export function shouldShowMusicControl(
  stage: StoryStage,
  musicUnlocked: boolean,
): boolean {
  return musicUnlocked && stage !== 'loading';
}

export function getMusicToggleLabel(isPlaying: boolean): string {
  return isPlaying ? '🎵 Music On' : 'Music Off';
}

export function getMusicToggleAriaLabel(isPlaying: boolean): string {
  return isPlaying ? 'Pause background music' : 'Resume background music';
}

export const LOVE_LETTER_PARAGRAPHS: readonly string[] = [
  'Dear Mina, ❤️',
  'Out of all the people I could have met, you became someone truly special to me.',
  'Every smile, every photo, and every little moment made me realize how much I admire you.',
  "I know I can't choose your answer, and I'll always respect whatever you decide.",
  'But if your heart says yes...',
  'Will you be my Valentine? 🌹❤️',
];

export const FULL_LOVE_LETTER_TEXT = LOVE_LETTER_PARAGRAPHS.join('\n\n');

const STAGE_ORDER: readonly StoryStage[] = [
  'loading',
  'welcome',
  'gallery',
  'letter',
  'proposal',
];

export function shouldSkipLoading(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function getInitialStage(search: string): StoryStage {
  return shouldSkipLoading(search) ? 'welcome' : 'loading';
}

export function getNextStage(current: StoryStage): StoryStage {
  const index = STAGE_ORDER.indexOf(current);
  if (index === -1 || index >= STAGE_ORDER.length - 1) {
    return current;
  }
  return STAGE_ORDER[index + 1];
}

export function getPrevStage(current: StoryStage): StoryStage {
  const index = STAGE_ORDER.indexOf(current);
  if (index <= 1) {
    return 'welcome';
  }
  return STAGE_ORDER[index - 1];
}

export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((index % total) + total) % total;
}

export function getTypewriterVisibleParagraphs(
  paragraphs: readonly string[],
  revealedChars: number,
): string[] {
  const clamped = Math.max(0, Math.floor(revealedChars));
  let remaining = clamped;
  const result: string[] = [];

  for (const paragraph of paragraphs) {
    if (remaining <= 0) {
      break;
    }
    const chars = Array.from(paragraph);
    if (remaining >= chars.length) {
      result.push(paragraph);
      remaining -= chars.length;
    } else {
      result.push(chars.slice(0, remaining).join(''));
      remaining = 0;
    }
  }

  return result;
}

export function getTotalParagraphChars(paragraphs: readonly string[]): number {
  return paragraphs.reduce((sum, p) => sum + Array.from(p).length, 0);
}

export function getStageProgressIndex(stage: StoryStage): number {
  switch (stage) {
    case 'welcome':
      return 0;
    case 'gallery':
      return 1;
    case 'letter':
      return 2;
    case 'proposal':
      return 3;
    default:
      return -1;
  }
}

export function createResetState(): {
  stage: StoryStage;
  slideIndex: number;
  celebrationOpen: boolean;
  noCount: number;
} {
  return {
    stage: 'welcome',
    slideIndex: 0,
    celebrationOpen: false,
    noCount: 0,
  };
}
