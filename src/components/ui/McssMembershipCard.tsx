'use client';

import React from 'react';
import Image from 'next/image';
import { animate, motion, useMotionTemplate, useReducedMotion, useSpring, useTransform, type MotionStyle } from 'motion/react';
import { cn } from '@/src/utils/cn';
import styles from '@/src/components/ui/McssMembershipCard.module.css';

const IMAGES = '/images/optimized/mcss';
const SPRING = { stiffness: 110, damping: 18, mass: 0.7 };
/** How far the card leans towards the cursor, in degrees. */
const TILT = 14;
/** Degrees the card turns when dragged across the full width of the tile. */
const DRAG_TURN = 320;
/** A press that moves less than this many pixels counts as a click, which flips the card. */
const CLICK_SLOP = 5;
/** How quickly a flick slows down, and the speed (degrees per ms) at which the card settles. */
const FRICTION_MS = 420;
const SETTLE_SPEED = 0.08;
/** The fastest a flick can spin the card, in degrees per ms: a little over one full turn. */
const MAX_SPEED = 1;
/** Copies of the card between its two faces, which read as its thickness (in cqw). */
const EDGE_LAYERS = Array.from({ length: 11 }, (_, index) => (index - 5) * 0.07);

/** Rotations are quaternions, [w, x, y, z], so the card can turn any way round without getting stuck. */
type Quaternion = [number, number, number, number];

function turn(axis: 'x' | 'y' | 'z', degrees: number): Quaternion {
  const half = (degrees * Math.PI) / 360;
  const sin = Math.sin(half);
  return [Math.cos(half), axis === 'x' ? sin : 0, axis === 'y' ? sin : 0, axis === 'z' ? sin : 0];
}

function multiply(a: Quaternion, b: Quaternion): Quaternion {
  return [
    a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3],
    a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2],
    a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1],
    a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0],
  ];
}

function normalize(q: Quaternion): Quaternion {
  const length = Math.hypot(...q);
  return [q[0] / length, q[1] / length, q[2] / length, q[3] / length];
}

/** The shortest way round from one rotation to another. */
function slerp(from: Quaternion, to: Quaternion, amount: number): Quaternion {
  let dot = from[0] * to[0] + from[1] * to[1] + from[2] * to[2] + from[3] * to[3];
  const sign = dot < 0 ? -1 : 1;
  dot = Math.min(1, dot * sign);
  const angle = Math.acos(dot);
  const sin = Math.sin(angle);
  const a = sin < 0.001 ? 1 - amount : Math.sin((1 - amount) * angle) / sin;
  const b = (sin < 0.001 ? amount : Math.sin(amount * angle) / sin) * sign;
  return normalize([
    from[0] * a + to[0] * b,
    from[1] * a + to[1] * b,
    from[2] * a + to[2] * b,
    from[3] * a + to[3] * b,
  ]);
}

function toCss([w, x, y, z]: Quaternion) {
  return `matrix3d(${[
    1 - 2 * (y * y + z * z),
    2 * (x * y + z * w),
    2 * (x * z - y * w),
    0,
    2 * (x * y - z * w),
    1 - 2 * (x * x + z * z),
    2 * (y * z + x * w),
    0,
    2 * (x * z + y * w),
    2 * (y * z - x * w),
    1 - 2 * (x * x + y * y),
    0,
    0,
    0,
    0,
    1,
  ]
    .map((value) => value.toFixed(5))
    .join(',')})`;
}

/** Whether the front of the card is turned towards you. */
const showsFront = ([, x, y]: Quaternion) => 1 - 2 * (x * x + y * y) >= 0;

const LEAN = multiply(turn('x', 12), turn('y', -14));
const REST_FRONT = multiply(LEAN, turn('z', -9));
const REST_BACK = multiply(REST_FRONT, turn('y', 180));
const REST_CSS = toCss(REST_FRONT);

function useSpin(still: boolean) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const rotation = React.useRef<Quaternion>(REST_FRONT);
  const stopRef = React.useRef<(() => void) | null>(null);

  const stop = React.useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
  }, []);

  const show = React.useCallback((next: Quaternion) => {
    rotation.current = next;
    if (cardRef.current) cardRef.current.style.transform = toCss(next);
  }, []);

  /** Turns the card as if the pointer were pushing its surface, by degrees on each screen axis. */
  const push = React.useCallback(
    (right: number, down: number) => {
      show(normalize(multiply(multiply(turn('y', right), turn('x', -down)), rotation.current)));
    },
    [show],
  );

  const settle = React.useCallback(
    (to: Quaternion) => {
      stop();
      if (still) {
        show(to);
        return;
      }
      const from = rotation.current;
      const playback = animate(0, 1, {
        type: 'spring',
        stiffness: 60,
        damping: 14,
        onUpdate: (amount) => show(slerp(from, to, amount)),
      });
      stopRef.current = () => playback.stop();
    },
    [show, still, stop],
  );

  const settleOnNearestFace = React.useCallback(() => {
    settle(showsFront(rotation.current) ? REST_FRONT : REST_BACK);
  }, [settle]);

  const flip = React.useCallback(() => {
    settle(showsFront(rotation.current) ? REST_BACK : REST_FRONT);
  }, [settle]);

  /** Keeps the card spinning after a flick, then lands it on whichever face is showing. */
  const fling = React.useCallback(
    (right: number, down: number) => {
      stop();
      if (still || Math.hypot(right, down) < SETTLE_SPEED) {
        settleOnNearestFace();
        return;
      }
      let last = performance.now();
      let speed = Math.min(1, MAX_SPEED / Math.hypot(right, down));
      let frame = 0;
      const step = (now: number) => {
        const elapsed = Math.min(40, Math.max(0, now - last));
        last = now;
        speed *= Math.exp(-elapsed / FRICTION_MS);
        push(right * speed * elapsed, down * speed * elapsed);
        if (Math.hypot(right, down) * speed < SETTLE_SPEED) settleOnNearestFace();
        else frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
      stopRef.current = () => cancelAnimationFrame(frame);
    },
    [push, settleOnNearestFace, still, stop],
  );

  React.useEffect(() => stop, [stop]);

  return { cardRef, stop, push, flip, fling };
}

function Face({ src, className, glare, sheen }: { src: string; className: string; glare: MotionStyle; sheen: MotionStyle }) {
  return (
    <div className={cn(styles.face, className)}>
      <Image
        src={`${IMAGES}/${src}`}
        alt=""
        fill
        loading="eager"
        decoding="sync"
        draggable={false}
        className="object-cover"
        sizes="(max-width: 768px) 66vw, 650px"
      />
      <motion.div className="absolute inset-0 mix-blend-soft-light" style={glare} />
      <motion.div className="absolute inset-y-0 -left-1/2 w-[200%] mix-blend-overlay" style={sheen} />
    </div>
  );
}

type Drag = { id: number; x: number; y: number; time: number; travelled: number; speedX: number; speedY: number };

/**
 * The membership card, floating. It leans towards the cursor and catches the light, can be dragged
 * all the way round in any direction, and flips over when clicked.
 */
export function McssMembershipCard() {
  const still = Boolean(useReducedMotion());
  const { cardRef, stop, push, flip, fling } = useSpin(still);
  const drag = React.useRef<Drag | null>(null);

  // Where the cursor is in the tile, from -1 to 1 on each axis.
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const rotateX = useTransform(y, (value) => value * -TILT);
  const rotateY = useTransform(x, (value) => value * TILT);
  const glareX = useTransform(x, (value) => 62 + value * 45);
  const glareY = useTransform(y, (value) => 18 + value * 45);
  const glare = {
    backgroundImage: useMotionTemplate`radial-gradient(60% 80% at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.25), rgb(255 255 255 / 0) 70%)`,
  };
  const sheen = {
    x: useTransform(x, (value) => `${value * 55}%`),
    backgroundImage:
      'linear-gradient(112deg, transparent 47%, rgb(255 255 255 / 0.2) 50%, rgb(255 255 255 / 0.2) 54%, transparent 57%, transparent 58.5%, rgb(255 255 255 / 0.14) 59.2%, transparent 60.5%)',
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    stop();
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      travelled: 0,
      speedX: 0,
      speedY: 0,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    if (!still) {
      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      x.set(clamp(((event.clientX - box.left) / box.width) * 2 - 1));
      y.set(clamp(((event.clientY - box.top) / box.height) * 2 - 1));
    }
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    // The release never arrived, for example because a context menu opened over the card.
    if (event.buttons === 0) {
      drag.current = null;
      fling(0, 0);
      return;
    }
    const movedX = event.clientX - current.x;
    const movedY = event.clientY - current.y;
    const degrees = DRAG_TURN / box.width;
    const elapsed = Math.max(1, event.timeStamp - current.time);
    push(movedX * degrees, movedY * degrees);
    current.speedX = current.speedX * 0.6 + ((movedX * degrees) / elapsed) * 0.4;
    current.speedY = current.speedY * 0.6 + ((movedY * degrees) / elapsed) * 0.4;
    current.travelled += Math.hypot(movedX, movedY);
    current.x = event.clientX;
    current.y = event.clientY;
    current.time = event.timeStamp;
  };

  const level = () => {
    x.set(0);
    y.set(0);
  };

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;
    const cancelled = event.type === 'pointercancel';
    if (event.pointerType !== 'mouse') level();
    if (!cancelled && current.travelled < CLICK_SLOP) {
      flip();
      return;
    }
    // Holding still before letting go means no flick.
    const flicked = !cancelled && event.timeStamp - current.time < 80;
    fling(flicked ? current.speedX : 0, flicked ? current.speedY : 0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    flip();
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="MCSS 2025 to 2026 membership card, with a shrimp tossing fried rice on the front and a signature strip on the back. Flip the card over."
      className={cn(
        styles.stage,
        'relative aspect-[4/3] w-full select-none overflow-hidden rounded-[8px] bg-surface-1 md:aspect-[16/9]',
        'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
      )}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={level}
      onKeyDown={handleKeyDown}
    >
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '140cqw' }}>
        <div className={cn(styles.float, 'w-[66%] md:w-[54%]')} style={{ transformStyle: 'preserve-3d' }}>
          <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
            <div ref={cardRef} className={cn(styles.card, 'relative w-full')} style={{ transform: REST_CSS }}>
              {EDGE_LAYERS.map((depth) => (
                <div key={depth} className={styles.edge} style={{ transform: `translateZ(${depth.toFixed(2)}cqw)` }} />
              ))}
              <Face src="card-front.webp" className={styles.front} glare={glare} sheen={sheen} />
              <Face src="card-back.webp" className={styles.back} glare={glare} sheen={sheen} />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
