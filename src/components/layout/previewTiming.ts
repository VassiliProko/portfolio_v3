import { cubicBezier, spring } from 'motion/react';

/**
 * Hover-preview timing, in seconds from the moment the pointer enters a card.
 * Tune on /homepage-dev, then bake the values back in here.
 */
export type Ease = [number, number, number, number];
export type FadeClip = { at: number; duration: number; ease: Ease };
export type PopClip = { at: number; duration: number; bounce: number };

export type GeneralLearningTiming = {
  /** Screens cut in at `at`. */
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
  comment: FadeClip;
  giftScreen: FadeClip;
  sweep: FadeClip;
  /** The genie card grows to fill the frame. */
  giftZoom: FadeClip;
  /** Its picture dissolves into the icon background. */
  iconScreen: FadeClip;
  icons: PopClip[];
  /** Cuts in over the icons. */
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

/** The outro eases each of its parts itself. */
const LINEAR: Ease = [0, 0, 1, 1];

const cut = (at: number): FadeClip => ({ at, duration: 0.05, ease: ENTER });

export const GENERAL_LEARNING_TIMING: GeneralLearningTiming = {
  // A beat on the cover after hovering, then straight into OnePrep.
  onboardingScreen: cut(0.5),
  phoneEnter: { at: 0.5, duration: 0.5, ease: ENTER },
  phoneExit: { at: 1.35, duration: 0.5, ease: MOVE },
  masterclassScreen: cut(1.35),
  cardMorph: { at: 1.35, duration: 0.55, ease: MOVE },
  titleEnter: { at: 1.65, duration: 0.4, ease: ENTER },
  lessonsEnter: { at: 1.78, duration: 0.45, ease: ENTER },
  cursorMove: { at: 1.9, duration: 0.85, ease: ENTER },
  // Types while the cursor is still on its way.
  comment: { at: 2, duration: 0.55, ease: LINEAR },
  // The video card morphs into the first gift card; the sweep picks up as it lands, easing in gently.
  giftScreen: { at: 3.15, duration: 0.5, ease: MOVE },
  sweep: { at: 3.5, duration: 0.85, ease: GLIDE },
  giftZoom: { at: 4.55, duration: 0.55, ease: MOVE },
  iconScreen: { at: 4.55, duration: 0.4, ease: MOVE },
  icons: [0, 1, 2, 3].map((index) => ({ at: 4.85 + index * 0.06, duration: 0.45, bounce: 0.35 })),
  jetpacksScreen: cut(5.95),
  outro: { at: 7.3, duration: 1.3, ease: LINEAR },
  coverRest: { at: 8.6, duration: 0.7 },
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
