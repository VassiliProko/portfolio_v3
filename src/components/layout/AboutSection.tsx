'use client';

import React from 'react';
import { ReadCvLogo } from '@phosphor-icons/react';
import { trackEvent } from '@/src/utils/analytics';
import { cn } from '@/src/utils/cn';
import {
  POPDOWN_REVEAL_STAGGER_MS,
  PopdownReveal,
  ScrollPopdownReveal,
  useMountPopdownReveal,
} from '@/src/components/ui/PopdownReveal';
import { LinkPreview } from '@/src/components/ui/LinkPreview';
import { PhotoTimeline, type TimelinePhoto } from '@/src/components/ui/PhotoTimeline';
import { PAGE_INTRO_TEXT_CLASS } from '@/src/components/ui/PageIntro';
import segmentStyles from '@/src/components/ui/Segments.module.css';
import {
  ImagePreview,
  getImagePreviewOriginRect,
  type ImagePreviewOriginRect,
} from '@/src/components/ui/ImagePreview';

const RESUME_PDF_HREF =
  'https://docs.google.com/document/d/1W0-QIjajoPcEnDEO99qnTczTWo3l3Wu7W1VPZ29Igfw/edit?usp=sharing';

const FOCUS_CLASS =
  'focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-outline';

/** Looser lines, so link chips on neighboring lines don't touch. */
const INTRO_TEXT_CLASS = cn(PAGE_INTRO_TEXT_CLASS, 'leading-7');

/** The photos, in playing order. Edit name / description here. */
const PHOTOS: TimelinePhoto[] = [
  {
    src: '/images/optimized/about/about.jpg',
    position: '50% 35%',
    clipPosition: '50% 38%',
    name: 'Spring 2026',
    description: 'Yunnan, China',
    alt: 'Vassili Prokopenko',
    width: 1900,
    height: 1140,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
  {
    src: '/images/optimized/about/fall-hike.jpg',
    position: '50% 100%',
    clipPosition: '72% 75%',
    name: 'Fall 2026',
    description: 'McGill Gault Reserve',
    alt: 'Friends walking down a forest trail under yellow fall leaves',
    width: 1920,
    height: 1080,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
  {
    src: '/images/optimized/about/hk.jpg',
    position: '50% 70%',
    clipPosition: '47% 59%',
    name: 'Victoria Harbour',
    description:
      'Spent an incredible year studying in Hong Kong',
    width: 992,
    height: 592,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
  {
    src: '/images/optimized/about/dragonboat.jpg',
    position: '50% 100%',
    clipPosition: '45% 92%',
    name: 'Dragon Boat',
    description:
      'Hong Kong International Dragon Boat Festival',
    width: 992,
    height: 592,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
  {
    src: '/images/optimized/about/dojo.jpg',
    position: '50% 70%',
    clipPosition: '45% 58%',
    name: 'Dojo Life',
    description:
      'General Learning Malaysia Offsite',
    width: 992,
    height: 592,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
  {
    src: '/images/optimized/about/front-camera.jpg',
    position: '50% 55%',
    clipPosition: '50% 56%',
    name: 'Sandwicherie VIET épicerie',
    description: 'Caught on camera',
    alt: 'Security camera view of two people at a table in a small Vietnamese restaurant',
    width: 949,
    height: 1166,
    captionTone: 'on-dark',
    originFit: 'cover',
  },
];

export const AboutSection: React.FC = () => {
  const introRevealed = useMountPopdownReveal();
  const [previewIndex, setPreviewIndex] = React.useState<number | null>(null);
  const [previewOriginRect, setPreviewOriginRect] =
    React.useState<ImagePreviewOriginRect | null>(null);

  const openPhoto = (index: number, image: HTMLImageElement, frame: HTMLElement) => {
    setPreviewOriginRect(getImagePreviewOriginRect(frame, image));
    setPreviewIndex(index);
  };

  return (
    <section className="w-full pb-12 pt-2 md:pb-20" aria-label="About" id="about">
      <h1 className="sr-only">About Vassili Prokopenko</h1>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-8">
          <PopdownReveal reveal={introRevealed}>
            <PhotoTimeline photos={PHOTOS} paused={previewIndex !== null} onOpen={openPhoto} />
          </PopdownReveal>
          {/* Same right edge as the bio and tabs above. Above the sections around it, which the link cards hang over. */}
          <PopdownReveal
            reveal={introRevealed}
            delayMs={POPDOWN_REVEAL_STAGGER_MS}
            className="relative z-10 flex max-w-[516px] flex-col gap-6 lg:max-w-[calc(50%-12px)]"
          >
            <p className={INTRO_TEXT_CLASS}>
              Originally a baby from Washington DC, I strive to wield design as a tool to improve people&apos;s lives at scale.
            </p>
            <p className={INTRO_TEXT_CLASS}>
              Recently, I spent a transformative year in Hong Kong on exchange at{' '}
              <LinkPreview
                href="https://hkust.edu.hk/"
                name="HKUST"
                logoSrc="/images/optimized/about/education-hkust.svg"
                imageSrc="/images/optimized/link-previews/hkust.webp"
                site="hkust.edu.hk"
                text="a year of lovely memories"
              />
              , and somewhere between traveling around Asia and drinking milk tea, I got into hackathons. I won my first one, HackTheEast, which led me to a summer internship designing at General Learning.
            </p>
            <p className={INTRO_TEXT_CLASS}>
              I&apos;ve competed in several more since, and now I&apos;m helping organize the{' '}
              <LinkPreview
                href="https://www.claudebuildersmcgill.ca/hackathon"
                name="Claude Builder Club"
                logoSrc="/images/optimized/about/community-claude.jpeg"
                imageSrc="/images/optimized/link-previews/claude-builder-club.webp"
                site="claudebuildersmcgill.ca"
                text="a community of builders"
              />{' '}
              hackathon at McGill this April.
            </p>
            <p className={INTRO_TEXT_CLASS}>
              I&apos;m also an avid enjoyer of bouldering and anime.
            </p>
          </PopdownReveal>
        </div>

        <ScrollPopdownReveal>
          <a
            href={RESUME_PDF_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              segmentStyles.segment,
              'type-label inline-flex h-11 items-center gap-2.5 rounded-lg px-4',
              FOCUS_CLASS,
            )}
            aria-label="Open PDF resume in a new tab"
            onClick={() => trackEvent('resume_clicked')}
          >
            <ReadCvLogo size={18} weight="fill" aria-hidden className={cn(segmentStyles.icon, 'shrink-0')} />
            PDF Resume
          </a>
        </ScrollPopdownReveal>
      </div>

      <ImagePreview
        stableGalleryFrame
        frameAspect={5 / 3}
        items={PHOTOS}
        originRect={previewOriginRect}
        activeIndex={previewIndex ?? 0}
        onActiveIndexChange={setPreviewIndex}
        open={previewIndex !== null}
        onClose={() => setPreviewIndex(null)}
      />
    </section>
  );
};
