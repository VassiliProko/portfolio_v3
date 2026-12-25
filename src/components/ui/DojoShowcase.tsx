'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { Alignment } from '@rive-app/react-canvas';
import { ShowcaseRivePreview } from '@/src/components/ui/ShowcaseRivePreview';
import { cn } from '@/src/utils/cn';

const DOJO = '/images/optimized/dojo-icons';
const TILE_CLASS = 'relative aspect-[4/3] w-full overflow-hidden rounded-[8px]';
const POP = { type: 'spring', stiffness: 420, damping: 18 } as const;

/** Counts up on a timer while the element is on screen. Stays at 0 for reduced motion. */
function useTicker(ref: React.RefObject<HTMLElement | null>, intervalMs: number) {
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!inView || still) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setTick((value) => value + 1);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, still, intervalMs]);

  return { tick, still };
}

/** Four icons on the RevisionDojo background, at the same spots as the home page preview. */
export function DojoIconBanner() {
  return (
    <div
      role="img"
      aria-label="Four RevisionDojo icons: textbook, essay marker, target and flashcards"
      className="relative aspect-video w-full overflow-hidden rounded-[8px]"
    >
      <Image
        src="/images/optimized/home/highlight-dojo-bg.webp"
        alt=""
        fill
        sizes="(max-width: 1280px) 100vw, 1100px"
        className="object-cover"
      />
      {[0, 1, 2, 3].map((index) => (
        <div
          key={index}
          className="absolute top-[37.65%] aspect-square w-[13.9%]"
          style={{ left: `${17.85 + index * 16.8}%` }}
        >
          <Image src={`/images/optimized/home/highlight-dojo-icon-${index + 1}.webp`} alt="" fill sizes="160px" />
        </div>
      ))}
    </div>
  );
}

const ICON_POOL = [
  'flashcards', 'question-bank', 'videos', 'glossary', 'lessons', 'mistakes', 'notes', 'past-papers',
  'exam-builder', 'databook', 'vocab-practice', 'cheatsheets', 'predicted-papers', 'textbook',
];
const ICON_SLOTS = 6;
/** Which place changes on each tick, so the swaps hop around instead of sweeping in order. */
const SWAP_ORDER = [1, 5, 0, 4, 2, 3];

/** The icon showing in a place after `tick` swaps. Each swap brings in the next icon that is not on screen. */
function iconsAt(tick: number) {
  const icons = Array.from({ length: ICON_SLOTS }, (_, slot) => slot);
  for (let swap = 0; swap < tick; swap += 1) {
    icons[SWAP_ORDER[swap % ICON_SLOTS]] = ICON_SLOTS + swap;
  }
  return icons;
}

/** Six places that keep trading one icon at a time. */
export function DojoIconSwapTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { tick, still } = useTicker(ref, 1100);

  return (
    <div ref={ref} role="img" aria-label="RevisionDojo icons swapping in and out" className={cn(TILE_CLASS, 'flex items-center justify-center bg-surface-1')}>
      <div className="grid w-[72%] grid-cols-3 gap-[6%]">
        {iconsAt(tick).map((icon, slot) => {
          const name = ICON_POOL[icon % ICON_POOL.length];
          return (
            <div key={slot} className="relative aspect-square">
              <AnimatePresence initial={false}>
                <motion.div
                  key={icon}
                  className="absolute inset-0 overflow-hidden rounded-[22%]"
                  initial={still ? false : { scale: 0.4, opacity: 0, rotate: -12 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.16 } }}
                  transition={{ ...POP, opacity: { duration: 0.12 } }}
                >
                  {(['light', 'dark'] as const).map((mode) => (
                    // eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size
                    <img
                      key={mode}
                      src={`${DOJO}/icons/${name}-${mode}-tinted.svg`}
                      alt=""
                      width={120}
                      height={120}
                      className={cn('h-full w-full', mode === 'light' ? 'block dark:hidden' : 'hidden dark:block')}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const BADGE_FAMILIES = ['questions', 'flashcards', 'hours-studied', 'jojo'];
const RANKS = [
  { id: 'bronze', className: 'bg-[#d9ad95]' },
  { id: 'silver', className: 'bg-[#c9c9d0]' },
  { id: 'gold', className: 'bg-[#e7c754]' },
  { id: 'purple', className: 'bg-[#d5b6ee]' },
];

/** One badge at a time, ranking up from bronze to purple before the next badge takes over. */
export function DojoBadgeRankTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { tick, still } = useTicker(ref, 1300);
  const rank = tick % RANKS.length;
  const family = BADGE_FAMILIES[Math.floor(tick / RANKS.length) % BADGE_FAMILIES.length];

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A RevisionDojo badge ranking up through bronze, silver, gold and purple"
      className={cn(TILE_CLASS, 'flex flex-col items-center justify-center gap-[7%] bg-surface-1')}
    >
      <div className="relative aspect-square h-[58%]">
        <AnimatePresence initial={false}>
          <motion.div
            key={`${family}-${rank}`}
            className="absolute inset-0"
            // The next rank grows gently out of the middle: no spin and no overshoot.
            initial={still ? false : { scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size */}
            <img
              src={`${DOJO}/badges/badge-${family}-${RANKS[rank].id}.svg`}
              alt=""
              width={256}
              height={256}
              className="h-full w-full object-contain"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex gap-2">
        {RANKS.map((item, index) => (
          <span
            key={item.id}
            className={cn(
              'h-2 rounded-full transition-all duration-large motion-reduce:transition-none',
              index === rank ? 'w-8' : 'w-2',
              index <= rank ? item.className : 'bg-surface-3 opacity-40',
            )}
          />
        ))}
      </div>
    </div>
  );
}

/** The Rive files open on an empty frame, so reduced motion gets a still of the finished drawing instead. */
export function DojoRiveTile({ file, label }: { file: string; label: string }) {
  const still = Boolean(useReducedMotion());

  return (
    <div className={cn(TILE_CLASS, 'bg-[var(--color-coursework-grader-showcase-bg)]')}>
      {still ? (
        <Image
          src={`/images/optimized/generallearning/${file}-still.webp`}
          alt={label}
          fill
          sizes="(max-width: 640px) 100vw, 540px"
          className="object-cover"
        />
      ) : (
        <ShowcaseRivePreview
          riveSrc={`${DOJO}/rive/${file}.riv`}
          ariaLabel={label}
          playbackMode="entry-loop"
          riveAlignment={Alignment.Center}
        />
      )}
    </div>
  );
}
