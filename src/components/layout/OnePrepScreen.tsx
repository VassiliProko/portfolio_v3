'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useTransform, type MotionValue } from 'motion/react';
import { FixedOnboardingFooter, SLIDES } from '@/src/components/ui/OnePrepOnboardingPreview';
import styles from '@/src/components/ui/OnePrepOnboardingPreview.module.css';
import { useStageSizes } from '@/src/components/layout/stageSize';
import { fadeAt, type FadeClip } from '@/src/components/layout/previewTiming';
import { cn } from '@/src/utils/cn';

/** The AI tutor is the tour's blue screen, so it can hand over to the blue Masterclass frame. */
const SLIDE = 4;

/** The phone slides up into the Figma frame's position and later drops out of frame. */
export const OnePrepScreen: React.FC<{ time: MotionValue<number>; enter: FadeClip; exit: FadeClip }> = ({
  time,
  enter,
  exit,
}) => {
  const sizes = useStageSizes();
  const y = useTransform(time, (t) => `${(1 - fadeAt(t, enter)) * 70 + fadeAt(t, exit) * 72}%`);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#11bad0]">
      <motion.div
        className="absolute left-[30.76%] top-[11.23%] aspect-[879/1832] w-[38.43%] drop-shadow-[0_12px_24px_rgb(10_36_58/0.22)] will-change-transform"
        style={{ y }}
      >
        <div className={styles.screen}>
          <div className={styles.slideViewport}>
            <div className={styles.dynamicIslandSafeArea} />
            <div className={styles.figmaSlide}>
              <Image src={SLIDES[SLIDE].src} alt="" fill sizes={sizes(240)} />
            </div>
          </div>
          <div className={styles.carouselChrome}>
            <div className={styles.dotTrack}>
              {SLIDES.map((slide) => (
                <span key={slide.key} className={styles.dot} />
              ))}
              <span
                className={cn(styles.activeDot, '!transition-none')}
                style={{ transform: `translateX(${SLIDE * 5.09}cqw)` }}
              />
            </div>
          </div>
          <FixedOnboardingFooter />
        </div>
        <Image src="/images/optimized/Other/iphone_case.webp" alt="" fill sizes={sizes(260)} className={styles.phoneFrame} />
      </motion.div>
    </div>
  );
};
