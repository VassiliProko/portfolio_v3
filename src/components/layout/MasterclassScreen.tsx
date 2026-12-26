'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useTransform, type MotionValue } from 'motion/react';
import '@/src/components/ui/OnePrepOnboardingPreview.module.css';
import { useStageSizes } from '@/src/components/layout/stageSize';
import { fadeAt, type FadeClip } from '@/src/components/layout/previewTiming';

const COMMENT = 'it has to be infinite!';
/** [left, top, width, height] in % of the stage, and corner radius in cqw. */
const CHAT_CARD = [34.47, 38.04, 31.07, 55.6, 2.2];
const VIDEO_CARD = [40, 10, 55, 64.32, 4.9];
const IMAGES = '/images/optimized/home/highlight-masterclass';

type MasterclassScreenProps = {
  time: MotionValue<number>;
  morph: FadeClip;
  title: FadeClip;
  lessons: FadeClip;
  cursor: FadeClip;
  /** Types itself over this clip, riding along with the cursor. */
  comment: FadeClip;
  /** The title and lessons leave the way they came as the next screen takes over. */
  exit: FadeClip;
};

/**
 * OnePrep's App Store frame, rearranged for 16:9. The tutor's chat card lifts off the phone and grows into
 * the video card, then the title and lessons slide in, a cursor glides over and its comment types itself.
 * It has no background: the OnePrep screen underneath is the same blue.
 */
export const MasterclassScreen: React.FC<MasterclassScreenProps> = ({ time, morph, title, lessons, cursor, comment, exit }) => {
  const sizes = useStageSizes();
  const grown = useTransform(time, (t) => fadeAt(t, morph));
  const at = (i: number) => (p: number) => CHAT_CARD[i] + (VIDEO_CARD[i] - CHAT_CARD[i]) * p;
  const left = useTransform(grown, (p) => `${at(0)(p)}%`);
  const top = useTransform(grown, (p) => `${at(1)(p)}%`);
  const width = useTransform(grown, (p) => `${at(2)(p)}%`);
  const height = useTransform(grown, (p) => `${at(3)(p)}%`);
  const radius = useTransform(grown, (p) => `${at(4)(p)}cqw`);
  /** The card turns solid over the chat before it has moved far, then the video shows through. */
  const cardOpacity = useTransform(time, (t) => Math.min(1, Math.max(0, (t - morph.at) / 0.1)));
  const videoOpacity = useTransform(grown, (p) => Math.min(1, Math.max(0, (p - 0.1) / 0.6)));
  const ringOpacity = useTransform(grown, (p) => Math.max(0, (p - 0.8) / 0.2));

  const titleX = useTransform(time, (t) => `${(fadeAt(t, title) - 1 - fadeAt(t, exit)) * 40}%`);
  const titleOpacity = useTransform(time, (t) => fadeAt(t, title));
  // Drops out from under the video on the way in, and carries on down on the way out.
  const lessonsY = useTransform(time, (t) => `${(fadeAt(t, lessons) - 1 + fadeAt(t, exit)) * 60}%`);
  const lessonsOpacity = useTransform(time, (t) => fadeAt(t, lessons));

  // The cursor and its comment move as one; offsets are in % of the stage.
  const pointerX = useTransform(time, (t) => `${(1 - fadeAt(t, cursor)) * 14}%`);
  const pointerY = useTransform(time, (t) => `${(1 - fadeAt(t, cursor)) * 22}%`);
  const pointerOpacity = useTransform(time, (t) => Math.min(1, Math.max(0, (t - cursor.at) / 0.15)));
  const bubbleOpacity = useTransform(time, (t) => (t >= comment.at ? 1 : 0));
  const typed = useTransform(time, (t) => COMMENT.slice(0, Math.ceil(fadeAt(t, comment) * COMMENT.length)));
  const caretOpacity = useTransform(time, (t) => (t < comment.at + comment.duration ? 1 : 0));

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]">
      <motion.div className="absolute left-[3.13%] top-[27.6%] aspect-[1532/720] w-[35%]" style={{ x: titleX, opacity: titleOpacity }}>
        <Image src={`${IMAGES}-title.webp`} alt="" fill sizes={sizes(240)} />
      </motion.div>
      <motion.div className="absolute left-[42.1%] top-[75.6%] aspect-[1452/766] w-[50.8%]" style={{ y: lessonsY, opacity: lessonsOpacity }}>
        <Image src={`${IMAGES}-lessons.webp`} alt="" fill sizes={sizes(340)} />
      </motion.div>
      {/* The darker ring around the video. */}
      <motion.div
        className="absolute left-[39.31%] top-[8.78%] h-[66.78%] w-[56.38%] rounded-[5.6cqw] bg-black/10 shadow-xl"
        style={{ opacity: ringOpacity }}
      />
      <motion.div
        className="absolute overflow-hidden bg-white"
        style={{ left, top, width, height, borderRadius: radius, opacity: cardOpacity }}
      >
        <motion.div className="absolute inset-0" style={{ opacity: videoOpacity }}>
          <Image src={`${IMAGES}-card.webp`} alt="" fill sizes={sizes(360)} className="object-cover" />
        </motion.div>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ x: pointerX, y: pointerY, opacity: pointerOpacity }}>
        {/* Sits at the cursor's top right, like a Figma comment, and widens as it is typed. */}
        <motion.div
          className="absolute left-[57.56%] top-[15.48%] flex h-[13.07%] items-center whitespace-pre rounded-[2.1cqw] rounded-bl-[0.5cqw] bg-[#11bad0] px-[2.4cqw] font-['OnePrep_DM_Sans'] text-[3.78cqw] font-medium leading-none tracking-[-0.04em] text-white"
          style={{ opacity: bubbleOpacity }}
        >
          <motion.span>{typed}</motion.span>
          <motion.span className="ml-[0.3cqw] h-[4cqw] w-[0.35cqw] bg-white" style={{ opacity: caretOpacity }} />
        </motion.div>
        <div className="absolute left-[52.74%] top-[27.43%] aspect-[135.479/134.935] w-[9.48%]">
          <Image src="/images/optimized/home/highlight-masterclass-cursor.svg" alt="" fill sizes={sizes(60)} />
        </div>
      </motion.div>
    </div>
  );
};
