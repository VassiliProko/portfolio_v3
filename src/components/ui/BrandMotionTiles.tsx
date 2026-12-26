'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Alignment } from '@rive-app/react-canvas';
import { TILE_CLASS } from '@/src/components/ui/DojoShowcase';
import { PauseButton } from '@/src/components/ui/PauseButton';
import { ShowcaseRivePreview } from '@/src/components/ui/ShowcaseRivePreview';
import { cn } from '@/src/utils/cn';

const BRANDS = '/images/optimized/generallearning/brands';

/** The Rive files open on an empty frame, so reduced motion gets the brand's mascot instead. */
function StillMascot({ brand, label }: { brand: 'oneprep'; label: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size */}
      <img src={`${BRANDS}/${brand}.svg`} alt={label} width={160} height={160} className="h-1/2 w-auto" />
    </div>
  );
}

const GIFT_CARDS = [1, 2, 3].map((n) => `/images/optimized/home/mathsgenie-giftcard-${n}.webp`);
const GIFT_CARD_ADVANCE_MS = 4200;
/** Slow when it plays by itself, quick when it answers a click. */
const GIFT_CARD_SWEEP = { duration: 1.2, ease: [0.45, 0, 0.25, 1] as [number, number, number, number] };
const GIFT_CARD_CLICK_SWEEP = { duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

/** Gift cards sweep past one at a time. Click a neighbour to bring it in, or the middle card for the next one. */
export function MathsGenieGiftCardTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const [paused, setPaused] = React.useState(false);
  /** Holds the row while a card has keyboard focus, so the focused card isn't swept away. */
  const [focused, setFocused] = React.useState(false);
  /** Counts up or down without wrapping, so the row always travels the way it was asked to. */
  const [{ step, clicked }, setMove] = React.useState({ step: 0, clicked: false });

  // Starts over on every step, so a clicked card gets its full time.
  React.useEffect(() => {
    if (!inView || still || paused || focused) return;
    const timer = window.setTimeout(() => setMove((move) => ({ step: move.step + 1, clicked: false })), GIFT_CARD_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [inView, still, paused, focused, step]);

  return (
    <div ref={ref} role="group" aria-label="Three MathsGenie Pro gift card designs" className={cn(TILE_CLASS, 'group bg-surface-1')}>
      {/* Two either side: one visible neighbour, and one waiting off frame to sweep in. */}
      {[-2, -1, 0, 1, 2].map((offset) => {
        const slot = step + offset;
        const card = ((slot % GIFT_CARDS.length) + GIFT_CARDS.length) % GIFT_CARDS.length;
        const front = offset === 0;
        const hidden = Math.abs(offset) > 1;
        return (
          <motion.button
            key={slot}
            type="button"
            aria-label={front ? `Gift card ${card + 1} of ${GIFT_CARDS.length}, show the next one` : `Show gift card ${card + 1}`}
            aria-hidden={hidden}
            tabIndex={hidden ? -1 : 0}
            onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
            onClick={() => setMove({ step: front ? slot + 1 : slot, clicked: true })}
            className="absolute left-1/2 top-1/2 aspect-[8/5] w-[72%] cursor-pointer overflow-hidden rounded-[12px] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline"
            initial={false}
            animate={{ x: `${-50 + offset * 98}%`, y: '-50%', scale: front ? 1 : 0.88, opacity: front ? 1 : 0.5 }}
            whileHover={front ? undefined : { opacity: 0.8, transition: { duration: 0.2 } }}
            transition={still ? { duration: 0 } : clicked ? GIFT_CARD_CLICK_SWEEP : GIFT_CARD_SWEEP}
          >
            <Image src={GIFT_CARDS[card]} alt="" fill sizes="(max-width: 640px) 72vw, 390px" className="object-cover" />
          </motion.button>
        );
      })}
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label="gift cards" />
    </div>
  );
}

/** What a student sees when their OnePrep Pro trial unlocks. */
export function OnePrepTrialTile() {
  const still = Boolean(useReducedMotion());
  const [paused, setPaused] = React.useState(false);
  const label = 'OnePrep Pro trial unlock animation';
  const background = '/other/oneprep_trial_background.png';

  return (
    <div className={cn(TILE_CLASS, 'group')}>
      {still ? (
        <>
          <Image src={background} alt="" fill sizes="(max-width: 640px) 100vw, 540px" className="object-cover" />
          <StillMascot brand="oneprep" label={label} />
        </>
      ) : (
        <ShowcaseRivePreview riveSrc="/other/pro_trial_unlock.riv" backgroundSrc={background} ariaLabel={label} paused={paused} />
      )}
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label="trial animation" />
    </div>
  );
}

/** How long it sits still between plays. */
const PREPPY_REST_MS = 2000;

/**
 * OnePrep's mascot sending some love, as a sign-off at the end of the case study. It plays once, rests, then goes
 * again. This copy of the .riv differs from the original: its timeline runs at 0.75 speed, and the last small heart
 * fades out by the final frame (114), so none hangs in the air during the rest. Redo both if it is re-exported.
 */
export function PreppyLoveTile() {
  const still = Boolean(useReducedMotion());
  const [paused, setPaused] = React.useState(false);
  const label = 'Preppy, the OnePrep mascot, sending hearts';

  return (
    <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[5/2]">
      {still ? (
        <StillMascot brand="oneprep" label={label} />
      ) : (
        <div role="img" aria-label={label} className="absolute inset-[12%]">
          <ShowcaseRivePreview
            riveSrc="/rive/preppy-love.riv"
            restMs={PREPPY_REST_MS}
            ariaLabel={label}
            riveAlignment={Alignment.Center}
            paused={paused}
          />
        </div>
      )}
      <PauseButton paused={paused} onToggle={() => setPaused((value) => !value)} label="Preppy animation" />
    </div>
  );
}
