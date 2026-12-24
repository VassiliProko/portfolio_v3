import type { Metadata } from 'next';
import { CaseStudyLayout } from '@/src/components/layout/CaseStudyLayout';

export const metadata: Metadata = {
  title: 'Claude Builder Club',
  description: 'Design and hackathon work for the Claude Builder Club at McGill University.',
  alternates: {
    canonical: '/claudebuilderclub',
  },
};

const OVERVIEW = (
  <p>
    I’m a designer and hackathon associate at the Claude Builder Club, building McGill University’s premier AI
    hackathon. The full case study is on its way.
  </p>
);

export default function ClaudeBuilderClubCaseStudyPage() {
  return (
    <CaseStudyLayout
      title="Claude Builder Club"
      heroImageSrc="/images/optimized/home/highlight-cbc-hacks.webp"
      heroImageAlt="CBC Hacks"
      heroImageWidth={2880}
      heroImageHeight={1620}
      overview={OVERVIEW}
      meta={{ role: 'Designer & Hackathon Associate' }}
      websiteUrl="https://www.claudebuildersmcgill.ca/hackathon"
    />
  );
}
