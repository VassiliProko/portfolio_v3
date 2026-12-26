'use client';

import React from 'react';
import { useAnimationFrame, useInView, useMotionValue, useReducedMotion } from 'motion/react';
import { GeneralLearningStage } from '@/src/components/layout/GeneralLearningPreview';
import { GENERAL_LEARNING_TIMING, type GeneralLearningTiming } from '@/src/components/layout/previewTiming';
import { PauseButton } from '@/src/components/ui/PauseButton';
import { LargeStageContext } from '@/src/components/layout/stageSize';

/** Jetpacks gets a longer moment than on the home page, since the reel ends on it. */
const END = 8.2;
/** Skips the beat the home page card spends on its cover. */
const START = GENERAL_LEARNING_TIMING.onboardingScreen.at;
/** The way back to the cover never plays: the reel loops just before it. */
const TIMING: GeneralLearningTiming = {
  ...GENERAL_LEARNING_TIMING,
  outro: { ...GENERAL_LEARNING_TIMING.outro, at: END },
};
/** A little slower than on hover, as there is more to look at. */
const SPEED = 0.8;
/** Longest jump between two frames, so coming back to the tab doesn't skip ahead. */
const MAX_STEP_MS = 250;
/** Reduced motion rests on the finished Masterclass screen. */
const REST_AT = 2.95;

/** The home page's General Learning preview as a large reel. Plays while on screen. */
export function GeneralLearningReel({ title }: { title: string }) {
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = React.useState(false);
  const time = useMotionValue(START);
  const playing = inView && !paused && !prefersReducedMotion;

  // Keeps its own clock: Motion's frame delta is capped, which would slow the reel down at low frame rates.
  const lastFrame = React.useRef<number | null>(null);
  useAnimationFrame(() => {
    const now = performance.now();
    const elapsed = Math.min(MAX_STEP_MS, now - (lastFrame.current ?? now));
    lastFrame.current = now;
    if (!playing) return;
    const next = time.get() + (elapsed / 1000) * SPEED;
    time.set(next >= END ? START : next);
  });

  React.useEffect(() => {
    if (prefersReducedMotion) time.set(REST_AT);
  }, [prefersReducedMotion, time]);

  return (
    <section ref={ref} aria-label={title} className="pb-xl md:pb-2xl">
      <div className="group relative aspect-video w-full overflow-hidden rounded-[8px] bg-surface-1">
        <div
          role="img"
          aria-label="OnePrep onboarding and Masterclass screens, MathsGenie gift cards, RevisionDojo icons and the Jetpacks mascot, one after another"
          className="pointer-events-none absolute inset-0 select-none"
        >
          <LargeStageContext.Provider value>
            <GeneralLearningStage time={time} timing={TIMING} playing={playing} />
          </LargeStageContext.Provider>
        </div>
        <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label="showcase" />
      </div>
    </section>
  );
}
