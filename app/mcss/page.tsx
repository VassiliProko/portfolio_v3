import type { Metadata } from 'next';
import Image from 'next/image';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { MoreProjects } from '@/src/components/layout/MoreProjects';
import { ProjectHeading } from '@/src/components/ui/CaseStudySection';
import { JsonLd } from '@/src/components/JsonLd';
import { McssMembershipCard } from '@/src/components/ui/McssMembershipCard';
import { McssPosterFan } from '@/src/components/ui/McssPosterFan';
import { PausableVideo } from '@/src/components/ui/PausableVideo';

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
    The McGill Chinese Students’ Society (MCSS) hosts events year round for Montreal students celebrating Chinese culture
    and bringing people together. As a designer I have helped develop the website identity and craft graphics that represent
    our youthful culture.
  </p>
);

const COVER = { width: 2880, height: 1620 };
const COVER_SRC = '/images/optimized/home/highlight-mcss-v3.webp';

function Media({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <Image
      src={`${IMAGES}/${src}`}
      alt={alt}
      width={width}
      height={height}
      className="h-auto w-full rounded-[8px] bg-surface-1"
      sizes="(max-width: 768px) 100vw, 1200px"
    />
  );
}

export default function MCSSCaseStudyPage() {
  return (
    <>
      <JsonLd data={mcssJsonLd} />
      <CaseStudyLayout
        title="McGill Chinese Students' Society"
        heroImageSrc={COVER_SRC}
        heroImageAlt="MCSS homepage on a red illustrated background"
        heroImageWidth={COVER.width}
        heroImageHeight={COVER.height}
        overview={MCSS_OVERVIEW}
        meta={{
          role: 'Designer',
          skills: 'Web Design, Illustration',
          time: 'Oct 2024—Present',
        }}
        websiteUrl="https://mcss.ca/"
        websiteLabel="Website"
        githubUrl="https://github.com/Dev-MCSS/websitev2"
        githubLabel="Github"
      >
        <ProjectHeading title="Website">
          To represent our society’s vibes, I opted to make the site feel like a box of keepsakes, borrowing design language
          from cassettes, digicams, and mahjong tiles.
        </ProjectHeading>
        <div className="flex flex-col gap-4">
          {/* Concentric corners: 16px outside = 8px video corner + 8px padding */}
          <div className="rounded-[16px] bg-surface-1 p-2">
            <PausableVideo
              className="block h-auto w-full"
              width={1920}
              height={1080}
              src="/other/mcss-website-scroll.mp4"
              poster={`${IMAGES}/website-scroll-poster.webp`}
              aria-label="Opening the menu and scrolling through the MCSS homepage"
              pauseLabel="website video"
            />
          </div>
          <Media
            src="detail-menu.webp"
            alt="MCSS menu styled as a tape deck, with Events and Sponsors as two cassettes"
            width={2400}
            height={620}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Media
              src="detail-camera.webp"
              alt="Recruitment video playing on the screen of a silver digital camera with a beaded charm"
              width={1600}
              height={1200}
            />
            <Media
              src="detail-footer.webp"
              alt="Website footer with a row of mahjong tiles, three of them turned over to show social icons"
              width={1600}
              height={1200}
            />
          </div>
        </div>

        <ProjectHeading title="Membership card">
          The exclusive 2025—2026 membership card, featuring shrimp frying rice, unlocking up to 20% off at select restaurants
          in Montreal.
        </ProjectHeading>
        <McssMembershipCard />

        <ProjectHeading title="Team posters">y2k camera crew</ProjectHeading>
        <McssPosterFan />

        <MoreProjects title="See more" current="/mcss" />
      </CaseStudyLayout>
    </>
  );
}
