'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Alignment, Fit, Layout, useRive } from '@rive-app/react-canvas';
import { cn } from '@/src/utils/cn';

const RIVE_SRC = '/images/optimized/jetpacks/rive/jetpacks-waving.riv';

/** What the chick says, one line per click, then back to the start. */
const LINES = [
  'yoo',
  'ow',
  'that was my face',
  'i flew here btw',
  'do u have seeds',
  'bawk bawk',
  'i lowkey need a job',
  'poke me again. i dare u',
  'ok i did not think u would',
  'calling my lawyer',
];

/** About as many letters as fit across the bubble. */
const MAX_LINE_LENGTH = 15;

/** Breaks a line into rows of about the same length. A browser's own wrapping would leave the bubble at its full
 *  width, with empty space beside the text. */
function balance(text: string): string {
  if (text.length <= MAX_LINE_LENGTH) return text;
  const words = text.split(' ');
  let best = { rows: [text], longest: Infinity };
  const split = (from: number, rows: string[], left: number) => {
    if (left === 1) {
      const all = [...rows, words.slice(from).join(' ')];
      const longest = Math.max(...all.map((row) => row.length));
      if (longest < best.longest) best = { rows: all, longest };
      return;
    }
    for (let to = from + 1; to <= words.length - left + 1; to += 1) {
      split(to, [...rows, words.slice(from, to).join(' ')], left - 1);
    }
  };
  for (let count = 2; count <= words.length && best.longest > MAX_LINE_LENGTH; count += 1) split(0, [], count);
  return best.rows.join('\n');
}

type JetpacksWavingAnimationProps = {
  /** Subtitle paragraph under the animation. */
  caption?: React.ReactNode;
};

/** A speech bubble with its tail at the bottom right. Longer lines wrap and grow up and to the left.
 *  Everything is sized by the chick's width, so the two scale together. It sits high enough to clear the chick's crest when it leans over to wave. */
function SpeechBubble({ text, still }: { text: string; still: boolean }) {
  return (
    <motion.div
      className="pointer-events-none absolute bottom-[95%] right-[45%] w-max origin-bottom-right whitespace-pre rounded-[1.2em] bg-white px-[1em] py-[0.55em] text-center font-sans text-[length:max(14px,9cqw)] font-bold leading-tight text-[#18181b]"
      initial={{ opacity: 0, scale: still ? 1 : 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {balance(text)}
      {/* Leans to the right, down to a tip that the round line joins soften. */}
      <svg aria-hidden viewBox="0 0 24 20" className="absolute right-[0.85em] top-[calc(100%-0.4em)] h-[1em] w-[1.2em]">
        <path d="M3 3H20.5L19.5 16.5Z" className="fill-white stroke-white" strokeWidth="5" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

type JetpacksWavingTileProps = {
  /** Changes the panel's shape. */
  className?: string;
  /** Gives the chick a speech bubble, with a new line on every click. */
  talks?: boolean;
};

/** The waving chick on its panel. */
export function JetpacksWavingTile({ className, talks = false }: JetpacksWavingTileProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [line, setLine] = useState(0);
  const { RiveComponent, rive } = useRive({
    src: RIVE_SRC,
    autoplay: false,
    layout: new Layout({
      fit: Fit.Contain,
      alignment: Alignment.Center,
    }),
  });

  useEffect(() => {
    if (!rive || prefersReducedMotion) return;

    const stateMachine = rive.stateMachineNames[0];
    if (stateMachine) {
      rive.play(stateMachine);
      return;
    }

    const animation = rive.animationNames[0];
    if (animation) {
      rive.play(animation);
    }
  }, [rive, prefersReducedMotion]);

  const chick = <RiveComponent className="h-full w-full" />;

  return (
    <div
      ref={ref}
      role={talks ? 'group' : 'img'}
      className={cn(
        'flex w-full items-center justify-center overflow-hidden rounded-[8px] bg-surface-1 px-md py-xl dark:bg-jetpacks-media md:py-2xl',
        className,
      )}
      aria-label="Jetpacks waving animation"
    >
      <div
        className={cn(
          'relative aspect-square w-full max-w-[185px] sm:max-w-[218px] md:max-w-[252px]',
          // Leaves room for the bubble above.
          talks && '[container-type:inline-size] top-[5%] max-w-[52%] sm:max-w-[62%]',
        )}
      >
        {talks ? (
          <>
            <motion.button
              type="button"
              aria-label="Poke the chicken"
              onClick={() => setLine((current) => (current + 1) % LINES.length)}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              className="block size-full cursor-pointer rounded-[8px] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline"
            >
              {chick}
            </motion.button>
            {/* Keyed, so each line pops in as a new bubble. */}
            <div aria-live="polite">{seen && <SpeechBubble key={line} text={LINES[line]} still={prefersReducedMotion} />}</div>
          </>
        ) : (
          chick
        )}
      </div>
    </div>
  );
}

export function JetpacksWavingAnimation({ caption }: JetpacksWavingAnimationProps) {
  return (
    <figure className={cn('m-0 flex w-full flex-col', caption ? 'gap-2xs' : 'gap-0')}>
      <JetpacksWavingTile />
      {caption ? (
        <figcaption className="flex w-full flex-col gap-2xs">
          <div className="type-paragraph m-0 text-text [&_p]:m-0">{caption}</div>
        </figcaption>
      ) : null}
    </figure>
  );
}
