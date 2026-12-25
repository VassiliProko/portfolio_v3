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
import { LargeStageContext, useStageSizes } from '@/src/components/layout/stageSize';
import { usePreviewClock } from '@/src/components/layout/usePreviewClock';

/** Icon row on the 1440×810 Figma frame, drawn a little larger than designed so it reads at card size. */
const ICON_LEFT = 257;
const ICON_STEP = 242;
const ICON_TOP = 305;
const ICON_SIZE = 200;
/** Same order as the showcase carousel: ice, calculator, flying. */
// The second is the vector original.
const GIFT_CARDS = [
  '/images/optimized/home/mathsgenie-giftcard-1.webp',
  '/images/optimized/home/highlight-giftcard-2.svg',
  '/images/optimized/home/mathsgenie-giftcard-3.webp',
];
/** Matches the showcase carousel: centre-to-centre distance in card widths, and side card scale. */
const SLOT_SPACING_PCT = 98;
const SIDE_SCALE = 0.88;
/** How much the genie card grows to cover the whole frame. */
const FILL_SCALE = 1.75;
/** The centred gift card's size as a share of the frame: 60% wide at 8:5, on a 16:9 stage. */
const CARD_SIZE = { width: 0.6, height: 2 / 3 };
/** Where the Masterclass video card sits relative to the centred gift card, which it morphs into. */
const FROM_VIDEO = { x: 29.17, y: -11.76, scaleX: 0.917, scaleY: 0.965 };
/** Corner radius in cqw: matches the video card as it arrives, then relaxes a little. */
const CARD_RADIUS = { from: 4.9, rest: 3 };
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
  const sizes = useStageSizes();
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
      <Image src={`/images/optimized/home/highlight-dojo-icon-${index + 1}.webp`} alt="" fill sizes={sizes(160)} />
    </motion.div>
  );
};

const GiftCard: React.FC<{ time: Time; enter: FadeClip; clip: FadeClip; zoom: FadeClip; slot: number }> = ({
  time,
  enter,
  clip,
  zoom,
  slot,
}) => {
  const sizes = useStageSizes();
  // 0 while centred, ±1 one place to either side.
  const distance = (t: number) => slot - fadeAt(t, clip);
  /** 1 before the screen arrives, 0 once it has. */
  const away = (t: number) => 1 - fadeAt(t, enter);
  const morphs = slot === 0;
  // The genie card is the one the sweep lands on; it goes on to fill the frame.
  const grows = slot === 1;
  // The first card travels from the video card; the others slide in from further out.
  const x = useTransform(time, (t) => {
    const offset = morphs ? away(t) * FROM_VIDEO.x : away(t) * slot * 60;
    return `${distance(t) * SLOT_SPACING_PCT - 50 + offset}%`;
  });
  const y = useTransform(time, (t) => `${-50 + (morphs ? away(t) * FROM_VIDEO.y : 0)}%`);
  const side = (t: number) =>
    (1 - (1 - SIDE_SCALE) * Math.min(1, Math.abs(distance(t)))) * (grows ? 1 + (FILL_SCALE - 1) * fadeAt(t, zoom) : 1);
  const scaleX = useTransform(time, (t) => side(t) * (morphs ? 1 - away(t) * (1 - FROM_VIDEO.scaleX) : 1));
  const scaleY = useTransform(time, (t) => side(t) * (morphs ? 1 - away(t) * (1 - FROM_VIDEO.scaleY) : 1));
  // The neighbours clear out early, so they do not peek around the growing card.
  const opacity = useTransform(
    time,
    (t) => Math.min(1, fadeAt(t, enter) * (morphs ? 2.5 : 1)) * (grows ? 1 : Math.max(0, 1 - fadeAt(t, zoom) * 4)),
  );
  const borderRadius = useTransform(
    time,
    (t) =>
      `${(CARD_RADIUS.rest + (morphs ? away(t) * (CARD_RADIUS.from - CARD_RADIUS.rest) : 0)) * (grows ? 1 - fadeAt(t, zoom) : 1)}cqw`,
  );
  const veil = useTransform(time, (t) => 0.5 * Math.min(1, Math.abs(distance(t))));

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 aspect-[8/5] w-[60%] overflow-hidden"
      style={{ x, y, scaleX, scaleY, opacity, borderRadius, zIndex: grows ? 1 : 0 }}
    >
      <Image
        src={GIFT_CARDS[(slot + GIFT_CARDS.length) % GIFT_CARDS.length]}
        alt=""
        fill
        sizes={sizes(380, '(max-width: 559px) 60vw, 380px')}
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
const JetpacksScreen: React.FC<{ time: Time; clip: FadeClip; outro: FadeClip; playing: boolean }> = ({
  time,
  clip,
  outro,
  playing,
}) => {
  const large = React.useContext(LargeStageContext);
  const [started, setStarted] = React.useState(false);
  const [showing, setShowing] = React.useState(false);
  useMotionValueEvent(time, 'change', (t) => {
    if (t > 0) setStarted(true);
    setShowing(t > clip.at && t < outro.at + outro.duration * 0.4);
  });

  const visible = useTransform(time, (t) => (t >= clip.at ? 1 : 0));
  const backdrop = useTransform(time, (t) => 1 - revealAt(t, outro));
  const markOpacity = useTransform(time, (t) => 1 - markExitAt(t, outro));
  const markScale = useTransform(time, (t) => 1 - 0.15 * markExitAt(t, outro));

  return (
    <motion.div className="absolute inset-0" style={{ opacity: visible }}>
      <motion.div
        className="absolute inset-0"
        style={{ opacity: backdrop, backgroundColor: 'var(--color-jetpacks-showcase-bg)' }}
      />
      <div className="absolute inset-0">
        {started ? (
          <JetpacksShowcaseLockup
            playing={showing && playing}
            // The same share of the frame as on a card, where the lockup stops at 360px.
            className={large ? 'w-[57%] max-w-none' : undefined}
            markStyle={{ opacity: markOpacity, scale: markScale }}
            renderWordmark={(box) => (
              <JetpacksWordmarkOut time={time} clip={outro} className="pointer-events-none absolute" style={box} />
            )}
          />
        ) : null}
      </div>
    </motion.div>
  );
};

/** The General Learning preview drawn at any point in time: two OnePrep screens, gift cards, tool icons, then Jetpacks. */
export const GeneralLearningStage: React.FC<{
  time: Time;
  timing: GeneralLearningTiming;
  /** Set to false while the clock is paused, so the mascot stops too. */
  playing?: boolean;
}> = ({ time, timing, playing = true }) => {
  const sizes = useStageSizes();
  // Hidden once Jetpacks covers them: light layers underneath show through as a pale edge on rounded corners.
  const screens = useTransform(time, (t) => (t >= Math.min(timing.jetpacksScreen.at, timing.outro.at) ? 0 : 1));
  const onCover = useTransform(time, (t) => (t >= timing.outro.at + timing.outro.duration ? 0 : 1));

  const giftBackdrop = useTransform(time, (t) => fadeAt(t, timing.giftScreen));

  const dojo = useTransform(time, (t) => fadeAt(t, timing.iconScreen));
  // The icon background is cut to the genie card and grows with it until it covers the frame.
  const dojoClip = useTransform(time, (t) => {
    const zoom = fadeAt(t, timing.giftZoom);
    if (zoom >= 1) return 'none';
    const scale = 1 + (FILL_SCALE - 1) * zoom;
    // Negative once the card outgrows the frame, which keeps the corners on the card's own.
    const x = (1 - CARD_SIZE.width * scale) * 50;
    const y = (1 - CARD_SIZE.height * scale) * 50;
    return `inset(${y}% ${x}% round ${CARD_RADIUS.rest * (1 - zoom) * scale}cqw)`;
  });

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <motion.div className="absolute inset-0 isolate" style={{ opacity: screens }}>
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
          exit={timing.giftScreen}
        />
      </Screen>
      <Screen time={time} clip={timing.giftScreen}>
        <motion.div className="absolute inset-0 bg-surface-1" style={{ opacity: giftBackdrop }} />
        {[-1, 0, 1, 2].map((slot) => (
          <GiftCard
            key={slot}
            time={time}
            enter={timing.giftScreen}
            clip={timing.sweep}
            zoom={timing.giftZoom}
            slot={slot}
          />
        ))}
      </Screen>
        {/* Above the grown gift card, which dissolves into it. */}
        <motion.div className="absolute inset-0 z-10" style={{ opacity: dojo, clipPath: dojoClip }}>
          <Image
            src="/images/optimized/home/highlight-dojo-bg.webp"
            alt=""
            fill
            sizes={sizes(632, '(max-width: 559px) 100vw, (max-width: 1279px) 50vw, 632px')}
            className="object-cover"
          />
          {timing.icons.map((clip, index) => (
            <Icon key={index} time={time} clip={clip} index={index} />
          ))}
        </motion.div>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ opacity: onCover }}>
        <JetpacksScreen time={time} clip={timing.jetpacksScreen} outro={timing.outro} playing={playing} />
      </motion.div>
      <GeneralLearningWordmarkIn time={time} clip={timing.outro} />
    </div>
  );
};

/** Hover preview for the General Learning card: loops the timeline while `active`. */
export const GeneralLearningPreview: React.FC<{ active: boolean }> = ({ active }) => {
  const timing = GENERAL_LEARNING_TIMING;
  // Reduced motion rests on the finished OnePrep screen.
  const time = usePreviewClock(active, timingEnd(timing), timing.phoneExit.at - 0.05);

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
