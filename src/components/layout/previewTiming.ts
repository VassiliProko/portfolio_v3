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
  /** Rolls the Jetpacks wordmark into General Learning and lifts onto the cover. */
  outro: FadeClip;
  /** Extra time resting on the cover before the loop starts again. */
  coverRest: { at: number; duration: number };
};

/** Strong ease-out: objects arriving. */
const ENTER: Ease = [0.22, 1, 0.36, 1];
/** Strong ease-in-out: things already on screen moving. */
const MOVE: Ease = [0.77, 0, 0.175, 1];

/** Soft at both ends, without the near-standstill start of MOVE. */
const GLIDE: Ease = [0.45, 0, 0.25, 1];

/** Winds up, then commits: for the camera diving into something. */
const DIVE: Ease = [0.6, 0, 0.3, 1];

/** The outro eases each of its parts itself. */
const LINEAR: Ease = [0, 0, 1, 1];

const cut = (at: number): FadeClip => ({ at, duration: 0.05, ease: ENTER });

export const GENERAL_LEARNING_TIMING: GeneralLearningTiming = {
  // A beat on the cover after hovering, then straight into the icons.
  iconScreen: cut(0.5),
  icons: [0, 1, 2, 3].map((index) => ({ at: 0.7 + index * 0.07, duration: 0.5, bounce: 0.35 })),
  // The blue icon opens up into the OnePrep screen.
  onboardingScreen: { at: 1.85, duration: 0.55, ease: GLIDE },
  phoneEnter: { at: 2.1, duration: 0.55, ease: ENTER },
  phoneExit: { at: 3.1, duration: 0.55, ease: MOVE },
  masterclassScreen: cut(3.1),
  cardMorph: { at: 3.1, duration: 0.6, ease: MOVE },
  titleEnter: { at: 3.45, duration: 0.45, ease: ENTER },
  lessonsEnter: { at: 3.6, duration: 0.5, ease: ENTER },
  cursorMove: { at: 3.85, duration: 0.6, ease: ENTER },
  comment: { at: 4.4, duration: 0.3, bounce: 0.35 },
  // The video card morphs into the first gift card; the sweep picks up as it lands, easing in gently.
  giftScreen: { at: 5.9, duration: 0.55, ease: MOVE },
  sweep: { at: 6.3, duration: 0.95, ease: GLIDE },
  // Zooms into the genie's eye; Jetpacks appears out of the dark.
  jetpacksScreen: { at: 7.55, duration: 0.95, ease: DIVE },
  outro: { at: 9.6, duration: 1.5, ease: LINEAR },
  coverRest: { at: 11.1, duration: 0.8 },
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
