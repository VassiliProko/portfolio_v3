'use client';

import React from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from 'motion/react';
import { JetpacksShowcaseLockup } from '@/src/components/ui/JetpacksShowcaseLockup';
import { cn } from '@/src/utils/cn';
import {
  GENERAL_LEARNING_TIMING,
  fadeAt,
  popAt,
  timingEnd,
  type FadeClip,
  type GeneralLearningTiming,
  type PopClip,
} from '@/src/components/layout/previewTiming';
import { MasterclassScreen } from '@/src/components/layout/MasterclassScreen';
import { OnePrepScreen } from '@/src/components/layout/OnePrepScreen';
import { usePreviewClock } from '@/src/components/layout/usePreviewClock';

/** Icon geometry from the 1440×810 Figma frame. */
const ICON_LEFT = 343.256;
const ICON_STEP = 198.837;
const ICON_TOP = 326.98;
const ICON_SIZE = 156.977;

/** Same order as the showcase carousel: ice, calculator, flying. */
const GIFT_CARDS = [1, 2, 3].map((n) => `/images/optimized/home/mathsgenie-giftcard-${n}.webp`);
/** Matches the showcase carousel: centre-to-centre distance in card widths, and side card scale. */
const SLOT_SPACING_PCT = 98;
const SIDE_SCALE = 0.88;

type Time = MotionValue<number>;

/** Icons grow from this size, so the pop reads without them appearing out of nothing. */
const ICON_FROM = 0.5;

/** A screen that cuts in over the previous one. */
const Screen: React.FC<{ time: Time; clip: FadeClip; className?: string; style?: MotionStyle; children: React.ReactNode }> = ({
  time,
  clip,
  className,
  style,
  children,
}) => {
  const opacity = useTransform(time, (t) => (t >= clip.at ? 1 : 0));

  return (
    <motion.div className={cn('absolute inset-0', className)} style={{ ...style, opacity }}>
      {children}
    </motion.div>
  );
};

const Icon: React.FC<{ time: Time; clip: PopClip; index: number }> = ({ time, clip, index }) => {
  const scale = useTransform(time, (t) => ICON_FROM + (1 - ICON_FROM) * popAt(t, clip));
  const opacity = useTransform(time, (t) => Math.min(1, Math.max(0, (t - clip.at) / 0.15)));

  return (
    <motion.div
      className="absolute aspect-square will-change-transform"
      style={{
        left: `${((ICON_LEFT + index * ICON_STEP) / 1440) * 100}%`,
        top: `${(ICON_TOP / 810) * 100}%`,
        width: `${(ICON_SIZE / 1440) * 100}%`,
        scale,
        opacity,
      }}
    >
      <Image src={`/images/optimized/home/highlight-dojo-icon-${index + 1}.webp`} alt="" fill sizes="80px" />
    </motion.div>
  );
};

const GiftCard: React.FC<{ time: Time; clip: FadeClip; slot: number }> = ({ time, clip, slot }) => {
  // 0 while centred, ±1 one place to either side.
  const distance = (t: number) => slot - fadeAt(t, clip);
  const x = useTransform(time, (t) => `${distance(t) * SLOT_SPACING_PCT - 50}%`);
  const scale = useTransform(time, (t) => 1 - (1 - SIDE_SCALE) * Math.min(1, Math.abs(distance(t))));
  const veil = useTransform(time, (t) => 0.5 * Math.min(1, Math.abs(distance(t))));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 aspect-[8/5] w-[60%] overflow-hidden rounded-md will-change-transform"
      style={{ x, y: '-50%', scale }}
    >
      <Image
        src={GIFT_CARDS[(slot + GIFT_CARDS.length) % GIFT_CARDS.length]}
        alt=""
        fill
        sizes="(max-width: 559px) 60vw, 380px"
        className="object-cover"
      />
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--color-giftcard-veil)', opacity: veil }}
      />
    </motion.div>
  );
};

/** The Jetpacks mascot and wordmark. The Rive file loads on first hover and only runs while on screen. */
const JetpacksScreen: React.FC<{ time: Time; clip: FadeClip }> = ({ time, clip }) => {
  const [started, setStarted] = React.useState(false);
  const [showing, setShowing] = React.useState(false);
  useMotionValueEvent(time, 'change', (t) => {
    if (t > 0) setStarted(true);
    setShowing(t > clip.at);
  });

  return (
    <Screen time={time} clip={clip} style={{ backgroundColor: 'var(--color-jetpacks-showcase-bg)' }}>
      {started ? <JetpacksShowcaseLockup playing={showing} /> : null}
    </Screen>
  );
};

/** The General Learning preview drawn at any point in time: tool icons, two OnePrep screens, gift cards, then Jetpacks. */
export const GeneralLearningStage: React.FC<{ time: Time; timing: GeneralLearningTiming }> = ({ time, timing }) => {
  const screens = useTransform(time, (t) => (t >= timing.outro.at ? 0 : 1));

  return (
    <motion.div className="absolute inset-0" style={{ opacity: screens }}>
      <Screen time={time} clip={timing.iconScreen}>
        <Image
          src="/images/optimized/home/highlight-dojo-bg.webp"
          alt=""
          fill
          sizes="(max-width: 559px) 100vw, (max-width: 1279px) 50vw, 632px"
          className="object-cover"
        />
        {timing.icons.map((clip, index) => (
          <Icon key={index} time={time} clip={clip} index={index} />
        ))}
      </Screen>
      <Screen time={time} clip={timing.onboardingScreen}>
        <OnePrepScreen time={time} enter={timing.phoneEnter} exit={timing.phoneExit} />
      </Screen>
      <Screen time={time} clip={timing.masterclassScreen}>
        <MasterclassScreen
          time={time}
          morph={timing.cardMorph}
          title={timing.titleEnter}
          lessons={timing.lessonsEnter}
          cursor={timing.cursorMove}
          comment={timing.comment}
        />
      </Screen>
      <Screen time={time} clip={timing.giftScreen} className="bg-surface-1">
        {[-1, 0, 1, 2].map((slot) => (
          <GiftCard key={slot} time={time} clip={timing.sweep} slot={slot} />
        ))}
      </Screen>
      <JetpacksScreen time={time} clip={timing.jetpacksScreen} />
    </motion.div>
  );
};

/** Hover preview for the General Learning card: loops the timeline while `active`. */
export const GeneralLearningPreview: React.FC<{ active: boolean }> = ({ active }) => {
  const timing = GENERAL_LEARNING_TIMING;
  // Reduced motion rests on the finished icon screen.
  const time = usePreviewClock(active, timingEnd(timing), timing.onboardingScreen.at - 0.05);

  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 select-none',
        active ? 'opacity-100' : 'opacity-0 transition-opacity duration-300 ease-out motion-reduce:transition-none',
      )}
    >
      <GeneralLearningStage time={time} timing={timing} />
    </div>
  );
};
