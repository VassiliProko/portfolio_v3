'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'motion/react';

export type Poster = { src: string; alt: string };

const ADVANCE_MS = 2400;
/** The same sweep as the gift cards in the General Learning preview. */
const SWEEP = { duration: 0.85, ease: [0.45, 0, 0.25, 1] as [number, number, number, number] };
/** Centre-to-centre distance in card widths, side card scale, and how far side cards fade into the veil. */
const SLOT_SPACING_PCT = 98;
const SIDE_SCALE = 0.88;
const SIDE_VEIL = 0.5;
const ROUNDING = 'rounded-[16px] md:rounded-[24px]';

/**
 * Posters in a row that sweeps one card at a time, looping: the centred one full, its neighbours smaller and
 * veiled. Advances on its own while on screen, and holds still on hover, keyboard focus or for reduced motion.
 */
export const PosterCarousel: React.FC<{ posters: Poster[] }> = ({ posters }) => {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  /** Counts up without wrapping, so the row always travels the way it was asked to. */
  const [step, setStep] = React.useState(0);
  const [held, setHeld] = React.useState(false);
  const running = inView && !held && !prefersReducedMotion;
  const count = posters.length;
  const wrap = (slot: number) => ((slot % count) + count) % count;

  React.useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Graphics made for MCSS"
      className="flex w-full flex-col items-center gap-3 rounded-[8px] bg-surface-1 py-4 md:py-6"
      onPointerEnter={(event) => event.pointerType !== 'touch' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[16/10]">
        {/* Two either side of centre: one visible neighbour, and one waiting off frame to sweep in. */}
        {[-2, -1, 0, 1, 2].map((offset) => {
          const slot = step + offset;
          const poster = posters[wrap(slot)];
          const front = offset === 0;
          const hidden = Math.abs(offset) > 1;
          return (
            <motion.button
              key={slot}
              type="button"
              aria-label={front ? poster.alt : `Show: ${poster.alt}`}
              aria-current={front}
              aria-hidden={hidden}
              tabIndex={hidden ? -1 : 0}
              onClick={() => setStep(slot)}
              className={`absolute left-1/2 top-[4%] aspect-[4/5] h-[92%] overflow-hidden ${ROUNDING} focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline`}
              initial={false}
              animate={{ x: `${-50 + offset * SLOT_SPACING_PCT}%`, scale: front ? 1 : SIDE_SCALE }}
              transition={prefersReducedMotion ? { duration: 0 } : SWEEP}
            >
              <Image src={poster.src} alt="" fill className="object-cover" sizes="(max-width: 768px) 55vw, 480px" />
              <motion.span
                aria-hidden
                className="absolute inset-0"
                style={{ backgroundColor: 'var(--color-giftcard-veil)' }}
                initial={false}
                animate={{ opacity: front ? 0 : SIDE_VEIL }}
                transition={prefersReducedMotion ? { duration: 0 } : SWEEP}
              />
            </motion.button>
          );
        })}
      </div>
      <div className="flex gap-2" aria-hidden>
        {posters.map((poster, index) => (
          <span
            key={poster.src}
            className={`h-1.5 rounded-full bg-text transition-all duration-300 motion-reduce:transition-none ${
              index === wrap(step) ? 'w-5 opacity-80' : 'w-1.5 opacity-25'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
