import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { MoreProjects } from '@/src/components/layout/MoreProjects';
import { CaseStudyHeading } from '@/src/components/ui/CaseStudyHeading';
import { JsonLd } from '@/src/components/JsonLd';
import { PosterCarousel } from '@/src/components/ui/PosterCarousel';

const IMAGES = '/images/optimized/mcss';

const mcssJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: 'McGill Chinese Students’ Society Website and Graphics',
  url: 'https://www.vassiliprokopenko.com/mcss',
  description: 'Website and graphics for the McGill Chinese Students’ Society.',
  author: { '@id': 'https://www.vassiliprokopenko.com/#person' },
  mainEntityOfPage: 'https://www.vassiliprokopenko.com/mcss',
};

export const metadata: Metadata = {
  description: 'Website and graphics for McGill’s Chinese student community.',
  alternates: {
    canonical: '/mcss',
  },
};

const MCSS_OVERVIEW = (
  <p>
    I design and build the website for the McGill Chinese Students’ Society (MCSS). It’s where students can look back at
    our events, grab sponsor discounts and get a feel for the club before joining. I also make the team’s posters and
    graphics.
  </p>
);

/** Portrait team posters, all 1600×2000. */
const POSTERS = [
  { src: `${IMAGES}/poster-camera-crew.webp`, alt: 'MCSS camera crew poster, 2026 to 2027' },
  { src: `${IMAGES}/poster-photographers.webp`, alt: 'MCSS photographers poster' },
  { src: `${IMAGES}/poster-videographers.webp`, alt: 'MCSS videographers poster' },
];

const COVER = { width: 2880, height: 1620 };
const SCREENSHOT = { width: 2400, height: 1500 };
const COVER_SRC = '/images/optimized/home/highlight-mcss.webp';

const MEMBERSHIP_CARD = { width: 2800, height: 2100 };

const SITE_SCREENS = [
  { src: `${IMAGES}/site-events.webp`, alt: 'MCSS events page with a photo gallery filtered by year' },
  { src: `${IMAGES}/site-sponsors.webp`, alt: 'MCSS sponsors page showing the membership card' },
  { src: `${IMAGES}/site-join.webp`, alt: 'Video player styled as a camera, inviting students to join MCSS' },
];

/**
 * A screenshot laid over the cover art, exactly where the cover's own page sits, so only the red pattern
 * shows around it. The bottom of the screenshot runs off the frame, as it does on the cover.
 */
function FramedScreen({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[8px]">
      <Image src={COVER_SRC} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 1200px" />
      <Image
        src={src}
        alt={alt}
        {...SCREENSHOT}
        className="absolute left-[4.08%] top-[7.04%] h-auto w-[91.92%] max-w-none rounded-t-[1.7%_2.7%]"
        sizes="(max-width: 768px) 92vw, 1100px"
      />
    </div>
  );
}

export default function MCSSCaseStudyPage() {
  return (
    <>
      <JsonLd data={mcssJsonLd} />
      <CaseStudyLayout
        title="McGill Chinese Students' Society"
        heroImageSrc={COVER_SRC}
        heroImageAlt="MCSS website homepage on a red patterned background"
        heroImageWidth={COVER.width}
        heroImageHeight={COVER.height}
        overview={MCSS_OVERVIEW}
        meta={{
          role: 'Web Developer / Designer',
          tools: 'Figma, Procreate, AI (GPT, Claude, Grok Build)',
          duration: '2024-present',
          skills: 'Web design, Frontend development, Graphic design',
        }}
        websiteUrl="https://mcss.ca/"
        websiteLabel="Website"
        githubUrl="https://github.com/Dev-MCSS/websitev2"
        githubLabel="Github"
      >
        <CaseStudyHeading title="Website" />
        {SITE_SCREENS.map((screen) => (
          <FramedScreen key={screen.src} {...screen} />
        ))}
        <CaseStudyHeading title="Membership card" />
        <Image
          src={`${IMAGES}/membership-card.webp`}
          alt="MCSS 2025 to 2026 membership card with partner club logos"
          {...MEMBERSHIP_CARD}
          className="h-auto w-full rounded-[8px]"
          sizes="(max-width: 768px) 100vw, 1200px"
        />
        <CaseStudyHeading title="Posters" />
        <PosterCarousel posters={POSTERS} />
        <MoreProjects title="See more" current="/mcss" />
      </CaseStudyLayout>
    </>
  );
}
