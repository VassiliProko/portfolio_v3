import type { Metadata } from 'next';
import { JsonLd } from '@/src/components/JsonLd';
import { PAGES } from '@/src/constants/pages';
import { caseStudyJsonLd, pageMetadata } from '@/src/utils/page-metadata';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';
import { MoreProjects } from '@/src/components/layout/MoreProjects';
import { PausableVideo } from '@/src/components/ui/PausableVideo';
import { WipTile } from '@/src/components/ui/WipTile';

export const metadata: Metadata = pageMetadata(PAGES.claudeBuilderClub);

const claudeBuilderClubJsonLd = caseStudyJsonLd(PAGES.claudeBuilderClub, {
  name: 'Claude Builder Club Hackathon Website',
  keywords: ['web design', 'web development', 'hackathon', 'McGill University'],
  creativeWorkStatus: 'Work in progress',
  sameAs: ['https://www.claudebuildersmcgill.ca/hackathon'],
});

const OVERVIEW = (
  <p>
    I joined the Claude Builder Club at McGill to help organize and design the 2nd annual hackathon. This is currently a
    work in progress.
  </p>
);

export default function ClaudeBuilderClubCaseStudyPage() {
  return (
    <>
      <JsonLd data={claudeBuilderClubJsonLd} />
      <CaseStudyLayout
        title="Claude Builder Club"
        heroImageSrc="/images/optimized/home/highlight-cbc-hacks-v2.webp"
        heroImageAlt="CBC Hacks"
        heroImageWidth={2880}
        heroImageHeight={1620}
        overview={OVERVIEW}
        meta={{
          role: 'Designer',
          skills: 'Web Design & Development',
          time: 'Nov 2026—Present',
          team: '4+ software engineers',
        }}
        websiteUrl="https://www.claudebuildersmcgill.ca/hackathon"
      >
        <figure className="m-0 flex w-full flex-col gap-2xs">
          <PausableVideo
            className="block h-auto w-full"
            width={1920}
            height={1098}
            sources={[
              { src: '/other/cbc-website-preview.webm', type: 'video/webm' },
              { src: '/other/cbc-website-preview.mp4', type: 'video/mp4' },
            ]}
            poster="/images/optimized/claudebuilderclub/cbc-website-preview-poster.webp"
            aria-label="Scrolling through the Claude Builders AI Hackathon website"
            pauseLabel="website video"
          />
          <figcaption className="type-paragraph text-center text-text-muted">claudemaxxing</figcaption>
        </figure>
        <div className="pt-lg md:pt-2xl">
          <WipTile />
        </div>
        <MoreProjects title="See more" current="/claudebuilderclub" />
      </CaseStudyLayout>
    </>
  );
}
