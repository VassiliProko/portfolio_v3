'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { BlurTextSegment } from '@/src/components/ui/BlurText';
import { HOME_INTRO_HEADLINE_SEGMENTS, HOME_INTRO_DESCRIPTION_SEGMENTS } from '@/src/components/ui/HomeIntroHeadlineWords';
import { useHomeEnterAnimation } from '@/src/contexts/HomeEnterAnimationContext';

import { PAGE_INTRO_CLASS, PAGE_INTRO_LABEL_CLASS, PAGE_INTRO_TEXT_CLASS } from '@/src/components/ui/PageIntro';
import { HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS } from '@/src/components/ui/homeIntroMotion';

const INTRO_TEXT_CLASS = PAGE_INTRO_TEXT_CLASS;

const SUBTITLE_CLASS =
  'type-paragraph relative z-20 max-w-full cursor-text text-left text-text leading-relaxed';

const GENERAL_LEARNING_HREF = 'https://www.generallearning.com/';

type HomeIntroSectionProps = {
  onHeadlineComplete?: () => void;
  onSubtitleRevealComplete?: () => void;
  /** Shared mount reveal for return-visit popdown (synced with showcase) */
  returnReveal?: boolean;
};

const IntroSubtitleLink: React.FC<{
  href: string;
  children: React.ReactNode;
}> = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`${children}. Opens in a new tab.`}
    className={`${HOME_INTRO_SUBTITLE_LINK_FOCUS_CLASS} text-text-muted underline-offset-2 hover:underline focus-visible:underline`}
  >
    {children}
  </a>
);

const StaticIntroHeadline: React.FC<{ segments: readonly BlurTextSegment[]; children?: React.ReactNode }> = ({
  segments,
  children,
}) => (
  <p className={INTRO_TEXT_CLASS}>
    {segments.map((segment, index) => {
      const skipLeadingSpace = 'skipLeadingSpace' in segment && segment.skipLeadingSpace;
      const className = 'className' in segment ? segment.className : undefined;

      return (
        <React.Fragment key={segment.key}>
          {index > 0 && !skipLeadingSpace ? ' ' : null}
          <span className={className} style={{ display: 'inline-block' }}>
            {segment.content}
          </span>
        </React.Fragment>
      );
    })}
    {children}
  </p>
);

const IntroSubtitle: React.FC = () => (
  <>
    {'Currently studying analytics at '}
    <IntroSubtitleLink href="https://www.mcgill.ca/">
      McGill University
    </IntroSubtitleLink>
    {', previously designing at '}
    <IntroSubtitleLink href={GENERAL_LEARNING_HREF}>
      General Learning
    </IntroSubtitleLink>
    {' (YC F24).'}
  </>
);

export const HomeIntroSection: React.FC<HomeIntroSectionProps> = ({
  onHeadlineComplete,
  onSubtitleRevealComplete,
  returnReveal = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { introBlurReady, isReturnHomeVisit } = useHomeEnterAnimation();
  const reveal = isReturnHomeVisit ? returnReveal : introBlurReady;
  const enterBlur = prefersReducedMotion || isReturnHomeVisit ? 'blur(0px)' : 'blur(6px)';
  const completedRef = useRef(false);

  return (
    <motion.div
      className={PAGE_INTRO_CLASS}
      aria-label="Introduction"
      initial={{
        opacity: prefersReducedMotion ? 1 : 0,
        y: prefersReducedMotion ? 0 : -8,
        filter: enterBlur,
      }}
      animate={{
        opacity: reveal || prefersReducedMotion ? 1 : 0,
        y: reveal || prefersReducedMotion ? 0 : -8,
        filter: reveal ? 'blur(0px)' : enterBlur,
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : isReturnHomeVisit ? 0.45 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      onAnimationComplete={() => {
        if (reveal && !completedRef.current) {
          completedRef.current = true;
          onHeadlineComplete?.();
          onSubtitleRevealComplete?.();
        }
      }}
    >
      <h1 className="sr-only">Vassili Prokopenko — multidisciplinary product, brand, and web designer</h1>
      <div className="flex w-full flex-col gap-3">
        <p className={PAGE_INTRO_LABEL_CLASS}>Designer</p>
        <StaticIntroHeadline segments={HOME_INTRO_HEADLINE_SEGMENTS} />
      </div>
      <StaticIntroHeadline segments={HOME_INTRO_DESCRIPTION_SEGMENTS}>
        {' '}
        <IntroSubtitle />
      </StaticIntroHeadline>
      <div className={SUBTITLE_CLASS}>Recently been learning chess and bouldering.</div>
    </motion.div>
  );
};
