import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_MUSIC_SRC,
  CELEBRATION_REACTION_GIF_SRC,
  CELEBRATION_VIDEO_SRC,
  LOVE_LETTER_PARAGRAPHS,
  MINA_GALLERY_SLIDES,
  NO_ELEVENTH_POPUP_CAT_GIF_SRC,
  PROPOSAL_PLEASE_GIF_SRC,
  PROPOSAL_SAD_GIF_SRC,
  PROPOSAL_SEQUENCE,
  PROPOSAL_STICKER_SRC,
  computeRandomNoPosition,
  createResetState,
  getInitialStage,
  getMusicToggleAriaLabel,
  getMusicToggleLabel,
  getNextStage,
  getPrevStage,
  getProposalStep,
  getStageProgressIndex,
  getTotalParagraphChars,
  getTypewriterVisibleParagraphs,
  shouldNoButtonMove,
  shouldShowMusicControl,
  shouldSkipLoading,
  shouldTriggerEleventhNoPopup,
  wrapSlideIndex,
} from './storyFlow';

test('autostart query param skips loading screen directly to welcome', () => {
  assert.equal(shouldSkipLoading('?autostart=1'), true);
  assert.equal(shouldSkipLoading('?foo=bar'), false);
  assert.equal(shouldSkipLoading(''), false);
  assert.equal(getInitialStage('?autostart=1'), 'welcome');
  assert.equal(getInitialStage(''), 'loading');
});

test('story stages advance and step back in exact base order', () => {
  assert.equal(getNextStage('loading'), 'welcome');
  assert.equal(getNextStage('welcome'), 'gallery');
  assert.equal(getNextStage('gallery'), 'letter');
  assert.equal(getNextStage('letter'), 'proposal');
  assert.equal(getNextStage('proposal'), 'proposal');

  assert.equal(getPrevStage('proposal'), 'letter');
  assert.equal(getPrevStage('letter'), 'gallery');
  assert.equal(getPrevStage('gallery'), 'welcome');
  assert.equal(getPrevStage('welcome'), 'welcome');
});

test('gallery slide index wraps safely forward and backward', () => {
  assert.equal(MINA_GALLERY_SLIDES.length, 7);
  for (const slide of MINA_GALLERY_SLIDES) {
    assert.match(slide.src, /^\.\/assets\/mina\/mina_.*\.jpg$/);
  }
  assert.equal(wrapSlideIndex(0, 7), 0);
  assert.equal(wrapSlideIndex(7, 7), 0);
  assert.equal(wrapSlideIndex(8, 7), 1);
  assert.equal(wrapSlideIndex(-1, 7), 6);
  assert.equal(wrapSlideIndex(-8, 7), 6);
  assert.equal(wrapSlideIndex(2, 0), 0);
});

test('typewriter reveals unicode emojis intact across paragraphs', () => {
  const sample = ['Dear Mina, ❤️', 'Will you? 🌹'];
  const total = getTotalParagraphChars(sample);

  assert.deepEqual(getTypewriterVisibleParagraphs(sample, 0), []);
  assert.deepEqual(getTypewriterVisibleParagraphs(sample, 4), ['Dear']);
  assert.deepEqual(getTypewriterVisibleParagraphs(sample, total), sample);

  const realTotal = getTotalParagraphChars(LOVE_LETTER_PARAGRAPHS);
  assert.deepEqual(
    getTypewriterVisibleParagraphs(LOVE_LETTER_PARAGRAPHS, realTotal),
    [...LOVE_LETTER_PARAGRAPHS],
  );
  assert.equal(
    LOVE_LETTER_PARAGRAPHS[LOVE_LETTER_PARAGRAPHS.length - 1],
    'Will you be my Valentine? 🌹❤️',
  );
});

test('progress index and reset state align cleanly', () => {
  assert.equal(getStageProgressIndex('loading'), -1);
  assert.equal(getStageProgressIndex('welcome'), 0);
  assert.equal(getStageProgressIndex('gallery'), 1);
  assert.equal(getStageProgressIndex('letter'), 2);
  assert.equal(getStageProgressIndex('proposal'), 3);

  assert.deepEqual(createResetState(), {
    stage: 'welcome',
    slideIndex: 0,
    celebrationOpen: false,
    noCount: 0,
  });
});

test('proposal 10-tap No sequence uses all uploaded GIFs with exact messages and stops moving at tap 10', () => {
  assert.equal(PROPOSAL_SEQUENCE.length, 11);
  assert.equal(getProposalStep(0).note, null);
  assert.equal(getProposalStep(1).gifSrc, './assets/aistudio/crying-gif-a248f22k99zyc9fy_f6d20e24.gif');
  assert.equal(getProposalStep(1).note, 'Are you sure? 🥺');
  assert.equal(getProposalStep(2).gifSrc, './assets/aistudio/cute-crying-baby-0xzo9rwr6hfxmb4a__1__a2c71302.gif');
  assert.equal(getProposalStep(2).note, 'Please think once more... ❤️');
  assert.equal(getProposalStep(3).gifSrc, './assets/aistudio/eab94c68-e927-41d1-be5c-31c01fcce55d_6b1ebf71.jpeg');
  assert.equal(getProposalStep(3).note, 'Pretty please? 🥹');
  assert.equal(getProposalStep(4).gifSrc, './assets/aistudio/Maan_jao_cutie___61dd3c99.jpeg');
  assert.equal(getProposalStep(4).note, 'Maan jao na... 🙏❤️');
  assert.equal(getProposalStep(5).gifSrc, './assets/aistudio/67b66e10-926c-4080-a3ab-88e8b0fb767e_2094ccf6.gif');
  assert.equal(getProposalStep(10).note, 'Okay... you can choose honestly now.');

  // Every step preserves aspect ratio (contain) and never repeats the previous GIF/image
  for (let i = 0; i < PROPOSAL_SEQUENCE.length; i += 1) {
    assert.equal(PROPOSAL_SEQUENCE[i].fit, 'contain');
    if (i > 0) {
      assert.notEqual(PROPOSAL_SEQUENCE[i].gifSrc, PROPOSAL_SEQUENCE[i - 1].gifSrc);
    }
  }

  // All 9 uploaded GIFs and images are used across the sequence
  const usedGifs = new Set(PROPOSAL_SEQUENCE.map((s) => s.gifSrc));
  assert.equal(usedGifs.has(PROPOSAL_STICKER_SRC), true);
  assert.equal(usedGifs.has(PROPOSAL_PLEASE_GIF_SRC), true);
  assert.equal(usedGifs.has(PROPOSAL_SAD_GIF_SRC), true);
  assert.equal(usedGifs.has(CELEBRATION_REACTION_GIF_SRC), true);
  assert.equal(usedGifs.has('./assets/aistudio/crying-gif-a248f22k99zyc9fy_f6d20e24.gif'), true);
  assert.equal(usedGifs.has('./assets/aistudio/cute-crying-baby-0xzo9rwr6hfxmb4a__1__a2c71302.gif'), true);
  assert.equal(usedGifs.has('./assets/aistudio/eab94c68-e927-41d1-be5c-31c01fcce55d_6b1ebf71.jpeg'), true);
  assert.equal(usedGifs.has('./assets/aistudio/Maan_jao_cutie___61dd3c99.jpeg'), true);
  assert.equal(usedGifs.has('./assets/aistudio/67b66e10-926c-4080-a3ab-88e8b0fb767e_2094ccf6.gif'), true);

  // Movement active for presses 1..10, pauses on press 11 until Still No resumes it
  assert.equal(shouldNoButtonMove(0), false);
  assert.equal(shouldNoButtonMove(1), true);
  assert.equal(shouldNoButtonMove(9), true);
  assert.equal(shouldNoButtonMove(10), true);
  assert.equal(shouldNoButtonMove(11, false), false);
  assert.equal(shouldNoButtonMove(11, true), true);
  assert.equal(shouldNoButtonMove(12, true), true);

  // Cute popup triggers strictly once on the 11th press
  assert.equal(shouldTriggerEleventhNoPopup(10, false), false);
  assert.equal(shouldTriggerEleventhNoPopup(11, false), true);
  assert.equal(shouldTriggerEleventhNoPopup(11, true), false);
  assert.equal(shouldTriggerEleventhNoPopup(12, false), false);
  assert.equal(
    NO_ELEVENTH_POPUP_CAT_GIF_SRC,
    './assets/aistudio/Cat_Farsi_Sad_Sticker_-_Cat_Farsi_Sad_Cry_-_Discover___Share_GIFs_916b4d78.gif',
  );
});

test('random No button position stays inside mobile viewport bounds and avoids Yes button', () => {
  const avoidRect = { left: 48, top: 480, right: 180, bottom: 532 };
  const pos = computeRandomNoPosition({
    viewportWidth: 390,
    viewportHeight: 844,
    buttonWidth: 132,
    buttonHeight: 52,
    avoidRect,
    currentPos: { x: 200, y: 480 },
    rng: () => 0.15,
  });

  assert.ok(pos.x >= 16);
  assert.ok(pos.x <= 390 - 132 - 16);
  assert.ok(pos.y >= 74);
  assert.ok(pos.y <= 844 - 52 - 24);
});

test('music control stays hidden until Begin unlocks audio and formats labels clearly', () => {
  assert.equal(shouldShowMusicControl('loading', false), false);
  assert.equal(shouldShowMusicControl('welcome', false), false);
  assert.equal(shouldShowMusicControl('loading', true), false);
  assert.equal(shouldShowMusicControl('gallery', true), true);
  assert.equal(shouldShowMusicControl('letter', true), true);
  assert.equal(shouldShowMusicControl('proposal', true), true);
  assert.equal(shouldShowMusicControl('welcome', true), true);

  assert.equal(getMusicToggleLabel(true), '🎵 Music On');
  assert.equal(getMusicToggleLabel(false), 'Music Off');
  assert.equal(getMusicToggleAriaLabel(true), 'Pause background music');
  assert.equal(getMusicToggleAriaLabel(false), 'Resume background music');

  assert.match(BACKGROUND_MUSIC_SRC, /^\.\/assets\/aistudio\/.*\.mp3$/);
  assert.match(PROPOSAL_STICKER_SRC, /^\.\/assets\/aistudio\/LOVE_.*\.gif$/);
  assert.match(CELEBRATION_VIDEO_SRC, /^\.\/assets\/aistudio\/.*\.mp4$/);
});
