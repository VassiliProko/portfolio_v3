'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import type { BlurTextSegment } from '@/src/components/ui/BlurText';
import { HOME_INTRO_HEADLINE_SEGMENTS } from '@/src/components/ui/HomeIntroHeadlineWords';
import { LinkPreview } from '@/src/components/ui/LinkPreview';
import { PillNav } from '@/src/components/ui/PillNav';
import { useHomeEnterAnimation } from '@/src/contexts/HomeEnterAnimationContext';

import { cn } from '@/src/utils/cn';
import { PAGE_INTRO_CLASS, PAGE_INTRO_LABEL_CLASS, PAGE_INTRO_TEXT_CLASS } from '@/src/components/ui/PageIntro';

const INTRO_TEXT_CLASS = PAGE_INTRO_TEXT_CLASS;
/** On large screens, as wide as the first of the two 24px-spaced card columns on Home and Play. */
const FIRST_COLUMN_CLASS = 'lg:max-w-[calc(50%-12px)]';

const StaticIntroHeadline: React.FC<{ segments: readonly BlurTextSegment[] }> = ({ segments }) => (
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
  </p>
);

const IntroSubtitle: React.FC = () => (
  <>
    {'Currently studying analytics at '}
    <LinkPreview
      href="https://www.mcgill.ca/"
      name="McGill University"
      logoSrc="/images/optimized/about/education-mcgill.svg"
      imageSrc="/images/optimized/link-previews/mcgill.webp"
      site="mcgill.ca"
      text="where I frolick and larp"
    />
    {', previously designing at '}
    <LinkPreview
      href="https://www.generallearning.com/"
      name="General Learning"
      logoSrc="/images/optimized/about/experience-general-learning.png"
      imageSrc="/images/optimized/link-previews/general-learning.webp"
      site="generallearning.com"
      text="a cool edtech startup"
    />
    {' (YC F24).'}
  </>
);

/** Label, headline, bio and tabs at the top of the home, Play and About pages. */
export const HomeIntroSection: React.FC = () => {
  const isHome = usePathname() === '/';
  const prefersReducedMotion = useReducedMotion();
  const { introBlurReady, isReturnHomeVisit } = useHomeEnterAnimation();
  const reveal = isReturnHomeVisit || introBlurReady;
  const enterBlur = prefersReducedMotion || isReturnHomeVisit ? 'blur(0px)' : 'blur(6px)';

  return (
    <motion.div
      // Above the page below, which the link cards hang over.
      className={cn(PAGE_INTRO_CLASS, FIRST_COLUMN_CLASS, 'z-20')}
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
    >
      {/* Play and About have their own. */}
      {isHome ? (
        <h1 className="sr-only">Vassili Prokopenko, designer across product, brand, graphics, animation and web</h1>
      ) : null}
      <div className="flex w-full flex-col gap-3">
        <p className={PAGE_INTRO_LABEL_CLASS}>Designer</p>
        <StaticIntroHeadline segments={HOME_INTRO_HEADLINE_SEGMENTS} />
      </div>
      {/* Looser lines, so link chips on neighboring lines don't touch. */}
      <p className={cn(INTRO_TEXT_CLASS, 'leading-7')}>
        <IntroSubtitle />
      </p>
      <PillNav />
    </motion.div>
  );
};
