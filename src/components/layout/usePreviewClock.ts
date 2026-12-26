'use client';

import React from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';

const EXIT_MS = 300;

/**
 * The clock every card preview runs on: it loops over `duration` seconds for as long as
 * the card is `active`. With reduced motion it holds still at `restAt` instead.
 */
export function usePreviewClock(active: boolean, duration: number, restAt: number) {
  const prefersReducedMotion = useReducedMotion();
  const time = useMotionValue(0);

  React.useEffect(() => {
    if (!active) {
      // Rewind once the preview has faded out.
      const reset = window.setTimeout(() => time.set(0), EXIT_MS);
      return () => window.clearTimeout(reset);
    }
    if (prefersReducedMotion) {
      time.set(restAt);
      return;
    }
    time.set(0);
    const playback = animate(time, duration, { duration, ease: 'linear', repeat: Infinity });
    return () => playback.stop();
  }, [active, duration, restAt, prefersReducedMotion, time]);

  return time;
}
