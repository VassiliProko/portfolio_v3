'use client';

import { YINLIN_IMAGE_PREVIEW, DISCORD_SNOWSGIVING_IMAGE_PREVIEW } from '@/src/constants/playground';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { Alignment } from '@rive-app/react-canvas';
import { useReducedMotion } from 'motion/react';
import { HoverMetaPill, HoverSurfaceContext, usePointerWithinElement } from '@/src/components/ui/HoverMetaPill';
import {
  ImagePreview,
  IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
  getImagePreviewOriginRect,
  type ImagePreviewItem,
  type ImagePreviewOriginRect,
} from '@/src/components/ui/ImagePreview';
import { JetpacksShowcaseLockup } from '@/src/components/ui/JetpacksShowcaseLockup';
import { ShowcaseLoopingVideo } from '@/src/components/ui/ShowcaseLoopingVideo';
import { ShowcaseRivePreview } from '@/src/components/ui/ShowcaseRivePreview';
import { OnePrepAppStorePreview } from '@/src/components/ui/OnePrepAppStorePreview';
import { OnePrepOnboardingPreview } from '@/src/components/ui/OnePrepOnboardingPreview';
import { getPopdownRevealProps } from '@/src/components/ui/PopdownReveal';
import { trackEvent } from '@/src/utils/analytics';
import { cn } from '@/src/utils/cn';

type WorkCardShellProps = {
  className: string;
  ariaLabel: string;
  hoverTitle?: string;
  domId?: string;
  href?: string;
  externalHref?: string;
  /** Opens a non-navigating action (e.g. image preview). Uses zoom-in cursor. */
  onActivate?: (originRect: ImagePreviewOriginRect | null) => void;
  style?: React.CSSProperties;
  children: React.ReactNode;
  reveal?: boolean;
  delayMs?: number;
  /**
   * When false, the surface is in-flow so padded media can define height
   * (illustration cards). Default true keeps absolute fill for aspect-ratio cards.
   */
  fillSurface?: boolean;
  /** Linked cards shrink slightly on hover; set false to keep the card still. */
  hoverScale?: boolean;
};

const OASIS_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/home/oasis-preview.jpg',
  name: 'macOS visual workspace',
  description:
    'A visual workspace that renders markdown files for displaying design and art inspiration',
  width: 1920,
  height: 1080,
};

const TEST_UI_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/home/test-ui-skeleton.svg',
  name: 'Test UI',
  description: 'OnePrep predicted SAT tests',
  alt: 'Four OnePrep predicted test cards with visual test skeleton previews',
  width: 16,
  height: 9,
  // Match the custom artwork so its horizontal padding is never tighter than
  // its vertical padding on narrow viewports.
  mobilePreviewAspectRatio: 381 / 347,
  originFit: 'cover',
  mediaBackground: 'var(--color-surface-2)',
};

const MATHSGENIE_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/other/genie-landing-page.riv',
  name: 'MathsGenie Animation',
  description:
    'A Rive animation made for MathsGenie, the GCSE and A Level maths revision resource used by 1M+ students.',
  width: 16,
  height: 9,
  rive: {
    src: '/other/genie-landing-page.riv',
    playbackMode: 'entry-then-loop-once',
    alignment: Alignment.Center,
    backgroundColor: 'var(--color-mathsgenie-showcase-bg)',
  },
};

const COURSEWORK_GRADER_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/dojo-icons/rive/icon-full-report.riv',
  name: 'Coursework Grader',
  description:
    'Featured RIve Animation for RevisionDojo Coursework Grader (Dark/Light Mode Responsive)',
  width: 16,
  height: 9,
  rive: {
    src: '/images/optimized/dojo-icons/rive/icon-full-report.riv',
    playbackMode: 'entry-loop',
    alignment: Alignment.Center,
    backgroundColor: 'var(--color-coursework-grader-showcase-bg)',
  },
};

const HEART_ANIMATION_VIDEO_SOURCES = [
  { src: '/other/heart.webm', type: 'video/webm' },
  { src: '/other/heart.mp4', type: 'video/mp4' },
] as const;

const HEART_ANIMATION_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/other/heart.webm',
  name: 'A Cute Heart Animation',
  description:
    'An animated digital painting exploring the submission of our lives on a heartbeat.',
  // Wide frame so the square video can fill height, stay centered, and show the gradient.
  width: 16,
  height: 9,
  mediaBackground: 'var(--gradient-heart-animation-preview)',
  video: {
    sources: [...HEART_ANIMATION_VIDEO_SOURCES],
  },
};

const FIGMA_SUMMER_CAMP_VIDEO_SOURCES = [
  { src: '/other/figma-summer-camp.webm', type: 'video/webm' },
] as const;

const PRETTIFY_MINERVA_VIDEO_SOURCES = [
  { src: '/other/prettify-minerva-preview.webm', type: 'video/webm' },
  { src: '/other/prettify-minerva-preview.mp4', type: 'video/mp4' },
] as const;

const FIGMA_SUMMER_CAMP_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/other/figma-summer-camp.webm',
  name: 'Figma Summer Camp',
  description: 'A bento animation crafted during Figma Summer Camp (Cohort 02)',
  width: 2234,
  height: 1410,
  video: {
    sources: [...FIGMA_SUMMER_CAMP_VIDEO_SOURCES],
  },
};
const CAMDEX_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/home/camdex-preview.webp',
  name: 'Camdex',
  description: 'A quiz-based camera finder that ranks the best cameras for you',
  alt: 'Camdex landing page: find your camera, without the research rabbit hole',
  width: 2880,
  height: 1800,
};

// Gift card art in carousel order (ice, calculator, flying). Exported square; corners are rounded in CSS.
const MATHSGENIE_GIFTCARD_SLIDES = [
  '/images/optimized/home/mathsgenie-giftcard-1.webp',
  '/images/optimized/home/mathsgenie-giftcard-2.webp',
  '/images/optimized/home/mathsgenie-giftcard-3.webp',
] as const;

const ONEPREP_HERO_IMAGE_PREVIEW: ImagePreviewItem = {
  src: '/images/optimized/home/oneprep-hero.webp',
  name: 'OnePrep',
  description: 'OnePrep brand art with floating islands and slime characters',
  alt: 'OnePrep wordmark over floating islands with slime characters',
  width: 1440,
  height: 800,
};

type WorkShowcaseSectionProps = {
  visible?: boolean;
  /** Animate the whole grid once (return home visit) instead of staggering cards */
  unifiedReveal?: boolean;
};
type ShowcaseColumnCount = 1 | 2 | 3;
type ShowcaseCardKey =
  | 'prettify-minerva'
  | 'dojo-icons'
  | 'jetpacks'
  | 'figma-summer-camp'
  | 'oneprep-onboarding'
  | 'oneprep-app-store-previews'
  | 'mcss'
  | 'camdex'
  | 'mathsgenie-giftcards'
  | 'oneprep-hero'
  | 'coursework-grader'
  | 'test-ui'
  | 'mathsgenie'
  | 'oneprep-pro-trial'
  | 'visual-explorations'
  | 'discord-snowsgiving'
  | 'oasis-visual-workspace'
  | 'yinlin';
type ShowcaseCardProps = { reveal?: boolean; delayMs?: number };
type ShowcaseCardConfig = {
  key: ShowcaseCardKey;
  priority: number;
  delayMs: number;
  render: (props: ShowcaseCardProps) => React.ReactNode;
};

const SHOWCASE_TWO_COLUMN_QUERY = '(min-width: 560px)';
const SHOWCASE_THREE_COLUMN_QUERY = '(min-width: 920px)'; // 3 intentionally mirrors the 2-column layout

const subscribeToShowcaseColumnChanges = (onStoreChange: () => void) => {
  if (typeof window === 'undefined') return () => {};

  const mediaQueryLists = [
    window.matchMedia(SHOWCASE_TWO_COLUMN_QUERY),
    window.matchMedia(SHOWCASE_THREE_COLUMN_QUERY),
  ];

  if (typeof mediaQueryLists[0].addEventListener === 'function') {
    mediaQueryLists.forEach((mediaQueryList) =>
      mediaQueryList.addEventListener('change', onStoreChange),
    );
    return () =>
      mediaQueryLists.forEach((mediaQueryList) =>
        mediaQueryList.removeEventListener('change', onStoreChange),
      );
  }

  mediaQueryLists.forEach((mediaQueryList) => mediaQueryList.addListener(onStoreChange));
  return () =>
    mediaQueryLists.forEach((mediaQueryList) => mediaQueryList.removeListener(onStoreChange));
};

const getShowcaseColumnSnapshot = (): ShowcaseColumnCount => {
  if (typeof window === 'undefined') return 1;
  if (window.matchMedia(SHOWCASE_THREE_COLUMN_QUERY).matches) return 3;
  if (window.matchMedia(SHOWCASE_TWO_COLUMN_QUERY).matches) return 2;
  return 1;
};

const getShowcaseServerSnapshot = (): ShowcaseColumnCount => 1;

const useShowcaseColumnCount = (): ShowcaseColumnCount => {
  return React.useSyncExternalStore(
    subscribeToShowcaseColumnChanges,
    getShowcaseColumnSnapshot,
    getShowcaseServerSnapshot,
  );
};

function trackPreviewOpened(project: ShowcaseCardKey): void {
  trackEvent('preview_opened', { project });
}

const WorkCardShell: React.FC<WorkCardShellProps> = ({
  className,
  ariaLabel,
  hoverTitle = 'Project',
  domId,
  href,
  externalHref,
  onActivate,
  style,
  children,
  reveal = true,
  delayMs = 0,
  fillSurface = true,
  hoverScale = true,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { ref: cardRef, isPointerWithin, localPointer } = usePointerWithinElement<HTMLElement>();
  const hoverContextValue = React.useMemo(
    () => ({ isPointerWithin, localPointer }),
    [isPointerWithin, localPointer],
  );
  const isLinked = Boolean(href || externalHref);
  const isPreviewTrigger = Boolean(onActivate) && !isLinked;
  const revealClass = reveal
    ? 'opacity-100 translate-y-0 blur-0'
    : 'opacity-0 -translate-y-3 blur-[2px]';
  const revealDelayMs = prefersReducedMotion || !reveal ? 0 : delayMs;

  // Outer: layout + hit area only. Surface: the visible card (radius + clip + scale).
  // Matching USThing — radius scales with the surface; children stay inset with padding.
  const layoutClassName = cn(
    'group relative w-full',
    'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline',
    isPreviewTrigger && 'cursor-zoom-in',
    revealClass,
    domId === 'play' && 'scroll-mt-16 md:scroll-mt-20',
    className,
  );
  const hasCustomSurfaceBackground = Boolean(style?.background || style?.backgroundColor);
  const surfaceClassName = cn(
    'overflow-hidden rounded-lg',
    fillSurface ? 'absolute inset-0' : 'relative w-full',
    !hasCustomSurfaceBackground && 'bg-surface-dark-1',
    isLinked &&
      hoverScale &&
      !prefersReducedMotion &&
      'origin-center transform-gpu transition-transform duration-hover ease-soft will-change-transform group-hover:scale-[0.98] group-focus-visible:scale-[0.98]',
  );
  const layoutStyle: React.CSSProperties = prefersReducedMotion
    ? {
        transition: 'none',
      }
    : {
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: '600ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: `${revealDelayMs}ms`,
        willChange: 'transform, opacity, filter',
      };

  const innerContent = (
    <HoverSurfaceContext.Provider value={hoverContextValue}>
      <div className={surfaceClassName} style={style}>
        {children}
        <HoverMetaPill title={hoverTitle} />
      </div>
    </HoverSurfaceContext.Provider>
  );

  if (href) {
    return (
      <Link
        ref={cardRef as React.Ref<HTMLAnchorElement>}
        href={href}
        id={domId}
        aria-label={ariaLabel}
        className={layoutClassName}
        style={layoutStyle}
      >
        {innerContent}
      </Link>
    );
  }

  if (externalHref) {
    return (
      <a
        ref={cardRef as React.Ref<HTMLAnchorElement>}
        href={externalHref}
        target="_blank"
        rel="noopener noreferrer"
        id={domId}
        aria-label={ariaLabel}
        className={layoutClassName}
        style={layoutStyle}
      >
        {innerContent}
      </a>
    );
  }

  if (onActivate) {
    return (
      <button
        type="button"
        ref={cardRef as React.Ref<HTMLButtonElement>}
        id={domId}
        aria-label={ariaLabel}
        className={cn(layoutClassName, 'border-0 bg-transparent p-0 text-left')}
        style={layoutStyle}
        onClick={(event) => {
          const mediaElement = event.currentTarget.querySelector<HTMLElement>(
            '[data-image-preview-origin], img, video, canvas',
          );
          onActivate(getImagePreviewOriginRect(mediaElement ?? event.currentTarget));
        }}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <article
      ref={cardRef as React.Ref<HTMLElement>}
      id={domId}
      className={layoutClassName}
      style={layoutStyle}
      aria-label={ariaLabel}
    >
      {innerContent}
    </article>
  );
};

const McssFeaturedCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      externalHref="https://mcss.ca/"
      className="relative aspect-[1080/727]"
      ariaLabel="Visit the MCSS website"
      hoverScale={false}
      reveal={reveal}
      delayMs={delayMs}
      hoverTitle="Cultural Website"
    >
      <ShowcaseLoopingVideo
        sources={[{ src: '/other/mcss-website-preview.mp4', type: 'video/mp4' }]}
        poster="/images/optimized/home/mcss-preview.jpg"
        preload="none"
        shouldPlay={reveal}
        playOnHover
        className="h-full w-full object-cover"
        ariaLabel="MCSS website preview animation"
      />
    </WorkCardShell>
  );
};

const DojoIconsCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      href="/dojo-icons"
      className="aspect-[2500/1536]"
      ariaLabel="Open RevisionDojo Icons case study"
      reveal={reveal}
      delayMs={delayMs}
      hoverTitle="RevisionDojo Icons"
    >
      <ShowcaseLoopingVideo
        sources={[
          { src: '/other/dojo-icons-preview-new.webm', type: 'video/webm' },
          { src: '/other/dojo-icons-preview-new.mp4', type: 'video/mp4' },
        ]}
        className="h-full w-full object-cover"
        ariaLabel="Dojo Icons preview animation"
        loopDelayMs={1000}
        shouldPlay={reveal}
        playOnHover
      />
    </WorkCardShell>
  );
};

const MathsGenieCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="aspect-[16/9]"
        style={{ backgroundColor: 'var(--color-mathsgenie-showcase-bg)' }}
        ariaLabel="Open MathsGenie animation preview"
        reveal={reveal}
        delayMs={delayMs}
        hoverTitle="MathsGenie Animation"
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('mathsgenie');
          setPreviewOpen(true);
        }}
      >
        <ShowcaseRivePreview
          riveSrc="/other/genie-landing-page.riv"
          ariaLabel="MathsGenie entry and loop animation"
          playbackMode="entry-then-loop-once"
          riveAlignment={Alignment.Center}
          className={IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS}
        />
      </WorkCardShell>
      <ImagePreview
        item={MATHSGENIE_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

const CourseworkGraderCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="aspect-[16/9]"
        style={{ backgroundColor: 'var(--color-coursework-grader-showcase-bg)' }}
        ariaLabel="Open Coursework Grader animation preview"
        reveal={reveal}
        delayMs={delayMs}
        hoverTitle="Coursework Grader"
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('coursework-grader');
          setPreviewOpen(true);
        }}
      >
        <ShowcaseRivePreview
          riveSrc="/images/optimized/dojo-icons/rive/icon-full-report.riv"
          ariaLabel="Coursework full report animation"
          playbackMode="entry-loop"
          riveAlignment={Alignment.Center}
          riveOffsetY={-10}
          className={IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS}
        />
      </WorkCardShell>
      <ImagePreview
        item={COURSEWORK_GRADER_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

const TestUiArtwork: React.FC<{ preview?: boolean }> = ({ preview = false }) => (
  <div className="flex h-full w-full items-center justify-center bg-surface-2">
    <Image
      src={TEST_UI_IMAGE_PREVIEW.src}
      alt={TEST_UI_IMAGE_PREVIEW.alt ?? TEST_UI_IMAGE_PREVIEW.name}
      width={381}
      height={347}
      className={cn(
        'pointer-events-none select-none',
        preview ? 'h-[82.8%] w-auto' : 'h-auto w-[84.45%]',
      )}
      sizes="(max-width: 768px) 85vw, (max-width: 1279px) 42vw, 28vw"
    />
  </div>
);

const TestUiCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="aspect-[450/419]"
        style={{ backgroundColor: 'var(--color-surface-2)' }}
        ariaLabel="Open Test UI preview"
        reveal={reveal}
        delayMs={delayMs}
        hoverTitle="Test UI"
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('test-ui');
          setPreviewOpen(true);
        }}
      >
        <div
          data-image-preview-origin
          className={cn(
            'absolute inset-0 overflow-hidden rounded-lg',
            IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
          )}
        >
          <TestUiArtwork />
        </div>
      </WorkCardShell>
      <ImagePreview
        item={TEST_UI_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        media={<TestUiArtwork preview />}
      />
    </>
  );
};

const OnePrepProTrialCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      className="aspect-[3456/2160]"
      style={{ background: 'transparent' }}
      ariaLabel="OnePrep Pro Trial animation preview"
      reveal={reveal}
      delayMs={delayMs}
      hoverTitle="OnePrep Animation"
    >
      <ShowcaseRivePreview
        riveSrc="/other/pro_trial_unlock.riv"
        backgroundSrc="/other/oneprep_trial_background.png"
        ariaLabel="OnePrep Pro Trial unlock animation"
      />
    </WorkCardShell>
  );
};

const VisualExplorationsCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="aspect-square"
        ariaLabel="Open heart animation preview"
        reveal={reveal}
        delayMs={delayMs}
        hoverTitle="A Cute Heart Animation"
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('visual-explorations');
          setPreviewOpen(true);
        }}
      >
        <ShowcaseLoopingVideo
          sources={[...HEART_ANIMATION_VIDEO_SOURCES]}
          shouldPlay={!previewOpen}
          className={cn(
            'h-full w-full object-cover',
            IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
          )}
          ariaLabel="Visual Explorations preview animation"
        />
      </WorkCardShell>
      <ImagePreview
        item={HEART_ANIMATION_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

type StillImageShowcaseCardProps = {
  reveal?: boolean;
  delayMs?: number;
  src: string;
  alt: string;
  hoverTitle: string;
  className: string;
  externalHref?: string;
};

/** Full-bleed still image: hover title only, no zoom. Links out when `externalHref` is set. */
const StillImageShowcaseCard: React.FC<StillImageShowcaseCardProps> = ({
  reveal = true,
  delayMs = 0,
  src,
  alt,
  hoverTitle,
  className,
  externalHref,
}) => (
  <WorkCardShell
    className={className}
    externalHref={externalHref}
    ariaLabel={hoverTitle}
    hoverTitle={hoverTitle}
    reveal={reveal}
    delayMs={delayMs}
  >
    <Image
      src={src}
      alt={alt}
      fill
      className="pointer-events-none select-none object-cover"
      sizes="(max-width: 768px) 100vw, 50vw"
      priority={false}
    />
  </WorkCardShell>
);

const CamdexCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = (props) => (
  <StillImageShowcaseCard {...props} src={CAMDEX_IMAGE_PREVIEW.src} alt={CAMDEX_IMAGE_PREVIEW.alt ?? 'Camdex'}
    hoverTitle="Camera discovery app concept" className="aspect-[1440/900]" />
);

const GIFTCARD_INACTIVE_SCALE = 0.88;
// Center-to-center distance in slide widths: half of each card (active 1, inactive scaled) plus a ~2.5% gap.
const GIFTCARD_SLOT_SPACING_PCT = 98;
const GIFTCARD_TRANSITION_MS = 1400;
const GIFTCARD_ADVANCE_MS = 3600;
const GIFTCARD_EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';

/** Gift cards slide left; the active card sits centered at full size, others recede under a white veil. */
const MathsGenieGiftCardsCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = React.useState(1);

  React.useEffect(() => {
    if (prefersReducedMotion || !reveal) return;
    const id = window.setInterval(() => setActive((value) => value + 1), GIFTCARD_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, reveal]);

  const slots = [-2, -1, 0, 1, 2].map((offset) => active + offset);

  return (
    <WorkCardShell
      className="aspect-[1440/900]"
      ariaLabel="MathsGenie gift cards"
      hoverTitle="MathsGenie Gift Cards"
      reveal={reveal}
      delayMs={delayMs}
      style={{ backgroundColor: 'var(--color-surface-1)' }}
    >
      {slots.map((slot) => {
        const distance = slot - active;
        const isActive = distance === 0;
        const index = ((slot % MATHSGENIE_GIFTCARD_SLIDES.length) + MATHSGENIE_GIFTCARD_SLIDES.length) % MATHSGENIE_GIFTCARD_SLIDES.length;
        return (
          <div
            key={slot}
            aria-hidden={!isActive}
            className="absolute left-1/2 top-1/2 aspect-[8/5] w-[60%] overflow-hidden rounded-xl will-change-transform motion-reduce:transition-none"
            style={{
              transform: `translate(calc(-50% + ${distance * GIFTCARD_SLOT_SPACING_PCT}%), -50%) scale(${isActive ? 1 : GIFTCARD_INACTIVE_SCALE})`,
              transition: `transform ${GIFTCARD_TRANSITION_MS}ms ${GIFTCARD_EASE}`,
            }}
          >
            <Image
              src={MATHSGENIE_GIFTCARD_SLIDES[index]}
              alt={isActive ? 'MathsGenie Pro gift card' : ''}
              fill
              sizes="(max-width: 768px) 60vw, 30vw"
              className="select-none object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 motion-reduce:transition-none"
              style={{ backgroundColor: 'var(--color-giftcard-veil)', opacity: isActive ? 0 : 0.5, transition: `opacity ${GIFTCARD_TRANSITION_MS}ms ${GIFTCARD_EASE}` }}
            />
          </div>
        );
      })}
    </WorkCardShell>
  );
};

const OnePrepHeroCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = (props) => (
  <StillImageShowcaseCard {...props} src={ONEPREP_HERO_IMAGE_PREVIEW.src} alt={ONEPREP_HERO_IMAGE_PREVIEW.alt ?? 'OnePrep'}
    hoverTitle="oneprep.com" externalHref="https://oneprep.com" className="aspect-[1440/800]" />
);

const JetpacksCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      href="/jetpacks"
      className="aspect-[877/580]"
      ariaLabel="Open Jetpacks case study"
      hoverTitle="Edtech Branding (Mascot)"
      style={{ backgroundColor: 'var(--color-jetpacks-showcase-bg)' }}
      reveal={reveal}
      delayMs={delayMs}
    >
      <JetpacksShowcaseLockup />
    </WorkCardShell>
  );
};

const FigmaSummerCampPreview: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="aspect-[2234/1410]"
        ariaLabel="Open Figma Summer Camp animation preview"
        hoverTitle="Figma Summer Camp"
        reveal={reveal}
        delayMs={delayMs}
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('figma-summer-camp');
          setPreviewOpen(true);
        }}
      >
        <ShowcaseLoopingVideo
          sources={[...FIGMA_SUMMER_CAMP_VIDEO_SOURCES]}
          shouldPlay={reveal && !previewOpen}
          className="h-full w-full object-contain"
          ariaLabel="Figma Summer Camp bento animation preview"
        />
      </WorkCardShell>
      <ImagePreview
        item={FIGMA_SUMMER_CAMP_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

const OnePrepAppStorePreviews: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      className="relative"
      ariaLabel="OnePrep App Store preview gallery"
      hoverTitle="App Store Previews"
      reveal={reveal}
      delayMs={delayMs}
      fillSurface={false}
    >
      <OnePrepAppStorePreview
        onPreviewOpen={() => trackPreviewOpened('oneprep-app-store-previews')}
      />
    </WorkCardShell>
  );
};

const OnePrepOnboarding: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      className="relative"
      ariaLabel="Open OnePrep Product Tour preview"
      hoverTitle="OnePrep Product Tour"
      reveal={reveal}
      delayMs={delayMs}
      fillSurface={false}
    >
      <OnePrepOnboardingPreview
        onPreviewOpen={() => trackPreviewOpened('oneprep-onboarding')}
      />
    </WorkCardShell>
  );
};

const WorkColumns: React.FC<{ visible: boolean }> = ({ visible }) => {
  const columnCount = useShowcaseColumnCount();
  const columnGroups = getShowcaseColumnGroups(columnCount);

  return (
    <div
      className={cn(
        'grid gap-4',
        columnCount === 1 && 'grid-cols-1',
        columnCount === 2 && 'grid-cols-2',
        columnCount === 3 && 'grid-cols-2',
      )}
    >
      {columnGroups.map((column, columnIndex) => (
        <div key={`${columnCount}-${columnIndex}`} className="flex flex-col gap-4">
          {column.map((card) => (
            <React.Fragment key={card.key}>
              {card.render({ reveal: visible, delayMs: card.delayMs })}
            </React.Fragment>
          ))}
        </div>
      ))}
    </div>
  );
};

const PrettifyMinervaFeaturedCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  return (
    <WorkCardShell
      href="/prettify-minerva"
      className="aspect-[877/720]"
      ariaLabel="Open Prettify Minerva case study"
      reveal={reveal}
      delayMs={delayMs}
      hoverTitle="University Portal ∙ Browser Extension"
    >
      <ShowcaseLoopingVideo
        sources={[...PRETTIFY_MINERVA_VIDEO_SOURCES]}
        loopDelayMs={2000}
        shouldPlay={reveal}
        className="h-full w-full object-cover"
        ariaLabel="Prettify Minerva browser extension transformation preview"
        poster="/images/optimized/prettify-minerva/prettify-minerva-preview-poster.jpg"
      />
    </WorkCardShell>
  );
};

type IllustrationShowcaseCardProps = {
  reveal?: boolean;
  delayMs?: number;
  src: string;
  ariaLabel: string;
  hoverTitle: string;
  imageAlt: string;
  background: string;
  project: ShowcaseCardKey;
  /** When set, opens ImagePreview (full-bleed art — no padded gradient). */
  previewItem?: ImagePreviewItem;
};

/** Padded 16:9 illustration on a project gradient surface. */
const IllustrationShowcaseCard: React.FC<IllustrationShowcaseCardProps> = ({
  reveal = true,
  delayMs = 0,
  src,
  ariaLabel,
  hoverTitle,
  imageAlt,
  background,
  project,
  previewItem,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);
  const opensPreview = Boolean(previewItem);

  return (
    <>
      <WorkCardShell
        className="relative"
        ariaLabel={ariaLabel}
        hoverTitle={hoverTitle}
        reveal={reveal}
        delayMs={delayMs}
        fillSurface={false}
        style={{ background }}
        onActivate={opensPreview ? (originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened(project);
          setPreviewOpen(true);
        } : undefined}
      >
        <div className="box-border flex w-full items-center justify-center p-showcase-illustration-sm sm:p-showcase-illustration">
          <div
            className={cn(
              'relative aspect-[16/9] w-full rounded',
              // Preview triggers scale past the frame into the gradient pad (no edge crop).
              opensPreview ? 'overflow-visible' : 'overflow-hidden',
            )}
          >
            <Image
              src={src}
              alt={imageAlt}
              fill
              className={cn(
                'pointer-events-none select-none object-cover rounded',
                opensPreview && IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
                opensPreview && 'z-[1]',
              )}
              sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 33vw"
              priority={false}
            />
          </div>
        </div>
      </WorkCardShell>
      {previewItem ? (
        <ImagePreview
          item={previewItem}
          originRect={previewOriginRect}
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
        />
      ) : null}
    </>
  );
};

const DiscordSnowsgivingCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => (
  <IllustrationShowcaseCard
    reveal={reveal}
    delayMs={delayMs}
    src={DISCORD_SNOWSGIVING_IMAGE_PREVIEW.src}
    ariaLabel="Open Discord Snowsgiving illustration preview"
    hoverTitle="Discord Snowsgiving"
    imageAlt="Discord Snowsgiving prize-winning Wumpus illustration"
    background="var(--gradient-discord-snowsgiving-showcase)"
    project="discord-snowsgiving"
    previewItem={DISCORD_SNOWSGIVING_IMAGE_PREVIEW}
  />
);

const OasisVisualWorkspaceCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="relative"
        ariaLabel="Open macOS visual workspace preview"
        hoverTitle="macOS visual workspace"
        reveal={reveal}
        delayMs={delayMs}
        fillSurface={false}
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('oasis-visual-workspace');
          setPreviewOpen(true);
        }}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={OASIS_IMAGE_PREVIEW.src}
            alt="macOS visual workspace for browsing design and art inspiration"
            fill
            className={cn(
              'pointer-events-none select-none object-cover',
              IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 33vw"
            priority={false}
          />
        </div>
      </WorkCardShell>
      <ImagePreview
        item={OASIS_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

/** Full-bleed illustration — image fills the card at its native aspect ratio. */
const YinlinIllustrationCaseStudy: React.FC<{ reveal?: boolean; delayMs?: number }> = ({
  reveal = true,
  delayMs = 0,
}) => {
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  return (
    <>
      <WorkCardShell
        className="relative"
        ariaLabel="Open Yinlin illustration preview"
        hoverTitle="Yinlin Illustration"
        reveal={reveal}
        delayMs={delayMs}
        fillSurface={false}
        onActivate={(originRect) => {
          setPreviewOriginRect(originRect);
          trackPreviewOpened('yinlin');
          setPreviewOpen(true);
        }}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={YINLIN_IMAGE_PREVIEW.src}
            alt="Yinlin character illustration from Wuthering Waves"
            fill
            className={cn(
              'pointer-events-none select-none object-cover',
              IMAGE_PREVIEW_TRIGGER_MEDIA_CLASS,
            )}
            sizes="(max-width: 768px) 100vw, (max-width: 1279px) 50vw, 33vw"
            priority={false}
          />
        </div>
      </WorkCardShell>
      <ImagePreview
        item={YINLIN_IMAGE_PREVIEW}
        originRect={previewOriginRect}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
};

/**
 * Showcase card order and reveal timing.
 * - `priority`: reveal stagger ordering reference (see `delayMs`).
 * - `delayMs`: entrance animation stagger (50% faster than original 0–450ms).
 * - Column stack order: card order in `SHOWCASE_COLUMN_KEYS` (top → bottom).
 */
const SHOWCASE_CARD_CONFIGS: ShowcaseCardConfig[] = [
  {
    key: 'prettify-minerva',
    priority: 0,
    delayMs: 0,
    render: (props) => <PrettifyMinervaFeaturedCaseStudy {...props} />,
  },
  {
    key: 'discord-snowsgiving',
    priority: 1,
    delayMs: 25,
    render: (props) => <DiscordSnowsgivingCaseStudy {...props} />,
  },
  {
    key: 'oasis-visual-workspace',
    priority: 2,
    delayMs: 35,
    render: (props) => <OasisVisualWorkspaceCaseStudy {...props} />,
  },
  {
    key: 'yinlin',
    priority: 3,
    delayMs: 45,
    render: (props) => <YinlinIllustrationCaseStudy {...props} />,
  },
  {
    key: 'dojo-icons',
    priority: 4,
    delayMs: 50,
    render: (props) => <DojoIconsCaseStudy {...props} />,
  },
  {
    key: 'jetpacks',
    priority: 5,
    delayMs: 75,
    render: (props) => <JetpacksCaseStudy {...props} />,
  },
  {
    key: 'oneprep-onboarding',
    priority: 7,
    delayMs: 113,
    render: (props) => <OnePrepOnboarding {...props} />,
  },
  {
    key: 'oneprep-app-store-previews',
    priority: 8,
    delayMs: 125,
    render: (props) => <OnePrepAppStorePreviews {...props} />,
  },
  {
    key: 'figma-summer-camp',
    priority: 6,
    delayMs: 100,
    render: (props) => <FigmaSummerCampPreview {...props} />,
  },
  {
    key: 'mcss',
    priority: 8,
    delayMs: 150,
    render: (props) => <McssFeaturedCaseStudy {...props} />,
  },
  { key: 'camdex', priority: 9, delayMs: 155, render: (props) => <CamdexCaseStudy {...props} /> },
  {
    key: 'mathsgenie-giftcards',
    priority: 9,
    delayMs: 160,
    render: (props) => <MathsGenieGiftCardsCaseStudy {...props} />,
  },
  { key: 'oneprep-hero', priority: 9, delayMs: 165, render: (props) => <OnePrepHeroCaseStudy {...props} /> },
  {
    key: 'coursework-grader',
    priority: 9,
    delayMs: 163,
    render: (props) => <CourseworkGraderCaseStudy {...props} />,
  },
  {
    key: 'test-ui',
    priority: 10,
    delayMs: 175,
    render: (props) => <TestUiCaseStudy {...props} />,
  },
  // MathsGenie is intentionally hidden from the homepage for now.
  // Keep this configuration to make restoring the card a one-line change.
  // {
  //   key: 'mathsgenie',
  //   priority: 10,
  //   delayMs: 175,
  //   render: (props) => <MathsGenieCaseStudy {...props} />,
  // },
  {
    key: 'oneprep-pro-trial',
    priority: 11,
    delayMs: 200,
    render: (props) => <OnePrepProTrialCaseStudy {...props} />,
  },
  {
    key: 'visual-explorations',
    priority: 12,
    delayMs: 225,
    render: (props) => <VisualExplorationsCaseStudy {...props} />,
  },
];

/**
 * Card keys per column at each breakpoint — add/move keys here to change layout.
 * Discord Snowsgiving and the featured Coursework Grader Rive icon are intentionally
 * omitted from these columns while they are hidden from the homepage.
 */
const SHOWCASE_LEFT_COLUMN_KEYS: ShowcaseCardKey[] = ['jetpacks', 'mcss', 'camdex', 'mathsgenie-giftcards', 'figma-summer-camp'];
const SHOWCASE_RIGHT_COLUMN_KEYS: ShowcaseCardKey[] = [
  'dojo-icons',
  'prettify-minerva',
  'oneprep-hero',
  'oneprep-onboarding',
];

const SHOWCASE_COLUMN_KEYS: Record<ShowcaseColumnCount, ShowcaseCardKey[][]> = {
  // Single column interleaves the two columns so neighbours alternate.
  1: [
    [
      'jetpacks',
      'dojo-icons',
      'mcss',
      'prettify-minerva',
      'camdex',
      'oneprep-hero',
      'mathsgenie-giftcards',
      'oneprep-onboarding',
      'figma-summer-camp',
    ],
  ],
  2: [SHOWCASE_LEFT_COLUMN_KEYS, SHOWCASE_RIGHT_COLUMN_KEYS],
  3: [SHOWCASE_LEFT_COLUMN_KEYS, SHOWCASE_RIGHT_COLUMN_KEYS],
};

const getShowcaseColumnGroups = (columnCount: ShowcaseColumnCount) => {
  const cardsByKey = new Map(SHOWCASE_CARD_CONFIGS.map((card) => [card.key, card]));

  return SHOWCASE_COLUMN_KEYS[columnCount].map((columnKeys) =>
    columnKeys
      .map((key) => cardsByKey.get(key))
      .filter((card): card is ShowcaseCardConfig => Boolean(card)),
  );
};

export const WorkShowcaseSection: React.FC<WorkShowcaseSectionProps> = ({
  visible = false,
  unifiedReveal = false,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (unifiedReveal) {
    const revealProps = getPopdownRevealProps(visible, 0, prefersReducedMotion);

    return (
      <section className="w-full pt-2 pb-12 md:pt-4 md:pb-20" aria-labelledby="selected-work-heading">
        <h2 id="selected-work-heading" className="sr-only">Selected work</h2>
        <div className={revealProps.className} style={revealProps.style}>
          <WorkColumns visible />
        </div>
      </section>
    );
  }

  return (
    <section className="w-full pt-2 pb-12 md:pt-4 md:pb-20" aria-labelledby="selected-work-heading">
      <h2 id="selected-work-heading" className="sr-only">Selected work</h2>
      <WorkColumns visible={visible} />
    </section>
  );
};
