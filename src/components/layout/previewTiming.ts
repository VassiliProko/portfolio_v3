import { cubicBezier, spring } from 'motion/react';

/**
 * Hover-preview timing, in seconds from the moment the pointer enters a card.
 * Tune on /homepage-dev, then bake the values back in here.
 */
export type Ease = [number, number, number, number];
export type FadeClip = { at: number; duration: number; ease: Ease };
export type PopClip = { at: number; duration: number; bounce: number };

export type GeneralLearningTiming = {
  /** Screens cut in at `at`; they have no transition of their own. */
  iconScreen: FadeClip;
  icons: PopClip[];
  onboardingScreen: FadeClip;
  phoneEnter: FadeClip;
  /** The phone drops away while its chat card lifts off. */
  phoneExit: FadeClip;
  masterclassScreen: FadeClip;
  /** The chat card grows into the Masterclass video card. */
  cardMorph: FadeClip;
  titleEnter: FadeClip;
  lessonsEnter: FadeClip;
  cursorMove: FadeClip;
  comment: PopClip;
  giftScreen: FadeClip;
  sweep: FadeClip;
  jetpacksScreen: FadeClip;
  /** Cuts back to the cover. */
  outro: FadeClip;
  /** Extra time resting on the cover before the loop starts again. */
  coverRest: { at: number; duration: number };
};

/** Strong ease-out: objects arriving. */
const ENTER: Ease = [0.22, 1, 0.36, 1];
/** Strong ease-in-out: things already on screen moving. */
const MOVE: Ease = [0.77, 0, 0.175, 1];

const cut = (at: number): FadeClip => ({ at, duration: 0.05, ease: ENTER });

export const GENERAL_LEARNING_TIMING: GeneralLearningTiming = {
  iconScreen: cut(0.25),
  icons: [0, 1, 2, 3].map((index) => ({ at: 0.45 + index * 0.07, duration: 0.5, bounce: 0.35 })),
  onboardingScreen: cut(1.6),
  phoneEnter: { at: 1.6, duration: 0.55, ease: ENTER },
  phoneExit: { at: 2.6, duration: 0.55, ease: MOVE },
  masterclassScreen: cut(2.6),
  cardMorph: { at: 2.6, duration: 0.6, ease: MOVE },
  titleEnter: { at: 2.95, duration: 0.45, ease: ENTER },
  lessonsEnter: { at: 3.1, duration: 0.5, ease: ENTER },
  cursorMove: { at: 3.35, duration: 0.6, ease: ENTER },
  comment: { at: 3.9, duration: 0.3, bounce: 0.35 },
  giftScreen: cut(5.4),
  // Starts on the cut with an ease-out, so it is moving from the first frame; the rest comes after.
  sweep: { at: 5.4, duration: 0.75, ease: ENTER },
  jetpacksScreen: cut(6.95),
  outro: cut(8.6),
  coverRest: { at: 8.65, duration: 1.1 },
};

/** Eased 0 → 1 progress through a clip. */
export const fadeAt = (time: number, { at, duration, ease }: FadeClip) =>
  cubicBezier(...ease)(Math.min(1, Math.max(0, (time - at) / duration)));

/** Spring position at `time`; the clip length is roughly how long it takes to settle. */
export const popAt = (time: number, { at, duration, bounce }: PopClip) => {
  if (time <= at) return 0;
  if (time >= at + duration) return 1;
  return spring({ keyframes: [0, 1], visualDuration: duration / 2, bounce }).next((time - at) * 1000).value;
};

export const timingEnd = (timing: GeneralLearningTiming) =>
  Math.max(...Object.values(timing).flat().map((clip) => clip.at + clip.duration));
