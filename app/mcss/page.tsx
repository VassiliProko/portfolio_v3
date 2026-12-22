import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { CaseStudyImage } from '@/src/components/ui/CaseStudyImage';
import { JsonLd } from '@/src/components/JsonLd';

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
  title: "McGill Chinese Students' Society",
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

export default function MCSSCaseStudyPage() {
  return (
    <>
      <JsonLd data={mcssJsonLd} />
      <CaseStudyLayout
        title="McGill Chinese Students' Society"
        heroImageSrc="/images/optimized/home/highlight-mcss.webp"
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
        <CaseStudyImage
          src={`${IMAGES}/site-events.webp`}
          alt="MCSS events page with a photo gallery filtered by year"
          {...SCREENSHOT}
        />
        <CaseStudyImage
          src={`${IMAGES}/site-sponsors.webp`}
          alt="MCSS sponsors page showing the membership card"
          {...SCREENSHOT}
        />
        <CaseStudyImage
          src={`${IMAGES}/site-join.webp`}
          alt="Video player styled as a camera, inviting students to join MCSS"
          {...SCREENSHOT}
        />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:gap-4">
          {POSTERS.map((poster) => (
            <div key={poster.src} className="overflow-hidden rounded-[8px] bg-surface-2">
              <Image
                src={poster.src}
                alt={poster.alt}
                width={1600}
                height={2000}
                className="block h-auto w-full"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
            </div>
          ))}
        </div>
      </CaseStudyLayout>
    </>
  );
}
