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
import { GeneralLearningWordmarkIn, JetpacksWordmarkOut, markExitAt, revealAt } from '@/src/components/layout/loopBack';
import { MasterclassScreen } from '@/src/components/layout/MasterclassScreen';
import { OnePrepScreen } from '@/src/components/layout/OnePrepScreen';
import { usePreviewClock } from '@/src/components/layout/usePreviewClock';

/** Icon geometry from the 1440×810 Figma frame. */
const ICON_LEFT = 343.256;
const ICON_STEP = 198.837;
const ICON_TOP = 326.98;
const ICON_SIZE = 156.977;

/** Same order as the showcase carousel: ice, calculator, flying. */
// The second is vector, so it stays sharp when the camera dives into it.
const GIFT_CARDS = [
  '/images/optimized/home/mathsgenie-giftcard-1.webp',
  '/images/optimized/home/highlight-giftcard-2.svg',
  '/images/optimized/home/mathsgenie-giftcard-3.webp',
];
/** Matches the showcase carousel: centre-to-centre distance in card widths, and side card scale. */
const SLOT_SPACING_PCT = 98;
const SIDE_SCALE = 0.88;
/** Where the Masterclass video card sits relative to the centred gift card, which it morphs into. */
const FROM_VIDEO = { x: 29.17, y: -11.76, scaleX: 0.917, scaleY: 0.965 };
/** Corner radius in cqw: matches the video card as it arrives, then relaxes a little. */
const CARD_RADIUS = { from: 4.9, rest: 3 };
/** The widest solid-dark spot in the open eye of the genie on the centred card after the sweep, in % of the stage. */
const EYE = { x: 49.63, y: 48.27 };
/** How far the camera dives in: enough for that spot to cover the whole stage. */
const ZOOM = 100;
/** Share of the Jetpacks clip spent diving; the rest is Jetpacks arriving in the dark. */
const DIVE_PART = 0.8;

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

const Icon: React.FC<{ time: Time; clip: PopClip; leave: FadeClip; index: number }> = ({ time, clip, leave, index }) => {
  const scale = useTransform(time, (t) => ICON_FROM + (1 - ICON_FROM) * popAt(t, clip));
  // The blue icon (second) opens into the next screen; the others step aside.
  const stays = index === 1;
  const opacity = useTransform(
    time,
    (t) => Math.min(1, Math.max(0, (t - clip.at) / 0.15)) * (stays ? 1 : 1 - fadeAt(t, leave)),
  );
  const x = useTransform(time, (t) => `${stays ? 0 : fadeAt(t, leave) * (index - 1) * 70}%`);

  return (
    <motion.div
      className="absolute aspect-square will-change-transform"
      style={{
        left: `${((ICON_LEFT + index * ICON_STEP) / 1440) * 100}%`,
        top: `${(ICON_TOP / 810) * 100}%`,
        width: `${(ICON_SIZE / 1440) * 100}%`,
        x,
        scale,
        opacity,
      }}
    >
      <Image src={`/images/optimized/home/highlight-dojo-icon-${index + 1}.webp`} alt="" fill sizes="80px" />
    </motion.div>
  );
};

const GiftCard: React.FC<{ time: Time; enter: FadeClip; clip: FadeClip; slot: number }> = ({
  time,
  enter,
  clip,
  slot,
}) => {
  // 0 while centred, ±1 one place to either side.
  const distance = (t: number) => slot - fadeAt(t, clip);
  /** 1 before the screen arrives, 0 once it has. */
  const away = (t: number) => 1 - fadeAt(t, enter);
  const morphs = slot === 0;
  // The first card travels from the video card; the others slide in from further out.
  const x = useTransform(time, (t) => {
    const offset = morphs ? away(t) * FROM_VIDEO.x : away(t) * slot * 60;
    return `${distance(t) * SLOT_SPACING_PCT - 50 + offset}%`;
  });
  const y = useTransform(time, (t) => `${-50 + (morphs ? away(t) * FROM_VIDEO.y : 0)}%`);
  const side = (t: number) => 1 - (1 - SIDE_SCALE) * Math.min(1, Math.abs(distance(t)));
  const scaleX = useTransform(time, (t) => side(t) * (morphs ? 1 - away(t) * (1 - FROM_VIDEO.scaleX) : 1));
  const scaleY = useTransform(time, (t) => side(t) * (morphs ? 1 - away(t) * (1 - FROM_VIDEO.scaleY) : 1));
  const opacity = useTransform(time, (t) => Math.min(1, fadeAt(t, enter) * (morphs ? 2.5 : 1)));
  const borderRadius = useTransform(
    time,
    (t) => `${CARD_RADIUS.rest + (morphs ? away(t) * (CARD_RADIUS.from - CARD_RADIUS.rest) : 0)}cqw`,
  );
  const veil = useTransform(time, (t) => 0.5 * Math.min(1, Math.abs(distance(t))));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 aspect-[8/5] w-[60%] overflow-hidden"
      style={{ x, y, scaleX, scaleY, opacity, borderRadius }}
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
const JetpacksScreen: React.FC<{ time: Time; clip: FadeClip; outro: FadeClip }> = ({ time, clip, outro }) => {
  const [started, setStarted] = React.useState(false);
  const [showing, setShowing] = React.useState(false);
  useMotionValueEvent(time, 'change', (t) => {
    if (t > 0) setStarted(true);
    setShowing(t > clip.at + clip.duration * 0.6 && t < outro.at + outro.duration * 0.4);
  });

  // Fades in once the eye has filled the frame, so there is no visible edge.
  const dive = useTransform(time, (t) => fadeAt(t, clip));
  const opacity = useTransform(time, (t) => Math.min(1, Math.max(0, (fadeAt(t, clip) - 0.78) / 0.08)));
  const backdrop = useTransform(time, (t) => 1 - revealAt(t, outro));
  const markY = useTransform(time, (t) => `${markExitAt(t, outro) * -150}%`);
  const arrived = useTransform(dive, (p) => Math.min(1, Math.max(0, (p - 0.82) / 0.18)));
  const scale = useTransform(arrived, (a) => 0.8 + 0.2 * a);

  return (
    <motion.div className="absolute inset-0" style={{ opacity }}>
      <motion.div
        className="absolute inset-0"
        style={{ opacity: backdrop, backgroundColor: 'var(--color-jetpacks-showcase-bg)' }}
      />
      <motion.div className="absolute inset-0" style={{ opacity: arrived, scale }}>
        {started ? (
          <JetpacksShowcaseLockup
            playing={showing}
            markStyle={{ y: markY }}
            renderWordmark={(box) => (
              <JetpacksWordmarkOut time={time} clip={outro} className="pointer-events-none absolute" style={box} />
            )}
          />
        ) : null}
      </motion.div>
    </motion.div>
  );
};

/** The General Learning preview drawn at any point in time: tool icons, two OnePrep screens, gift cards, then Jetpacks. */
export const GeneralLearningStage: React.FC<{ time: Time; timing: GeneralLearningTiming }> = ({ time, timing }) => {
  const screens = useTransform(time, (t) => (t >= timing.outro.at ? 0 : 1));
  const onCover = useTransform(time, (t) => (t >= timing.outro.at + timing.outro.duration ? 0 : 1));
  const giftBackdrop = useTransform(time, (t) => fadeAt(t, timing.giftScreen));

  const zoom = useTransform(time, (t) => Math.pow(ZOOM, Math.min(1, fadeAt(t, timing.jetpacksScreen) / DIVE_PART)));

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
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
          <Icon key={index} time={time} clip={clip} leave={timing.onboardingScreen} index={index} />
        ))}
      </Screen>
      <Screen time={time} clip={timing.onboardingScreen}>
        <OnePrepScreen
          time={time}
          open={timing.onboardingScreen}
          enter={timing.phoneEnter}
          exit={timing.phoneExit}
        />
      </Screen>
      <Screen time={time} clip={timing.masterclassScreen}>
        <MasterclassScreen
          time={time}
          morph={timing.cardMorph}
          title={timing.titleEnter}
          lessons={timing.lessonsEnter}
          cursor={timing.cursorMove}
          comment={timing.comment}
          exit={timing.giftScreen}
        />
      </Screen>
      <Screen time={time} clip={timing.giftScreen}>
        <motion.div className="absolute inset-0" style={{ scale: zoom, transformOrigin: `${EYE.x}% ${EYE.y}%` }}>
          <motion.div className="absolute inset-0 bg-surface-1" style={{ opacity: giftBackdrop }} />
          {[-1, 0, 1, 2].map((slot) => (
            <GiftCard key={slot} time={time} enter={timing.giftScreen} clip={timing.sweep} slot={slot} />
          ))}
        </motion.div>
      </Screen>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ opacity: onCover }}>
        <JetpacksScreen time={time} clip={timing.jetpacksScreen} outro={timing.outro} />
      </motion.div>
      <GeneralLearningWordmarkIn time={time} clip={timing.outro} />
    </div>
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
