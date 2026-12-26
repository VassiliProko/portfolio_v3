'use client';

import React from 'react';
import Image from 'next/image';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react';

const LEFT = 0;
const CENTRE = 1;
const RIGHT = 2;

const POSTERS = [
  {
    src: 'poster-photographers.webp',
    alt: 'Photographers poster, with two people in front of a pink and blue glow',
    x: '-80%',
    y: '3%',
    rotate: -7,
  },
  {
    src: 'poster-camera-crew.webp',
    alt: 'MCSS fam camera crew poster, with the whole team in the clouds',
    x: '0%',
    y: '-1%',
    rotate: 0,
  },
  {
    src: 'poster-videographers.webp',
    alt: 'Videographers poster, with two people in front of neon green',
    x: '80%',
    y: '3%',
    rotate: 7,
  },
];

/** How far the centre poster moves, in poster widths: far enough to clear a side poster, then back in under it. */
const CLEAR = 0.42;
const TUCKED = 0.12;
const SLIDE = { duration: 0.26, ease: [0.45, 0, 0.3, 1] as const };
const SETTLE = { type: 'spring' as const, stiffness: 170, damping: 22 };

/**
 * Moves the centre poster out of the way of the active one. A side poster only changes layer
 * while the centre poster is clear of it, so the posters never cut through each other.
 */
function useTuck(active: number | null, still: boolean) {
  const x = useMotionValue(0);
  const [raised, setRaised] = React.useState<number | null>(null);
  const raisedRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    const target = active === LEFT || active === RIGHT ? active : null;
    const away = (side: number) => (side === LEFT ? 1 : -1);
    let playback: ReturnType<typeof animate> | null = null;
    let cancelled = false;

    const slideTo = async (to: number, transition: typeof SLIDE | typeof SETTLE) => {
      if (still) {
        x.set(to);
        return;
      }
      playback = animate(x, to, transition);
      await playback;
    };
    const raise = (side: number | null) => {
      raisedRef.current = side;
      setRaised(side);
    };

    const run = async () => {
      const current = raisedRef.current;
      if (current !== null && current !== target) {
        await slideTo(away(current) * CLEAR, SLIDE);
        if (cancelled) return;
        raise(null);
      }
      if (target !== null && raisedRef.current !== target) {
        await slideTo(away(target) * CLEAR, SLIDE);
        if (cancelled) return;
        raise(target);
      }
      await slideTo(target === null ? 0 : away(target) * TUCKED, SETTLE);
    };
    void run();

    return () => {
      cancelled = true;
      playback?.stop();
    };
  }, [active, still, x]);

  return { x, raised };
}

/** Three posters that start in a pile and fan out on scroll. Hover, tap or focus one to bring it forward. */
export function McssPosterFan() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });
  const still = Boolean(useReducedMotion());
  const [active, setActive] = React.useState<number | null>(null);
  const open = inView || still;

  const { x, raised } = useTuck(active, still);
  const centreX = useTransform(x, (value) => `${value * 100}%`);
  const centreRotate = useTransform(x, (value) => value * 9);

  return (
    <div
      ref={ref}
      className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[8px] bg-surface-1 md:aspect-[2/1]"
      onPointerLeave={() => setActive(null)}
    >
      {POSTERS.map((poster, index) => {
        const forward = active === index;
        const isCentre = index === CENTRE;
        const scale = forward ? 1.08 : 1;
        const side = open
          ? { x: poster.x, y: poster.y, rotate: forward ? 0 : poster.rotate, scale }
          : { x: '0%', y: '0%', rotate: (index - 1) * 3, scale: 0.94 };
        return (
          <motion.button
            key={poster.src}
            type="button"
            aria-label={`Bring forward: ${poster.alt}`}
            className="absolute w-[36%] cursor-pointer overflow-hidden rounded-[8px] focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline md:w-[32%]"
            style={{
              zIndex: isCentre ? 2 : raised === index ? 3 : 1,
              ...(isCentre ? { x: centreX, rotate: centreRotate } : {}),
            }}
            initial={false}
            animate={isCentre ? { y: poster.y, scale: open ? scale : 0.94 } : side}
            transition={still ? { duration: 0 } : SETTLE}
            onPointerEnter={() => setActive(index)}
            onClick={() => setActive(index)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
          >
            <Image
              src={`/images/optimized/mcss/${poster.src}`}
              alt={poster.alt}
              width={1600}
              height={2000}
              draggable={false}
              className="block h-auto w-full"
              sizes="(max-width: 768px) 36vw, 400px"
            />
          </motion.button>
        );
      })}
    </div>
  );
}
