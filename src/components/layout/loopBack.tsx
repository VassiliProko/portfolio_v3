'use client';

import React from 'react';
import { cubicBezier, motion, useTransform, type MotionValue } from 'motion/react';
import { GENERAL_LEARNING_LETTERS, JETPACKS_LETTERS } from '@/src/components/layout/wordmarkLetters';
import type { FadeClip } from '@/src/components/layout/previewTiming';

/**
 * The way back to the cover, as shares of the outro clip: "Jetpacks" rolls up and out, "General Learning"
 * rolls in behind it, then the dark lifts and leaves the wordmark where the cover already has it.
 */
type Time = MotionValue<number>;

const ENTER = cubicBezier(0.22, 1, 0.36, 1);
const MOVE = cubicBezier(0.65, 0, 0.35, 1);
const LEAVE = cubicBezier(0.5, 0, 0.75, 0);
/** The wordmark's purple on the cover. */
const COVER_INK = '#503c90';

/** Where the wordmark sits on the cover artwork. */
const WORDMARK_BOX = 'absolute left-[20.19%] top-[41.18%] h-[17.5%] w-[60.35%] overflow-hidden';
const G_STROKES = ['M11.07 26.58V104.1H55.37', 'M22.15 37.65H88.59', 'M33.22 70.88H77.52V115.17'];

const phase = (t: number, clip: FadeClip, start: number, length: number, ease = MOVE) =>
  ease(Math.min(1, Math.max(0, ((t - clip.at) / clip.duration - start) / length)));

/** How far the dark backdrop has lifted off the cover. */
export const revealAt = (t: number, clip: FadeClip) => phase(t, clip, 0.68, 0.24);

/** The mascot takes off upwards as the letters start to go. */
export const markExitAt = (t: number, clip: FadeClip) => phase(t, clip, 0, 0.3, LEAVE);

const RollingLetter: React.FC<{ d: string; y: MotionValue<string> }> = ({ d, y }) => (
  <motion.path d={d} style={{ y }} />
);

const OutLetter: React.FC<{ time: Time; clip: FadeClip; index: number }> = ({ time, clip, index }) => {
  const y = useTransform(time, (t) => `${-108 * phase(t, clip, 0.04 + index * 0.025, 0.22)}px`);
  return <RollingLetter d={JETPACKS_LETTERS[index]} y={y} />;
};

const InLetter: React.FC<{ time: Time; clip: FadeClip; index: number }> = ({ time, clip, index }) => {
  const y = useTransform(time, (t) => `${142 * (1 - phase(t, clip, 0.2 + index * 0.018, 0.22, ENTER))}px`);
  return <RollingLetter d={GENERAL_LEARNING_LETTERS[index]} y={y} />;
};

/** Stands in for the Jetpacks wordmark image, in the same box. */
export const JetpacksWordmarkOut: React.FC<{ time: Time; clip: FadeClip; className?: string; style?: React.CSSProperties }> = ({
  time,
  clip,
  className,
  style,
}) => (
  <svg viewBox="0 0 459 108" className={`overflow-hidden fill-white ${className ?? ''}`} style={style}>
    {JETPACKS_LETTERS.map((_, index) => (
      <OutLetter key={index} time={time} clip={clip} index={index} />
    ))}
  </svg>
);

/** "General Learning", laid out exactly as on the cover (1440×810 Figma frame). */
export const GeneralLearningWordmarkIn: React.FC<{ time: Time; clip: FadeClip }> = ({ time, clip }) => {
  const color = useTransform(time, (t) => `color-mix(in srgb, ${COVER_INK} ${revealAt(t, clip) * 100}%, white)`);
  const opacity = useTransform(time, (t) => (t < clip.at ? 0 : 1 - phase(t, clip, 0.92, 0.08)));
  const draw = useTransform(time, (t) => 1 - phase(t, clip, 0.18, 0.36));
  const stroke = useTransform(draw, (d) => (d >= 1 ? 0 : 1));

  return (
    <motion.svg
      viewBox="0 0 869 142"
      className={WORDMARK_BOX}
      style={{ color, opacity }}
    >
      {/* The G mark draws itself. */}
      {G_STROKES.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={22.15}
          pathLength={1}
          strokeDasharray="1 1"
          style={{ strokeDashoffset: draw, opacity: stroke }}
        />
      ))}
      <g fill="currentColor">
        {GENERAL_LEARNING_LETTERS.map((_, index) => (
          <InLetter key={index} time={time} clip={clip} index={index} />
        ))}
      </g>
    </motion.svg>
  );
};
