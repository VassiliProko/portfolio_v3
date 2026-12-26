'use client';

import React from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, type PanInfo } from 'motion/react';
import { cn } from '@/src/utils/cn';

const JETPACKS = '/images/optimized/jetpacks';
const TILE_CLASS =
  'aspect-square overflow-hidden rounded-[8px] bg-surface-1 dark:bg-jetpacks-media';

/**
 * The mascot growing up. `foot` is the lowest point of each drawing in its 164-unit box, and `lift` is how far
 * above the wheel it flies. The egg can't fly yet, so it sits on the wheel.
 */
const STAGES = [
  { name: 'Egg', src: `${JETPACKS}/assets/jetpacks-egg.svg`, foot: 153, lift: 0 },
  { name: 'Baby chick', src: `${JETPACKS}/assets/jetpacks-level-1.svg`, foot: 148, lift: 22 },
  { name: 'Orange jetpack', src: `${JETPACKS}/assets/jetpacks-level-3.svg`, foot: 162, lift: 22 },
  { name: 'Blue jetpack with headset', src: `${JETPACKS}/assets/jetpacks-level-4.svg`, foot: 162, lift: 22 },
];
/**
 * Places around the wheel, close enough for the neighbors to peek in at the sides. There are more places than
 * stages, so each takes whichever stage is due there, and only swaps while it is around the back.
 */
const SLOT_COUNT = 10;
const SLOT_DEG = 360 / SLOT_COUNT;

const STAGE_MS = 2400;
/** After a swipe or a tap on a dot, that stage stays up longer before the wheel carries on. */
const HOLD_MS = 4500;
const TURN = { duration: 0.9, ease: [0.65, 0, 0.35, 1] } as const;
const SETTLE = { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const;
const SWIPE_PX = 40;
/** Degrees the wheel turns when dragged across the full tile, so the mascot stays under the pointer. */
const DRAG_DEG = 58;

/**
 * Waiting mascots look 30% strong (50% on hover), but stay solid so the wheel doesn't show through them.
 * The filters mix each drawing toward the tile color of each theme.
 */
const FADED_CLASS = cn(
  'cursor-pointer',
  '[filter:grayscale(1)_contrast(0.18)_brightness(1.64)] hover:[filter:grayscale(1)_contrast(0.34)_brightness(1.46)]',
  'dark:[filter:grayscale(1)_contrast(0.6)_brightness(0.5)] dark:hover:[filter:grayscale(1)_contrast(0.78)_brightness(0.64)]',
);

const wrap = (value: number, count: number) => ((value % count) + count) % count;

/** The wheel itself. The marks sit between the mascots and make the turning visible. */
function WheelDisc() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 size-full">
      <circle cx="100" cy="100" r="100" className="fill-surface-3" />
      <circle cx="100" cy="100" r="96.5" className="fill-surface-2" />
      {Array.from({ length: SLOT_COUNT * 4 }, (_, index) => (
        <line
          key={index}
          x1="100"
          x2="100"
          y1="7"
          y2={index % 4 === 0 ? 12 : 9.5}
          strokeWidth="1"
          strokeLinecap="round"
          className="stroke-text-muted opacity-40"
          transform={`rotate(${(index * SLOT_DEG) / 4} 100 100)`}
        />
      ))}
    </svg>
  );
}

/** An egg and the chicks it grows into, riding a wheel. Turns by itself, and can be dragged either way. */
function EvolutionTile() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const still = Boolean(useReducedMotion());
  const rotate = useMotionValue(0);
  // Counts turns without wrapping, so the wheel never spins back to the start.
  const [{ position, held }, setTurn] = React.useState({ position: 0, held: false });
  const [dragging, setDragging] = React.useState(false);
  // A drag that ends on a mascot also fires a click there, which shouldn't turn the wheel again.
  const didDrag = React.useRef(false);
  const stage = wrap(position, STAGES.length);
  /** How many places a slot is from the top of the wheel, from -5 to 4. */
  const offsetOf = (slot: number) => wrap(slot - position + SLOT_COUNT / 2, SLOT_COUNT) - SLOT_COUNT / 2;

  React.useEffect(() => {
    if (dragging) return;
    const controls = animate(rotate, -position * SLOT_DEG, still ? { duration: 0 } : held ? SETTLE : TURN);
    return () => controls.stop();
  }, [rotate, position, held, dragging, still]);

  React.useEffect(() => {
    if (!inView || still || dragging) return;
    const timer = window.setTimeout(
      () => setTurn({ position: position + 1, held: false }),
      held ? HOLD_MS : STAGE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [inView, still, dragging, position, held]);

  const goTo = (index: number) => {
    // The shorter way around.
    const steps = wrap(index - stage + 2, STAGES.length) - 2;
    setTurn({ position: position + steps, held: true });
  };

  const goToSlot = (slot: number) => {
    if (didDrag.current) return;
    setTurn({ position: position + offsetOf(slot), held: true });
  };

  const toDegrees = (px: number) => (px / (ref.current?.offsetWidth || 1)) * DRAG_DEG;

  const handlePanEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    // A flick carries on a little, but never by more than half a slot, so it can't skip past a chick.
    const flick = toDegrees(velocity.x) * 0.15;
    const landing = rotate.get() + Math.max(-SLOT_DEG / 2, Math.min(SLOT_DEG / 2, flick));
    let next = Math.round(-landing / SLOT_DEG);
    if (next === position && Math.abs(offset.x) > SWIPE_PX) next -= Math.sign(offset.x);
    setTurn({ position: next, held: true });
    setDragging(false);
  };

  return (
    <motion.div
      ref={ref}
      role="group"
      aria-label="The Jetpacks mascot growing up from an egg"
      // Vertical swipes still scroll the page.
      className={cn(TILE_CLASS, 'relative cursor-grab touch-pan-y select-none active:cursor-grabbing')}
      onPointerDown={() => {
        didDrag.current = false;
      }}
      onPanStart={() => {
        didDrag.current = true;
        setDragging(true);
      }}
      onPan={(_, { delta }) => rotate.set(rotate.get() + toDegrees(delta.x))}
      onPanEnd={handlePanEnd}
    >
      <motion.div aria-hidden className="absolute -left-[15%] top-[78%] aspect-square w-[130%]" style={{ rotate }}>
        <WheelDisc />
        {Array.from({ length: SLOT_COUNT }, (_, index) => {
          const offset = offsetOf(index);
          const item = STAGES[wrap(position + offset, STAGES.length)];
          return (
            <div key={index} className="pointer-events-none absolute inset-0" style={{ transform: `rotate(${index * SLOT_DEG}deg)` }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- SVG brand assets; keep crisp vectors */}
              <img
                src={item.src}
                alt=""
                width={164}
                height={164}
                draggable={false}
                // Pointer shortcut only: the dots below do the same for keyboards and screen readers.
                onClick={offset === 0 ? undefined : () => goToSlot(index)}
                className={cn(
                  'pointer-events-auto absolute bottom-full left-1/2 h-auto w-[40%] transition duration-700 ease-in-out motion-reduce:transition-none',
                  offset !== 0 && FADED_CLASS,
                )}
                style={{ transform: `translate(-50%, ${((164 - item.foot - item.lift) / 164) * 100}%)` }}
                decoding="async"
              />
            </div>
          );
        })}
      </motion.div>
      <div className="absolute inset-x-0 bottom-[6%] flex justify-center">
        {STAGES.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={item.name}
            aria-current={index === stage}
            onClick={() => goTo(index)}
            className="rounded-full px-[3px] py-2 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus-outline md:px-1"
          >
            <span
              className={cn(
                'block h-1.5 rounded-full transition-all duration-large motion-reduce:transition-none md:h-2',
                index === stage ? 'w-5 bg-[#ff8904] md:w-8' : 'w-1.5 bg-text-muted opacity-30 md:w-2',
              )}
            />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/** Mascot pair: the sidebar empty state beside the mascot growing up. */
export function JetpacksEvolutionBoard() {
  return (
    <div className="grid grid-cols-2 gap-2 md:gap-4">
      <div className={cn(TILE_CLASS, 'flex items-center justify-center p-md md:p-lg')}>
        {(['light', 'dark'] as const).map((mode) => (
          // eslint-disable-next-line @next/next/no-img-element -- SVG brand assets; keep crisp vectors
          <img
            key={mode}
            src={`${JETPACKS}/jetpacks-my-files-card${mode === 'light' ? '-light' : ''}.svg`}
            alt="Empty My files sidebar in Jetpacks, with a gray knocked-out chick"
            width={360}
            height={269}
            className={cn(
              'pointer-events-none h-auto max-h-[78%] w-auto max-w-[88%] select-none object-contain',
              mode === 'light' ? 'block dark:hidden' : 'hidden dark:block',
            )}
            loading="lazy"
            decoding="async"
          />
        ))}
      </div>
      <EvolutionTile />
    </div>
  );
}
