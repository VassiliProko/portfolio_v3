'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useTransform, type MotionValue } from 'motion/react';
import { FixedOnboardingFooter, SLIDES } from '@/src/components/ui/OnePrepOnboardingPreview';
import styles from '@/src/components/ui/OnePrepOnboardingPreview.module.css';
import { fadeAt, type FadeClip } from '@/src/components/layout/previewTiming';
import { cn } from '@/src/utils/cn';

/** The AI tutor is the tour's blue screen, so it can hand over to the blue Masterclass frame. */
const SLIDE = 4;

/** The blue study icon the screen opens out of: its rect in % of the stage, and its corner radius in cqw. */
const ICON = { top: 40.37, right: 51.45, bottom: 40.25, left: 37.65, radius: 3.2 };

/**
 * Opens out of the blue icon to fill the card, then the phone slides up into the Figma frame's position
 * and later drops out of frame.
 */
export const OnePrepScreen: React.FC<{ time: MotionValue<number>; open: FadeClip; enter: FadeClip; exit: FadeClip }> = ({
  time,
  open,
  enter,
  exit,
}) => {
  const opened = useTransform(time, (t) => fadeAt(t, open));
  const clipPath = useTransform(opened, (p) => {
    const left = 1 - p;
    return p < 1
      ? `inset(${left * ICON.top}% ${left * ICON.right}% ${left * ICON.bottom}% ${left * ICON.left}% round ${left * ICON.radius}cqw)`
      : 'none';
  });
  /** The pale tile and its glyph give way to the blue as it grows. */
  const tile = useTransform(opened, (p) => Math.max(0, 1 - p * 1.8));
  const glyphScale = useTransform(opened, (p) => 1 + p * 1.6);
  const y = useTransform(time, (t) => `${(1 - fadeAt(t, enter)) * 70 + fadeAt(t, exit) * 72}%`);

  return (
    <motion.div className="absolute inset-0 overflow-hidden bg-[#11bad0]" style={{ clipPath }}>
      <motion.div className="absolute inset-0 bg-[#dbe7f7]" style={{ opacity: tile }} />
      <motion.div
        className="absolute left-[37.65%] top-[40.37%] aspect-square w-[10.9%]"
        style={{ scale: glyphScale, opacity: tile }}
      >
        <Image src="/images/optimized/home/highlight-dojo-icon-2.webp" alt="" fill sizes="80px" />
      </motion.div>
      <motion.div
        className="absolute left-[30.76%] top-[11.23%] aspect-[879/1832] w-[38.43%] drop-shadow-[0_12px_24px_rgb(10_36_58/0.22)] will-change-transform"
        style={{ y }}
      >
        <div className={styles.screen}>
          <div className={styles.slideViewport}>
            <div className={styles.dynamicIslandSafeArea} />
            <div className={styles.figmaSlide}>
              <Image src={SLIDES[SLIDE].src} alt="" fill sizes="240px" />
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
        <Image src="/images/optimized/Other/iphone_case.webp" alt="" fill sizes="260px" className={styles.phoneFrame} />
      </motion.div>
    </motion.div>
  );
};
