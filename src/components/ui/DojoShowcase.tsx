'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';
import { Alignment } from '@rive-app/react-canvas';
import { PauseButton } from '@/src/components/ui/PauseButton';
import { ShowcaseRivePreview } from '@/src/components/ui/ShowcaseRivePreview';
import { cn } from '@/src/utils/cn';

const DOJO = '/images/optimized/dojo-icons';
export const TILE_CLASS = 'relative aspect-[4/3] w-full overflow-hidden rounded-[8px]';

/** Counts up on a timer while the element is on screen and not paused. Stays at 0 for reduced motion. */
export function useTicker(ref: React.RefObject<HTMLElement | null>, intervalMs: number, paused = false) {
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    if (!inView || still || paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setTick((value) => value + 1);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [inView, still, intervalMs, paused]);

  return { tick, still };
}

/** A tile with the pause button in its corner. The animation itself is one labelled image. */
function PausableTile({ label, pauseLabel, className, tileRef, paused, onPausedChange, children }: {
  label: string;
  pauseLabel: string;
  className?: string;
  tileRef?: React.Ref<HTMLDivElement>;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div ref={tileRef} className={cn(TILE_CLASS, 'group')}>
      <div role="img" aria-label={label} className={cn('absolute inset-0', className)}>
        {children}
      </div>
      <PauseButton paused={paused} onToggle={() => onPausedChange(!paused)} label={pauseLabel} />
    </div>
  );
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
/** Each icon's tile color in light and dark, matching the full artwork in `icons/`. */
const ICON_TILES: Record<string, [light: string, dark: string]> = {
  flashcards: ['#dff2fe', '#132b39'],
  'question-bank': ['#e0e7ff', '#1e1c42'],
  videos: ['#ede9fe', '#27183f'],
  glossary: ['#fce7f3', '#381121'],
  lessons: ['#ffedd4', '#3f150a'],
  mistakes: ['#ffe4e6', '#400819'],
  notes: ['#fef9c2', '#382312'],
  'past-papers': ['#d0fae5', '#042a21'],
  'exam-builder': ['#f5f5f5', '#1c1c1c'],
  databook: ['#d0fae5', '#042a21'],
  'vocab-practice': ['#fae8ff', '#341036'],
  cheatsheets: ['#ecfcca', '#1b2d07'],
  'predicted-papers': ['#ffe2e2', '#350f10'],
  textbook: ['#fee3d6', '#310f10'],
};
const ICON_SLOTS = 6;
/**
 * The places fill a 3×2 grid like a checkerboard. The top corners and bottom middle move up, the other three
 * move down, and the two sets take turns.
 */
const SWAP_GROUPS = [
  { slots: [0, 2, 4], direction: 1 },
  { slots: [1, 3, 5], direction: -1 },
];

/** The icon showing in a place after `tick` swaps. Each swap brings in three icons that are not on screen. */
function iconsAt(tick: number) {
  const icons = Array.from({ length: ICON_SLOTS }, (_, slot) => slot);
  let next = ICON_SLOTS;
  for (let swap = 0; swap < tick; swap += 1) {
    for (const slot of SWAP_GROUPS[swap % SWAP_GROUPS.length].slots) icons[slot] = next++ % ICON_POOL.length;
  }
  return icons;
}

/** Six tiles that stay put while three at a time fade to a new color and slide in a new drawing. */
export function DojoIconSwapTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [paused, setPaused] = React.useState(false);
  const { tick, still } = useTicker(ref, 1600, paused);

  return (
    <PausableTile
      tileRef={ref}
      label="RevisionDojo icons changing three at a time"
      pauseLabel="icon animation"
      className="flex items-center justify-center bg-surface-1"
      paused={paused}
      onPausedChange={setPaused}
    >
      <div className="grid w-[72%] grid-cols-3 gap-[6%]">
        {iconsAt(tick).map((icon, slot) => {
          const name = ICON_POOL[icon];
          const { direction } = SWAP_GROUPS.find((group) => group.slots.includes(slot))!;
          const [light, dark] = ICON_TILES[name];
          return (
            <div
              key={slot}
              className="relative aspect-square overflow-hidden rounded-[22%] bg-[var(--tile-light)] transition-colors duration-[600ms] ease-in-out motion-reduce:transition-none dark:bg-[var(--tile-dark)]"
              style={{ '--tile-light': light, '--tile-dark': dark } as React.CSSProperties}
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={name}
                  className="absolute inset-0"
                  initial={still ? false : { y: `${direction * 18}%`, opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: `${direction * -18}%`, opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                >
                  {(['light', 'dark'] as const).map((mode) => (
                    // eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size
                    <img
                      key={mode}
                      src={`${DOJO}/icons/art/${name}-${mode}.svg`}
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
    </PausableTile>
  );
}

/** Eight badges in eight colors, none repeated. */
const FAN_BADGES = [
  'questions-gold',
  'cake-day-0',
  'upvote',
  'flashcards-purple',
  'hours-studied-bronze',
  'cake-day-2',
  'jojo-silver',
  'cake-day-1',
];
/** Each turn takes `FAN_TURN` of the `FAN_STEP` seconds; the rest is the pause on a badge. */
const FAN_STEP = 1.56;
const FAN_TURN = 1;
/** Degrees between neighbors on the arc, and the arc's radius as a share of the tile's width. */
const FAN_GAP = 23;
const FAN_RADIUS = 66;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

/** Where a badge sits when it is `offset` places from the middle of the arc. */
function fanStyle(offset: number): React.CSSProperties {
  const distance = Math.abs(offset);
  const angle = (offset * FAN_GAP * Math.PI) / 180;
  const x = FAN_RADIUS * Math.sin(angle);
  const y = FAN_RADIUS * (1 - Math.cos(angle)) - 4;
  return {
    transform: `translate(-50%, -50%) translate(${x}cqw, ${y}cqw) rotate(${offset * FAN_GAP}deg) scale(${1 - Math.min(distance, 3) * 0.11})`,
    // Gone before it wraps around to the other side.
    opacity: clamp01(3 - distance),
    zIndex: Math.round((4 - distance) * 10),
  };
}

/** The badge's place relative to the middle, between -4 and 4. */
function fanOffset(index: number, position: number) {
  const count = FAN_BADGES.length;
  const offset = (((index - position) % count) + count) % count;
  return offset > count / 2 ? offset - count : offset;
}

/** A hand of badges on a wide arc, turning one place at a time. */
export function DojoBadgeFanTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const badges = React.useRef<(HTMLImageElement | null)[]>([]);
  const clock = React.useRef(0);
  const [paused, setPaused] = React.useState(false);
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());

  useAnimationFrame((_, delta) => {
    if (!inView || still || paused) return;
    // A long gap, such as a hidden tab, shouldn't skip badges.
    clock.current += Math.min(delta, 100) / 1000;
    const turning = clamp01(((clock.current % FAN_STEP) - (FAN_STEP - FAN_TURN)) / FAN_TURN);
    const position = Math.floor(clock.current / FAN_STEP) + easeInOut(turning);
    badges.current.forEach((badge, index) => {
      if (badge) Object.assign(badge.style, fanStyle(fanOffset(index, position)));
    });
  });

  return (
    <PausableTile
      tileRef={ref}
      label="RevisionDojo badges in eight colors turning past on an arc"
      pauseLabel="badge animation"
      className="isolate bg-surface-1 [container-type:inline-size]"
      paused={paused}
      onPausedChange={setPaused}
    >
      {FAN_BADGES.map((badge, index) => (
        // eslint-disable-next-line @next/next/no-img-element -- local SVG artwork stays crisp at every size
        <img
          key={badge}
          ref={(node) => {
            badges.current[index] = node;
          }}
          src={`${DOJO}/badges/badge-${badge}.svg`}
          alt=""
          width={256}
          height={256}
          // The charcoal badge needs an edge against the dark tile.
          className={cn(
            'absolute left-1/2 top-1/2 h-auto w-[24cqw] rounded-full',
            badge === 'upvote' && 'dark:shadow-[0_0_0_1px_#52525b]',
          )}
          style={fanStyle(fanOffset(index, 0))}
        />
      ))}
    </PausableTile>
  );
}

/** The Rive files open on an empty frame, so reduced motion gets a still of the finished drawing instead. */
export function DojoRiveTile({ file, label, raised = false }: {
  file: string;
  label: string;
  /** Sits the drawing a little higher, for one that hangs low in its artboard. */
  raised?: boolean;
}) {
  const still = Boolean(useReducedMotion());
  const [paused, setPaused] = React.useState(false);

  return (
    <PausableTile
      label={label}
      pauseLabel={label.toLowerCase()}
      // A light lavender in the light theme; the dark theme keeps the deep purple.
      className="bg-[#ede7fc] dark:bg-[var(--color-coursework-grader-showcase-bg)]"
      paused={paused}
      onPausedChange={setPaused}
    >
      <div className={cn('absolute inset-0', raised && '-translate-y-[5%]')}>
        {still ? (
          <Image
            src={`/images/optimized/generallearning/${file}-still.webp`}
            alt=""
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
            paused={paused}
          />
        )}
      </div>
    </PausableTile>
  );
}
